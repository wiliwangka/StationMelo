"use strict";
// The line data (public/<line>/line.js) and the shared transfer dictionary (public/shared/lines.js): every field a
// page reads is there and makes sense, every file a station plays exists, and every transfer and through-running
// link opens the other page at the right station.
const { describe, test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const site = require("./lib/site");
const Core = require("../public/shared/core.js");

const dirs = site.lineDirs();
const LINES = site.shared.LINES;
const lines = dirs.map((d) => site.loadLine(d));

// Transfers listed on one side only, checked and left as they are. Each entry: "<page> <station> <key>".
// Anything else listed one way fails the test: add the line to the other station's `tr`, or take it off this one.
const ONE_WAY = new Map(Object.entries({
  // 大久保 (中央・総武線) and 新大久保 (山手線) are a short walk apart but not an official transfer.
  "chuo-sobu-line 大久保 JY": "walk to 新大久保",
  // JR 津田沼 and 京成津田沼 are about 1 km apart; the 京成 page doesn't list the JR lines back.
  "chuo-sobu-line 津田沼 KS": "walk to 京成津田沼",
  "yokosuka-sobu-line 津田沼 KS": "walk to 京成津田沼",
  // 三田線 大手町 lists the lines at 東京 (an underground walk); the JR 東京 stations don't list 三田線.
  "mita-line 大手町 SKT": "walk to 東京", "mita-line 大手町 SKH": "walk to 東京", "mita-line 大手町 JY": "walk to 東京",
  "mita-line 大手町 JK": "walk to 東京", "mita-line 大手町 JC": "walk to 東京", "mita-line 大手町 JT": "walk to 東京",
  "mita-line 大手町 JO": "walk to 東京",
  // The Osaka Metro 梅田 stations list one 阪急 chip (HKU, opening the 神戸線 page), not the 京都線 / 宝塚線 too.
  "hankyu-kyoto-line 大阪梅田 OMM": "one 阪急 chip", "hankyu-kyoto-line 大阪梅田 OMTN": "one 阪急 chip",
  "hankyu-kyoto-line 大阪梅田 OMYB": "one 阪急 chip", "hankyu-takarazuka-line 大阪梅田 OMM": "one 阪急 chip",
  "hankyu-takarazuka-line 大阪梅田 OMTN": "one 阪急 chip", "hankyu-takarazuka-line 大阪梅田 OMYB": "one 阪急 chip"
}));

// Stations another page leaves off although its line runs there: their links open that page at the nearest station.
// Each entry: "<page> <station> <key>", for a chip or a through-running line. Otherwise a link to a station the other
// page doesn't have must open at one of its ends (the page stops short of the station: 横浜 on the 横浜線 page,
// whose trains run on past its first station 東神奈川), so a wrong key (京急本線 for 京急空港線) can't hide there.
const OFF_PAGE = new Map(Object.entries({
  "musashino-line 西船橋 JE": "京葉線's page leaves off its 西船橋 branch"
}));

const isStr = (v) => typeof v === "string" && v.trim() === v && v.length > 0;
const OPERATORS = site.shared.OPERATORS || {};
// The melody fields of a station, a platform, a line or an operator (Core.melodies): each a file in audio/melodies/
// with a display name; `mel: false` / `old: false` (none here, don't take the line's) and `back: false` (none riding ◀) are allowed, and `sound` is one of Core.SOUNDS.
function checkMel(o, at, dir, MELODIES) {
  for (const f of ["mel", "old", "back", "oldBack"]) {
    const m = o[f];
    if (m === undefined || m === null || (m === false && f !== "oldBack")) continue; // false: none here
    assert.ok(isStr(m), `${at}: ${f}`);
    const file = fromPage(dir, Core.melFile(m));
    assert.ok(site.exists(file), `${at}: ${f} "${m}": ${file} is missing`);
    assert.ok(isStr(MELODIES[m]), `${at}: ${f} "${m}" has no name in window.MELODIES`);
  }
  if (o.old) assert.ok(o.old !== o.mel, `${at}: old is the same melody as mel`);
  if (o.sound !== undefined) assert.ok(Core.SOUNDS[o.sound], `${at}: sound "${o.sound}" is not one of ${Object.keys(Core.SOUNDS)}`);
}
// A file a page asks for ("../audio/melodies/sh1.mp3"), as a path under public/ ("audio/melodies/sh1.mp3").
const fromPage = (dir, rel) => path.posix.join(dir, rel);

describe("line settings (window.LINE)", () => {
  test("operators' network-wide melodies (window.OPERATORS) name files with display names", () => {
    for (const [k, o] of Object.entries(OPERATORS)) {
      const users = lines.filter((l) => l.LINE.op === k);
      for (const { dir, MELODIES } of users) checkMel(o, `OPERATORS.${k} (on ${dir})`, dir, MELODIES);
    }
  });
  // William, 2026-12-24: 旧メロ on the 山手線 prefers a tune no other station there has. These ten only ever had せせらぎ / 春.
  test("Yamanote former melodies: one station each, and never the station's current one", () => {
    const COMMON = new Set(["神田", "御徒町", "日暮里", "西日暮里", "田端", "巣鴨", "大塚", "目白", "田町", "浜松町"]);
    const l = lines.find((x) => x.dir === "yamanote-line"), S = l.STATIONS, M = Core.melodies(S, l.LINE, OPERATORS);
    const now = (s) => [M.curOf(s, 1), M.curOf(s, -1)], old = (s) => [M.oldOf(s, 1), M.oldOf(s, -1)].filter(Boolean);
    for (const s of S) for (const m of old(s)) {
      assert.ok(!now(s).includes(m) || COMMON.has(s.ja), `${s.ja}: ${m} is also its current melody`);
      if (COMMON.has(s.ja)) continue;
      const also = S.filter((o) => o !== s && [...now(o), ...old(o)].includes(m)).map((o) => o.ja);
      assert.equal(also.join(" "), "", `${s.ja}: ${m} is played at other stations too`);
    }
  });
  // William, 2026-12-20: Toei plays one tune per direction (素直な心 / メロディー) on all four lines, so a station in
  // the middle of each line plays one riding ▶ and the other riding ◀.
  test("Toei lines play a different tune each way", () => {
    for (const d of ["asakusa-line", "toei-shinjuku-line", "oedo-line", "mita-line"]) {
      const l = lines.find((x) => x.dir === d), S = l.STATIONS, M = Core.melodies(S, l.LINE, OPERATORS), s = S[S.length >> 1];
      const way = [1, -1].map((k) => M.curOf(s, k));
      assert.ok(way[0] && way[1] && way[0] !== way[1], `${d} ${s.ja}: ▶ ${way[0]} / ◀ ${way[1]}`);
    }
  });
  test("there are line pages to check", () => assert.ok(dirs.length >= 10, `only ${dirs.length} line pages found`));

  test("each line has a unique storage key (visited stations are saved under it)", () => {
    const seen = new Map();
    for (const { dir, LINE } of lines) {
      assert.ok(isStr(LINE.key), `${dir}: LINE.key`);
      assert.ok(!seen.has(LINE.key), `${dir} and ${seen.get(LINE.key)} both use LINE.key "${LINE.key}"`);
      seen.set(LINE.key, dir);
    }
  });

  for (const { dir, LINE, STATIONS, MELODIES } of lines) {
    test(dir, () => {
      assert.equal(typeof LINE.code, "string", "LINE.code");
      // line-wide melodies (systems C, D, F) and the operator's (E), looked up when a station names none
      checkMel(LINE, `${dir} LINE`, dir, MELODIES);
      if (LINE.op !== undefined) assert.ok(OPERATORS[LINE.op], `LINE.op "${LINE.op}" is not in window.OPERATORS (shared/lines.js)`);
      if (LINE.system !== undefined) assert.match(LINE.system, /^[A-H]$/, "LINE.system is one of A–H");
      assert.ok(isStr(LINE.ja), "LINE.ja");
      assert.equal(typeof LINE.loop, "boolean", "LINE.loop");
      if (LINE.done !== undefined) assert.ok(isStr(LINE.done), "LINE.done");
      assert.ok(LINE.map && typeof LINE.map === "object", "LINE.map");
      assert.ok(["fit", "geo"].includes(LINE.map.type), `LINE.map.type "${LINE.map.type}"`);
      if (LINE.loopTo !== undefined) {
        assert.ok(!LINE.loop, "LINE.loopTo is for lines that are not loops");
        assert.ok(Number.isInteger(LINE.loopTo) && LINE.loopTo > 0 && LINE.loopTo < STATIONS.length - 2, `LINE.loopTo ${LINE.loopTo}`);
      }
      if (LINE.annNo !== undefined) assert.equal(typeof LINE.annNo, "function", "LINE.annNo");
      if (LINE.melTags !== undefined) assert.ok(Array.isArray(LINE.melTags) && LINE.melTags.length === 2 && LINE.melTags.every((t) => typeof t === "string"), "LINE.melTags");
    });
  }
});

describe("stations (window.STATIONS)", () => {
  for (const { dir, LINE, STATIONS: S, MELODIES } of lines) {
    test(dir, () => {
      assert.ok(Array.isArray(S) && S.length >= 2, "at least two stations");
      const R = Core.route(S, LINE);
      const names = new Set(), numbers = new Map(), anns = new Map();
      S.forEach((s, i) => {
        const at = `${dir} #${i} ${s.ja}`;
        assert.ok(isStr(s.ja), `${at}: ja`);
        assert.ok(isStr(s.en), `${at}: en`);
        // `en` is part of the announcement file name
        assert.doesNotMatch(s.en, /[\\/:*?"<>|]/, `${at}: en "${s.en}" can't be in a file name`);
        assert.ok(!names.has(s.ja), `${at}: listed twice`);
        names.add(s.ja);
        assert.equal(typeof s.code, "string", `${at}: code`);
        assert.ok(Number.isFinite(s.lat) && s.lat > 24 && s.lat < 46, `${at}: lat ${s.lat} is not in Japan`);
        assert.ok(Number.isFinite(s.lon) && s.lon > 122 && s.lon < 146, `${at}: lon ${s.lon} is not in Japan`);

        // station number: n (or null for none), shown as `pre` (or the line code) + two digits; one station each
        assert.ok(s.n === null || (Number.isInteger(s.n) && s.n >= 0), `${at}: n ${s.n}`);
        if (s.pre !== undefined) assert.equal(typeof s.pre, "string", `${at}: pre`);
        if (s.n !== null) {
          const num = Core.numOf(s, LINE).join("");
          assert.ok(!numbers.has(num), `${at}: number ${num} is also ${numbers.get(num)}`);
          numbers.set(num, s.ja);
        }

        // melodies: files in audio/melodies/, each with a display name, on the station and on each platform
        checkMel(s, at, dir, MELODIES);
        if (s.plats !== undefined) {
          assert.ok(Array.isArray(s.plats) && s.plats.length, `${at}: plats is a list of platforms`);
          const nos = new Set();
          for (const p of s.plats) {
            // one entry per platform and direction (a middle track can serve both ways, like 中野坂上 2番)
            const key = `${p.no} ${p.dir || 0}`;
            assert.ok(isStr(String(p.no)) && !nos.has(key), `${at}: platform no "${p.no}" (one each)`);
            nos.add(key);
            assert.ok(p.dir === undefined || p.dir === 1 || p.dir === -1, `${at} ${p.no}番線: dir is 1, -1 or left out`);
            checkMel(p, `${at} ${p.no}番線`, dir, MELODIES);
          }
        }

        // announcement: audio/announcements/<this page>/NN - <en>.mp3, unless `ann: false`
        assert.ok(s.ann === undefined || s.ann === false, `${at}: ann is either left out or false`);
        const ann = Core.annFile(s, LINE, site.pageOf(dir));
        if (ann) {
          const file = fromPage(dir, ann);
          assert.ok(file.startsWith(`audio/announcements/${dir}/`), `${at}: ${file} is outside audio/announcements/${dir}/`);
          assert.ok(site.exists(file), `${at}: ${file} is missing (or mark the station ann: false)`);
          assert.ok(!anns.has(file), `${at}: ${file} is also ${anns.get(file)}'s announcement`);
          anns.set(file, s.ja);
        }

        // transfers: known keys, each once
        assert.ok(Array.isArray(s.tr), `${at}: tr`);
        assert.equal(new Set(s.tr).size, s.tr.length, `${at}: tr lists a line twice`);

        // map placement
        if (s.side !== undefined) assert.ok(["l", "r", "t", "b"].includes(s.side), `${at}: side "${s.side}"`);
        // hSide: the phone label's side, above / below the line ("6"-shaped lines: any side, like `side`)
        if (s.hSide !== undefined) assert.ok((R.TO != null ? ["l", "r", "t", "b"] : ["t", "b"]).includes(s.hSide), `${at}: hSide "${s.hSide}"`);

        // branches: `from` is an earlier station, on lines that aren't "6"-shaped (a loop can have them: 名城線)
        if (s.from !== undefined) {
          assert.ok(Number.isInteger(s.from) && s.from >= 0 && s.from < i, `${at}: from ${s.from}`);
          assert.ok(LINE.loopTo === undefined, `${at}: branches can't be on a "6"`);
        }

        // through-running: only past the end of the line (or the end of a branch's main line)
        if (s.thru !== undefined) {
          assert.ok(Array.isArray(s.thru) && s.thru.length > 0, `${at}: thru`);
          assert.ok((!R.LOOP || (R.LB && i >= R.M)) && R.TO == null, `${at}: thru on a loop is never drawn (only past a branch's end)`);
          assert.ok(i === 0 || i === S.length - 1 || R.isBr(i + 1), `${at}: thru is only drawn at an end of the line`);
        }
      });

      // neighbours along the track are a real distance apart: catches swapped or mistyped coordinates
      for (let i = 0; i < S.length; i++) {
        const prev = R.LOOP && !R.LB ? [(i - 1 + S.length) % S.length] : i > 0 || R.LB ? [R.trk(i)] : [];
        if (R.TO != null && i === S.length - 1) prev.push(R.TO);
        for (const p of prev) {
          const d = site.km(S[p], S[i]);
          assert.ok(d > 0.1 && d < 80, `${dir}: ${S[p].ja} → ${S[i].ja} is ${d.toFixed(2)} km`);
        }
      }
    });
  }
});

// All the sound is in public/audio (see its README.md): melodies/<mel>.mp3, shared by every line, and
// announcements/<line page>/NN - <Station>.mp3. Files the OS leaves behind (.DS_Store, .gitkeep …) are ignored.
describe("audio folder (public/audio)", () => {
  const SOUND = /\.(mp3|m4a|aac|wav|ogg|oga|opus|flac|webm)$/i;
  const junk = (name) => name.startsWith(".") || /^(Thumbs\.db|desktop\.ini)$/i.test(name);
  const list = (rel) => fs.readdirSync(path.join(site.ROOT, rel), { withFileTypes: true }).filter((e) => !junk(e.name));
  const walk = (rel) => list(rel).flatMap((e) => {
    const r = rel ? `${rel}/${e.name}` : e.name;
    return e.isDirectory() ? (r === "node_modules" ? [] : walk(r)) : [r];
  });

  test("every sound file is in audio/", () => {
    const outside = walk("").filter((f) => SOUND.test(f) && !f.startsWith("audio/"));
    assert.deepEqual(outside, [], "move these into audio/melodies/ or audio/announcements/<line>/");
  });

  test("audio/ holds melodies/, announcements/ and README.md", () => {
    const names = list("audio").map((e) => e.name + (e.isDirectory() ? "/" : "")).sort();
    assert.deepEqual(names, ["README.md", "announcements/", "melodies/"]);
  });

  test("melodies/: one folder of <mel>.mp3 files", () => {
    for (const e of list("audio/melodies")) {
      assert.ok(e.isFile(), `audio/melodies/${e.name} is a folder: melodies sit in audio/melodies/ itself`);
      assert.match(e.name, /^[^\s/]+\.mp3$/, `audio/melodies/${e.name}: name it <mel>.mp3, as a station's mel says`);
    }
  });

  test("announcements/: a folder for each line page, files named NN - <Station>.mp3", () => {
    for (const d of list("audio/announcements")) {
      assert.ok(d.isDirectory(), `audio/announcements/${d.name} is a file: announcements go in a folder per line`);
      assert.ok(dirs.includes(d.name), `audio/announcements/${d.name}/: there is no line page public/${d.name}/ (named like the page)`);
      for (const f of list(`audio/announcements/${d.name}`)) {
        assert.ok(f.isFile(), `audio/announcements/${d.name}/${f.name} is a folder`);
        assert.match(f.name, /^\d{2,3} - [^/]+\.mp3$/, `audio/announcements/${d.name}/${f.name}: name it NN - <Station>.mp3`);
      }
    }
  });

  // Not a failure: a recording no station plays is either spare or misnamed. Listed so they're easy to find.
  test("files no station plays (listed, not checked)", (t) => {
    const played = new Set();
    for (const { dir, LINE, STATIONS } of lines) {
      for (const s of STATIONS) {
        const M = Core.melodies(STATIONS, LINE, OPERATORS);
        for (const d of [1, -1]) for (const p of [undefined, ...M.platsOf(s, d).map((x) => x.no)]) {
          for (const m of [M.curOf(s, d, p), M.oldOf(s, d, p)]) if (m) played.add(fromPage(dir, Core.melFile(m)));
        }
        const ann = Core.annFile(s, LINE, site.pageOf(dir));
        if (ann) played.add(fromPage(dir, ann));
      }
    }
    const spare = walk("audio").filter((f) => SOUND.test(f) && !played.has(f));
    const mel = spare.filter((f) => f.startsWith("audio/melodies/")), ann = spare.filter((f) => !mel.includes(f));
    t.diagnostic(`${mel.length} melodies no station plays${mel.length ? ": " + mel.map((f) => path.basename(f, ".mp3")).join(", ") : ""}`);
    t.diagnostic(`${ann.length} announcements no station plays${ann.length ? ": " + ann.join(", ") : ""}`);
  });
});

describe("transfer dictionary (window.LINES)", () => {
  test("every line has a kind, colour and names", () => {
    for (const [k, l] of Object.entries(LINES)) {
      assert.ok(["jr", "ring", "fill", "sk"].includes(l.kind), `${k}: kind "${l.kind}"`);
      assert.equal(typeof l.code, "string", `${k}: code`);
      assert.match(l.color, /^#[0-9a-f]{6}$/i, `${k}: color`);
      assert.ok(isStr(l.ja) && isStr(l.en), `${k}: ja / en`);
    }
  });

  test("every page link is a line page here", () => {
    for (const [k, l] of Object.entries(LINES)) {
      if (l.page === undefined) continue;
      assert.match(l.page, /^\.\.\/[a-z0-9-]+\/$/, `${k}: page "${l.page}"`);
      assert.ok(dirs.includes(site.dirOf(l.page)), `${k}: page ${l.page} is not a line page`);
    }
  });

  test("every line page can be reached from the others' chips", () => {
    for (const d of dirs) assert.ok(site.keysOf(d).length > 0, `no key in shared/lines.js has page: "../${d}/"`);
  });

  test("a page's own additions to LINES never change a shared line", () => {
    for (const { dir, LINES: own } of lines) {
      for (const [k, l] of Object.entries(own)) {
        if (LINES[k]) {
          for (const f of new Set([...Object.keys(l), ...Object.keys(LINES[k])])) assert.equal(l[f], LINES[k][f], `${dir}/line.js changes LINES.${k}.${f}`);
        }
        else assert.equal(l.page, undefined, `${dir}/line.js adds LINES.${k} with a page: put it in shared/lines.js`);
      }
    }
  });

  test("every station lists known lines", () => {
    for (const { dir, STATIONS, LINES: own } of lines) {
      for (const s of STATIONS) {
        for (const k of s.tr) assert.ok(own[k], `${dir} ${s.ja}: unknown line "${k}" in tr`);
        for (const k of s.thru || []) assert.ok(own[k], `${dir} ${s.ja}: unknown line "${k}" in thru`);
      }
    }
  });

  test("STATION_GROUPS: no name is in two groups", () => {
    const seen = new Map();
    for (const g of site.shared.STATION_GROUPS) {
      for (const n of g) {
        assert.ok(!seen.has(n), `${n} is in the ${seen.get(n)} and ${g[0]} groups`);
        seen.set(n, g[0]);
      }
    }
  });
});

describe("links between pages", () => {
  // Every chip that links to a page (the way the page shows them: see chips() in core.js).
  const links = [];
  for (const from of lines) {
    for (const s of from.STATIONS) {
      for (const c of Core.chips(s, from.LINES, site.pageOf(from.dir))) if (c.page) links.push({ from, s, k: c.k, to: site.loadLine(site.dirOf(c.page)) });
    }
  }

  test("no chip links back to its own page", () => {
    for (const { from, s, k, to } of links) assert.notEqual(to.dir, from.dir, `${from.dir} ${s.ja}: chip ${k}`);
  });

  // Where a link from station `s` opens page `to`: the same station (same name, or joined to it in STATION_GROUPS), a
  // short walk away; or, when `to` stops short of `s`, its end nearest to `s`.
  function checkArrival(at, to, s, key) {
    const a = site.arrive(to, s);
    assert.ok(a.i >= 0, `${at}: opens at no station`);
    const t = to.STATIONS[a.i];
    if (a.kind !== "nearest") return assert.ok(a.km <= 1.5, `${at}: opens at ${t.ja}, ${a.km.toFixed(1)} km away`);
    assert.ok(a.km <= 10, `${at}: opens at the nearest station, ${t.ja}, ${a.km.toFixed(1)} km away`);
    const R = Core.route(to.STATIONS, to.LINE);
    const end = !R.LOOP && R.nbrs(a.i).length === 1;
    assert.ok(end || OFF_PAGE.has(key), `${at}: ${to.dir} has no ${s.ja}, and its nearest station ${t.ja} is not an end of the line (wrong key?)`);
  }

  test("every transfer chip opens the other page at the same station", () => {
    assert.ok(links.length > 100);
    for (const { from, s, k, to } of links) checkArrival(`${from.dir} ${s.ja} → ${k} (${to.dir})`, to, s, `${from.dir} ${s.ja} ${k}`);
  });

  test("transfers are listed on both sides", () => {
    const missing = [];
    for (const { from, s, k, to } of links) {
      const a = site.arrive(to, s);
      if (a.i < 0 || a.kind === "nearest") continue; // the other page doesn't have this station
      const back = site.keysOf(from.dir);
      if (!to.STATIONS[a.i].tr.some((x) => back.includes(x)) && !ONE_WAY.has(`${from.dir} ${s.ja} ${k}`)) {
        missing.push(`${from.dir} ${s.ja} lists ${k}, but ${to.dir} ${to.STATIONS[a.i].ja} lists none of ${back.join(" / ")}`);
      }
    }
    assert.deepEqual(missing, []);
  });

  test("the lists of one-way transfers and left-off stations are up to date", () => {
    const seen = new Set(links.map(({ from, s, k }) => `${from.dir} ${s.ja} ${k}`));
    for (const key of ONE_WAY.keys()) assert.ok(seen.has(key), `"${key}" is no longer a chip: take it off ONE_WAY`);
    for (const key of OFF_PAGE.keys()) assert.ok(seen.has(key), `"${key}" is no longer a chip: take it off OFF_PAGE`);
  });

  test("through-running (thru) links open the other page at the end they join", () => {
    for (const from of lines) {
      const R = Core.route(from.STATIONS, from.LINE);
      for (const t of Core.thru(from.STATIONS, R, from.LINES)) {
        for (const k of t.keys) {
          const l = from.LINES[k];
          if (!l.page || l.page === site.pageOf(from.dir)) continue;
          const s = from.STATIONS[t.i], to = site.loadLine(site.dirOf(l.page));
          const at = `${from.dir} ${s.ja} ⇢ ${k} (${to.dir})`;
          checkArrival(at, to, s, `${from.dir} ${s.ja} ${k}`);
          const a = site.arrive(to, s);
          if (a.kind === "nearest") continue;
          // the other page shows the link back: as a chip, or a dotted line of its own
          const back = site.keysOf(from.dir), u = to.STATIONS[a.i];
          assert.ok(u.tr.some((x) => back.includes(x)) || (u.thru || []).some((x) => back.includes(x)), `${at}: ${to.dir} ${u.ja} doesn't link back`);
        }
      }
    }
  });
});
