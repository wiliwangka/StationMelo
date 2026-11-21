#!/usr/bin/env python3
"""Print a :root CSS block that re-tints the shared Yamanote-green theme to another hue.

Usage:  python3 tools/theme.py <target-hue-degrees>     e.g. 22 for 中央線 orange
Paste the output into a <style> tag in the line's index.html, after shared/styles.css.
"""
import colorsys, re, sys
from pathlib import Path

BASE_HUE = 87  # hue of Yamanote's --g (#9be04a)
css = Path(__file__).resolve().parent.parent.joinpath("public/shared/styles.css").read_text(encoding="utf-8")
root = css[css.index(":root"):css.index("}", css.index(":root"))]

def shift(hexs, d):
    h = hexs.lstrip("#")
    r, g, b = (int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
    H, L, S = colorsys.rgb_to_hls(r, g, b)
    r, g, b = colorsys.hls_to_rgb((H + d / 360) % 1, L, S)
    return "#%02x%02x%02x" % tuple(round(v * 255) for v in (r, g, b))

def main():
    d = float(sys.argv[1]) - BASE_HUE
    out = []
    for name, val in re.findall(r"(--[\w-]+):\s*([^;]+);", root):
        val = val.strip()
        if re.fullmatch(r"#[0-9a-fA-F]{6}", val):
            if name in ("--blue", "--amber"):
                continue
            out.append(f"  {name}: {shift(val, d)};")
        elif name.endswith("-rgb"):
            rgb = "#%02x%02x%02x" % tuple(int(x) for x in val.split(","))
            n = shift(rgb, d)
            out.append(f"  {name}: {int(n[1:3], 16)}, {int(n[3:5], 16)}, {int(n[5:7], 16)};")
    print(":root {\n" + "\n".join(out) + "\n}")

main()
