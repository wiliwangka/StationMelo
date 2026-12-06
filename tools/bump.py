#!/usr/bin/env python3
"""Raise the asset version (?v=NN) on every page by one.

Usage:  python3 tools/bump.py           e.g. v=110 -> v=111 on all line pages
        python3 tools/bump.py 120       set it to 120 instead

Run it after changing anything in public/shared/, a line.js or an audio file. Browsers keep these files for a
while (mp3s for 7 days, see public/_headers); a new version makes them fetch the new ones. app.js adds the same
version to every audio address, so a swapped recording is picked up too.
"""
import re, sys
from pathlib import Path

PUBLIC = Path(__file__).resolve().parent.parent / "public"
VER = re.compile(r"\?v=(\d+)")

def main():
    pages = sorted(p for p in PUBLIC.rglob("*.html") if VER.search(p.read_text(encoding="utf-8")))
    if not pages:
        sys.exit("No ?v= found under public/.")
    found = sorted({int(v) for p in pages for v in VER.findall(p.read_text(encoding="utf-8"))})
    new = int(sys.argv[1]) if len(sys.argv) > 1 else found[-1] + 1
    if new <= found[-1]:
        sys.exit(f"The new version must be above {found[-1]}, the highest one in use.")
    for p in pages:
        s = p.read_text(encoding="utf-8")
        p.write_text(VER.sub(f"?v={new}", s), encoding="utf-8")
    was = ", ".join(f"v={v}" for v in found)
    print(f"{was} -> v={new} in {len(pages)} pages")

if __name__ == "__main__":
    main()
