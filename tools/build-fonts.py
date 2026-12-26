#!/usr/bin/env python3
"""Rebuild the site's own font files: public/shared/fonts/*.woff2 and public/shared/fonts.css.

Usage:  pip install fonttools brotli && python3 tools/build-fonts.py

Every page loads its text font from the site itself, so the text looks the same on every device. The font is
Noto Sans JP (variable, weights 400 to 900). It is cut into small files, and a browser fetches only those holding
characters the page shows:

  base     Latin, kana, punctuation and the kanji most pages use. Every page preloads it
  site-NN  the other characters used on the site, those of the same pages kept together
  all-NN   the whole of Noto Sans JP. Only fetched for a character that is in none of the files above, e.g. in a
           station added since the last run, so no character can ever be missing. Running this again moves it into
           the smaller files

plus "symbols" (the few signs Noto Sans JP lacks, from other Noto fonts, under the same family name) and Arimo, a free
font with Arial's shapes, for the letters in the line badges and on the IC card.

File names carry a hash of the contents, so browsers can keep them forever (public/_headers); this script puts the
right name in the preload link of every page.
"""
import hashlib, html, re, subprocess, sys, tempfile, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

try:
    from fontTools.ttLib import TTFont
    import brotli  # noqa: F401  (woff2 needs it)
except ImportError:
    sys.exit("Run first:  pip install fonttools brotli")

PUBLIC = Path(__file__).resolve().parent.parent / "public"
OUT = PUBLIC / "shared" / "fonts"
CACHE = Path(tempfile.gettempdir()) / "stationmelo-fonts"
GOOGLE = "https://raw.githubusercontent.com/google/fonts/main/"
SOURCES = {
    "jp": "ofl/notosansjp/NotoSansJP%5Bwght%5D.ttf",
    "math": "ofl/notosansmath/NotoSansMath-Regular.ttf",
    "sym": "ofl/notosanssymbols/NotoSansSymbols%5Bwght%5D.ttf",
    "sym2": "ofl/notosanssymbols2/NotoSansSymbols2-Regular.ttf",
    "arimo": "ofl/arimo/Arimo%5Bwght%5D.ttf",
}
SITE_SLICE = 110   # characters per site-NN file
ALL_SLICE = 340    # characters per all-NN file
COMMON = 14        # a kanji on this many line pages goes in the base file

def source(key):
    f = CACHE / f"{key}.ttf"
    if not f.exists():
        CACHE.mkdir(exist_ok=True)
        part = f.with_suffix(".part")
        urllib.request.urlretrieve(GOOGLE + SOURCES[key], part)
        part.rename(f)
    return f

def chars(path):
    """The characters a file can put on the page (comments left out)."""
    t = path.read_text(encoding="utf-8")
    t = re.sub(r"<!--.*?-->|/\*.*?\*/", "", t, flags=re.S)
    if path.suffix == ".js":
        t = re.sub(r"(^|\s)//.*", "", t)
    t = re.sub(r"\\u([0-9a-fA-F]{4})", lambda m: chr(int(m[1], 16)), html.unescape(t))
    return {ord(c) for c in t if c.isprintable()}

def ranges(cps, known=None):
    """The unicode-range of a file. For the all-NN files `known` is what the smaller files hold: those are left out, so
    no character is in two ranges, and kanji the font lacks are run over, which keeps the list short."""
    out = []
    for c in sorted(cps - (known or set())):
        if out and (c == out[-1][1] + 1 or known and 0x3400 <= out[-1][1] and c <= 0x9FFF
                    and known.isdisjoint(range(out[-1][1] + 1, c))):
            out[-1][1] = c
        else:
            out.append([c, c])
    return ",".join(f"U+{a:X}" if a == b else f"U+{a:X}-{b:X}" for a, b in out)

def subset(name, src, cps):
    tmp = CACHE / f"{name}.woff2"
    lst = CACHE / f"{name}.txt"
    lst.write_text(",".join(f"{c:X}" for c in sorted(cps)))
    subprocess.run([sys.executable, "-m", "fontTools.subset", str(source(src)), f"--unicodes-file={lst}", "--flavor=woff2",
                    "--no-recalc-timestamp", f"--output-file={tmp}"], check=True)
    data = tmp.read_bytes()
    file = f"{name}.{hashlib.sha256(data).hexdigest()[:8]}.woff2"
    (OUT / file).write_bytes(data)
    return file

def main():
    for k in SOURCES:
        source(k)
    cover = {k: set(TTFont(source(k), lazy=True).getBestCmap()) for k in SOURCES}
    jp = cover["jp"]

    # which pages use each character
    pages = sorted(p.parent for p in PUBLIC.glob("*/line.js"))
    on = {}
    for i, d in enumerate(pages):
        for c in chars(d / "index.html") | chars(d / "line.js"):
            on.setdefault(c, []).append(i)
    ui = set().union(*(chars(PUBLIC / "shared" / f) for f in ("app.js", "core.js", "contact.js", "route.js")),
                     chars(PUBLIC / "404.html"))
    names = set().union(*(chars(PUBLIC / "shared" / f) for f in ("lines.js", "scenery.js", "network.js")),
                        chars(PUBLIC / "index.html"))
    used = set(on) | ui | names

    always = {c for a, b in ((0x20, 0x17F), (0x2010, 0x2027), (0x2030, 0x203F), (0x2190, 0x2193), (0x3000, 0x30FF), (0xFF01, 0xFF5E))
              for c in range(a, b + 1)}
    base = jp & (always | ui | {c for c, p in on.items() if len(p) >= COMMON})
    rest = sorted((jp & used) - base, key=lambda c: (on.get(c, [len(pages)]), c))
    site = [set(rest[i:i + SITE_SLICE]) for i in range(0, len(rest), SITE_SLICE)]
    every = sorted(jp)
    whole = [set(every[i:i + ALL_SLICE]) for i in range(0, len(every), ALL_SLICE)]

    left, symbols = used - jp, []
    for k in ("math", "sym", "sym2"):
        got = {c for c in left & cover[k] if c < 0x1F000}  # emoji stay the device's own
        left -= got
        if got:
            symbols.append((f"symbols-{k}", k, got))

    OUT.mkdir(exist_ok=True)
    known = base.union(*site)
    jobs = [(f"all-{i:02}", "jp", s) for i, s in enumerate(whole)] + symbols \
        + [(f"site-{i:02}", "jp", s) for i, s in enumerate(site)] + [("base", "jp", base)] \
        + [("arimo", "arimo", cover["arimo"] & set(range(0x20, 0x7F)))]
    with ThreadPoolExecutor() as pool:
        files = list(pool.map(lambda j: subset(*j), jobs))
    for f in OUT.glob("*.woff2"):
        if f.name not in files:
            f.unlink()
    css = ["/* GENERATED by tools/build-fonts.py: the site's own fonts (Noto Sans JP, and Arimo for the line badges), so text",
           "   looks the same on every device. SIL Open Font License, see fonts/OFL.txt */"]
    for (name, src, cps), file in zip(jobs, files):
        family, weight = ("Arimo", "400 700") if src == "arimo" else ("Noto Sans JP", "400 900")
        css.append(f'@font-face{{font-family:"{family}";font-weight:{weight};font-display:swap;'
                   f'src:url(fonts/{file}) format("woff2");unicode-range:{ranges(cps, known if name.startswith("all") else None)}}}')
    (PUBLIC / "shared" / "fonts.css").write_text("\n".join(css) + "\n", encoding="utf-8")

    n = 0
    for p in PUBLIC.rglob("*.html"):
        s = p.read_text(encoding="utf-8")
        t = re.sub(r"shared/fonts/base\.[0-9a-f]+\.woff2", f"shared/fonts/{files[-2]}", s)
        n += "shared/fonts/base." in t
        if t != s:
            p.write_text(t, encoding="utf-8")

    size = {f: (OUT / f).stat().st_size / 1024 for f in files}
    kb = lambda pre: sum(v for f, v in size.items() if f.startswith(pre))
    print(f"base {kb('base'):.0f} KB ({len(base)} characters), site {kb('site'):.0f} KB in {len(site)} files, "
          f"whole font {kb('all') / 1024:.1f} MB in {len(whole)} files; preloaded by {n} pages")
    if left:
        print("Left to the device (emoji and signs in no Noto font used here):", " ".join(chr(c) for c in sorted(left)))

if __name__ == "__main__":
    main()
