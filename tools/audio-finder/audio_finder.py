#!/usr/bin/env python3
"""Find YouTube candidates for station audio the site is still missing.

Reads the audio audit CSV (audio-audit/missing-audio-all-lines.csv in the project
folder), skips rows whose file already exists in the repo, searches YouTube for each
missing departure melody / announcement, ranks the hits and writes a spreadsheet of
links (title, uploader, channel, length) for a person to review.

It never downloads audio. Recordings belong to their uploaders: ask them before
using a clip on the site.

Search backends
  --api-key KEY / $YOUTUBE_API_KEY   YouTube Data API v3 (free key from Google Cloud
                                     console, ~100 searches/day on the default quota)
  --results-json FILE                results fetched some other way, shaped
                                     {"query": [{"id","title","channel","channelUrl",
                                     "length","views","published"}, ...]}
  --emit-queries FILE                only write the query list (JSON) and stop

Examples
  python3 audio_finder.py --audit missing-audio-all-lines.csv --repo .. --api-key $KEY
  python3 audio_finder.py --audit missing-audio-all-lines.csv --repo .. \
      --results-json yt-results.json --out audio-candidates.xlsx
"""
import argparse, csv, json, os, re, sys, time, urllib.parse, urllib.request

# Audit "line" column -> (Japanese line name used in searches, short name)
LINE_JA = {
    "Toei Asakusa": ("都営浅草線", "浅草線"), "Toei Mita": ("都営三田線", "三田線"),
    "Toei Shinjuku": ("都営新宿線", "新宿線"), "Toei Oedo": ("都営大江戸線", "大江戸線"),
    "Ginza (Metro)": ("東京メトロ銀座線", "銀座線"), "Marunouchi (Metro)": ("東京メトロ丸ノ内線", "丸ノ内線"),
    "Hibiya (Metro)": ("東京メトロ日比谷線", "日比谷線"), "Tozai (Metro)": ("東京メトロ東西線", "東西線"),
    "Chiyoda (Metro)": ("東京メトロ千代田線", "千代田線"), "Yurakucho (Metro)": ("東京メトロ有楽町線", "有楽町線"),
    "Hanzomon (Metro)": ("東京メトロ半蔵門線", "半蔵門線"), "Namboku (Metro)": ("東京メトロ南北線", "南北線"),
    "Fukutoshin (Metro)": ("東京メトロ副都心線", "副都心線"),
    "Chuo Rapid": ("JR中央線快速", "中央線"), "Chuo-Sobu Local": ("JR中央・総武線各駅停車", "総武線"),
    "Keihin-Tohoku": ("JR京浜東北線", "京浜東北線"), "Tokaido": ("JR東海道線", "東海道線"),
    "Yokosuka-Sobu Rapid (JO)": ("JR横須賀・総武快速線", "横須賀線"), "Yamanote": ("JR山手線", "山手線"),
}

MELODY_WORDS = ("発車メロディ", "発車メロディー", "発メロ", "駅メロ", "接近メロディ", "発車ベル", "発車サイン音")
ANNOUNCE_WORDS = ("車内放送", "車内アナウンス", "車内自動放送", "自動放送", "アナウンス", "車内案内")
# Covers, MIDI remakes, fan "virtual" melodies and games are not the real recording.
NOT_REAL = ("midi", "耳コピ", "ピアノ", "弾いてみた", "アレンジ", "remix", "仮想導入", "架空", "作ってみた",
            "再現", "bve", "電車でgo", "シミュレータ", "minecraft", "マイクラ", "ゆっくり", "合成", "mad")


def norm(s):
    return re.sub(r"\s+", "", (s or "").lower())


def secs(length):
    parts = [int(p) for p in re.findall(r"\d+", length or "")]
    t = 0
    for p in parts:
        t = t * 60 + p
    return t if parts else None


def queries_for(item):
    ja, short = LINE_JA.get(item["line"], (item["line"], item["line"]))
    st = item["station (ja)"]
    if item["audio"] == "melody":
        return [f"{st}駅 発車メロディ {short}", f"{st}駅 発車メロディ"]
    return [f"{ja} 車内放送 {st}", f"{ja} 車内放送 全区間"]


def score(item, v):
    t = norm(v.get("title"))
    ja, short = LINE_JA.get(item["line"], (item["line"], item["line"]))
    st = norm(item["station (ja)"])
    s, why = 0, []
    if st and st in t:
        s += 3; why.append("station in title")
    if norm(short) in t:
        s += 1; why.append("line in title")
    words = MELODY_WORDS if item["audio"] == "melody" else ANNOUNCE_WORDS
    if any(norm(w) in t for w in words):
        s += 2; why.append(("melody" if item["audio"] == "melody" else "announcement") + " keyword")
    if "全区間" in t or "全駅" in t or "集" in t:
        s += 1; why.append("covers many stations")
    bad = [w for w in NOT_REAL if w in t]
    if bad:
        s -= 4; why.append("looks like a cover/remake (" + ", ".join(bad) + ")")
    n = secs(v.get("length"))
    if n is not None and item["audio"] == "melody" and n > 15 * 60:
        s -= 1; why.append("long video")
    return s, "; ".join(why)


def search_api(q, key, n=8):
    p = urllib.parse.urlencode({"part": "snippet", "q": q, "type": "video", "maxResults": n,
                                "regionCode": "JP", "relevanceLanguage": "ja", "key": key})
    d = json.load(urllib.request.urlopen("https://www.googleapis.com/youtube/v3/search?" + p, timeout=30))
    ids = [i["id"]["videoId"] for i in d.get("items", [])]
    lengths = {}
    if ids:
        p = urllib.parse.urlencode({"part": "contentDetails,statistics", "id": ",".join(ids), "key": key})
        for v in json.load(urllib.request.urlopen("https://www.googleapis.com/youtube/v3/videos?" + p, timeout=30)).get("items", []):
            m = re.match(r"PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?", v["contentDetails"]["duration"])
            h, mi, se = (int(x or 0) for x in m.groups())
            lengths[v["id"]] = (f"{h}:{mi:02d}:{se:02d}" if h else f"{mi}:{se:02d}", v.get("statistics", {}).get("viewCount", ""))
    out = []
    for i in d.get("items", []):
        sn, vid = i["snippet"], i["id"]["videoId"]
        out.append({"id": vid, "title": sn["title"], "channel": sn["channelTitle"],
                    "channelUrl": "https://www.youtube.com/channel/" + sn["channelId"],
                    "length": lengths.get(vid, ("", ""))[0], "views": lengths.get(vid, ("", ""))[1],
                    "published": sn.get("publishedAt", "")[:10]})
    return out


def load_items(paths, repo):
    items, skipped = [], 0
    for path in paths:
        with open(path, encoding="utf-8-sig") as f:
            for r in csv.DictReader(f):
                if r.get("status", "").startswith("not needed"):
                    continue
                exp = r.get("expected file (in repo)", "")
                if repo and exp and r.get("status") == "missing" and os.path.exists(os.path.join(repo, exp)):
                    skipped += 1  # filled in since the audit was made
                    continue
                items.append(r)
    return items, skipped


def write_xlsx(rows, out, per_item):
    from openpyxl import Workbook
    from openpyxl.styles import Font, PatternFill, Alignment
    from openpyxl.worksheet.datavalidation import DataValidation
    wb = Workbook()
    ws = wb.active; ws.title = "Best candidates"
    cols = ["line", "station no", "station (ja)", "station (en)", "audio", "status", "rank", "score",
            "title", "uploader", "channel link", "video link", "length", "views", "uploaded", "why it ranked",
            "search used", "your verdict", "permission asked?", "notes"]
    ws.append(cols)
    for c in ws[1]:
        c.font = Font(bold=True, color="FFFFFF"); c.fill = PatternFill("solid", fgColor="1F4E78")
    for r in rows:
        ws.append([r.get(c, "") for c in cols])
    for row in ws.iter_rows(min_row=2):
        for c in row:
            if cols[c.column - 1] in ("channel link", "video link") and c.value:
                c.hyperlink = c.value; c.font = Font(color="0563C1", underline="single")
        if row[cols.index("rank")].value == 1:
            for c in row[:7]:
                c.font = Font(bold=True)
        if row[cols.index("score")].value in ("", None):
            row[cols.index("title")].font = Font(italic=True, color="888888")
    dv = DataValidation(type="list", formula1='"use,maybe,no"', allow_blank=True)
    dv2 = DataValidation(type="list", formula1='"not yet,asked,yes,no"', allow_blank=True)
    ws.add_data_validation(dv); ws.add_data_validation(dv2)
    dv.add(f"R2:R{ws.max_row}"); dv2.add(f"S2:S{ws.max_row}")
    widths = dict(zip(cols, [18, 9, 10, 14, 12, 12, 5, 6, 60, 22, 30, 40, 8, 10, 10, 34, 30, 10, 14, 24]))
    for i, c in enumerate(cols):
        ws.column_dimensions[chr(65 + i)].width = widths[c]
    ws.freeze_panes = "E2"; ws.auto_filter.ref = ws.dimensions
    s = wb.create_sheet("Read me")
    for line in [
        "One block of rows per missing item, best candidate first (rank 1 in bold). Up to " + str(per_item) + " per item.",
        "Score: +3 station name in title, +2 melody/announcement keyword, +1 line name, +1 covers many stations,",
        "-4 looks like a cover or remake (MIDI, piano, 仮想導入, game), -1 melody video over 15 min.",
        "Grey italic rows: nothing usable found; try a different search by hand.",
        "Nothing was downloaded. These recordings belong to their uploaders: ask before using a clip,",
        "and track it in the 'permission asked?' column.",
    ]:
        s.append([line])
    s.column_dimensions["A"].width = 120
    wb.save(out)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--audit", nargs="+", required=True, help="audit CSV(s)")
    ap.add_argument("--repo", help="repo root, to skip files that exist now")
    ap.add_argument("--api-key", default=os.environ.get("YOUTUBE_API_KEY"))
    ap.add_argument("--results-json", help="pre-fetched search results")
    ap.add_argument("--emit-queries", help="write the query list to this JSON file and stop")
    ap.add_argument("--per-item", type=int, default=3, help="candidates kept per missing item")
    ap.add_argument("--out", default="audio-candidates.xlsx")
    a = ap.parse_args()

    items, skipped = load_items(a.audit, a.repo)
    qs = list(dict.fromkeys(q for it in items for q in queries_for(it)))
    print(f"{len(items)} items to look for ({skipped} already filled in), {len(qs)} searches", file=sys.stderr)
    if a.emit_queries:
        json.dump(qs, open(a.emit_queries, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        return
    if a.results_json:
        results = json.load(open(a.results_json, encoding="utf-8"))
    elif a.api_key:
        results = {}
        for q in qs:
            results[q] = search_api(q, a.api_key); time.sleep(0.2)
    else:
        sys.exit("Need --api-key (or $YOUTUBE_API_KEY) or --results-json")

    rows = []
    for it in items:
        seen, cands = set(), []
        for q in queries_for(it):
            for v in results.get(q, []):
                if v["id"] in seen:
                    continue
                seen.add(v["id"])
                sc, why = score(it, v)
                cands.append((sc, q, v, why))
        cands.sort(key=lambda c: -c[0])
        good = [c for c in cands if c[0] >= 3][: a.per_item]
        base = {k: it.get(k, "") for k in ("line", "station no", "station (ja)", "station (en)", "audio", "status")}
        if not good:
            rows.append({**base, "rank": "", "score": "", "title": "(no good match: search by hand)",
                         "search used": " / ".join(queries_for(it))})
        for i, (sc, q, v, why) in enumerate(good, 1):
            ch = v.get("channelUrl", "")
            rows.append({**base, "rank": i, "score": sc, "title": v["title"], "uploader": v.get("channel", ""),
                         "channel link": ("https://www.youtube.com" + ch) if ch.startswith("/") else ch,
                         "video link": "https://www.youtube.com/watch?v=" + v["id"], "length": v.get("length", ""),
                         "views": v.get("views", ""), "uploaded": v.get("published", ""), "why it ranked": why,
                         "search used": q})
    write_xlsx(rows, a.out, a.per_item)
    with open(os.path.splitext(a.out)[0] + ".csv", "w", newline="", encoding="utf-8-sig") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0].keys()) if rows else ["line"], extrasaction="ignore")
        keys = []
        for r in rows:
            for k in r:
                if k not in keys: keys.append(k)
        w = csv.DictWriter(f, fieldnames=keys); w.writeheader(); w.writerows(rows)
    found = len({(r["line"], r["station no"], r["audio"]) for r in rows if r["rank"] != ""})
    print(f"Wrote {a.out}: {found} of {len(items)} items have at least one candidate", file=sys.stderr)


if __name__ == "__main__":
    main()
