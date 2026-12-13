#!/usr/bin/env python3
"""Rebuild the real sea outline under the route maps (the `sea` block in public/shared/scenery.js).

Usage:  pip install shapely pyarrow
        python3 tools/coast.py                 fetch the land from Overture Maps and rewrite the block
        python3 tools/coast.py land.parquet    use a land file fetched before (faster when tuning)

The land comes from Overture Maps' base/land layer (class "land": OpenStreetMap's coastline, so the reclaimed land in
Tokyo Bay, Osaka Bay and the rest is drawn the way it really is). Sea = the box around every line minus that land.
Close to the bays that city maps show it keeps ~15 m of detail, around them ~80 m, elsewhere ~500 m, and far from
any line ~1 km, so the whole of Japan fits in a few tens of KB. app.js clips it to each map and drops points closer
than a pixel, so a map only draws the coast it shows.

Map data © OpenStreetMap contributors (ODbL), via Overture Maps.
"""
import re
import sys
from pathlib import Path

from shapely import wkb
from shapely.geometry import MultiPolygon, Polygon, box
from shapely.ops import unary_union
from shapely.strtree import STRtree
from shapely.validation import make_valid

RELEASE = "2026-11-18.0"
# lakes drawn as named areas: site name, the Overture (OSM) names it is made of, name spots kept from before
LAKES = [
    ("霞ヶ浦", ["霞ヶ浦（西浦）", "北浦"], None),
    ("手賀沼", ["手賀沼"], None),
    ("印旛沼", ["印旛沼"], None),
    ("多摩湖", ["村山上貯水池 (多摩湖)", "村山下貯水池 (多摩湖)"], None),
    ("狭山湖", ["山口貯水池 (狭山湖)"], None),
    ("芦ノ湖", ["芦ノ湖"], None),
    ("浜名湖", ["浜名湖"], [[34.75, 137.59]]),
    ("琵琶湖", ["琵琶湖"], [[35.30, 136.12], [35.20, 136.05]]),
    ("猪苗代湖", ["猪苗代湖"], None),
    ("十和田湖", ["十和田湖"], None),
    ("大沼", ["大沼"], None),   # the one by Hakodate (nearest LAKE_NEAR)
    (None, ["大濠池"], None),
]
LAKE_NEAR = {"大沼": (140.69, 42.00)}
# parks: the name a scenery.js `parks` row has (n: "…" or a trailing // comment) → the OSM areas it is made of
# (substrings of their names; only areas near the row's old outline count). Moats and roads between them are closed.
PARKS = {
    "皇居": ["皇居", "北の丸公園"], "新宿御苑": ["新宿御苑"], "明治神宮": ["明治神宮"], "赤坂御用地": ["赤坂御用地"],
    "上野公園": ["上野公園"], "六義園": ["六義園"], "浜離宮": ["浜離宮"], "芝公園": ["芝公園"],
    "井の頭公園": ["井の頭恩賜公園", "井の頭公園"], "昭和記念公園": ["昭和記念公園"], "小金井公園": ["小金井公園"],
    "葛西臨海公園": ["葛西臨海公園"], "大阪城公園": ["大阪城公園"], "鶴見緑地": ["鶴見緑地"], "京都御苑": ["京都御苑"],
    "名城公園": ["名城公園"], "東山公園": ["東山動植物園", "東山公園"], "熱田神宮": ["熱田神宮"], "舞鶴公園": ["舞鶴公園"],
    "大通公園": ["大通公園"], "中島公園": ["中島公園"], "円山公園": ["円山公園"], "青葉山": ["青葉山"], "奈良公園": ["奈良公園"],
    "後楽園": ["後楽園"],
}
ROOT = Path(__file__).resolve().parent.parent
SCENERY = ROOT / "public/shared/scenery.js"
BOX = (127.4, 26.0, 142.8, 42.2)  # lon0, lat0, lon1, lat1: every line, with sea round it

# [lon0, lat0, lon1, lat1], simplify tolerance (deg), smallest island kept (deg²). First match wins; the last is the rest.
ZONES = [
    # city maps by the water: ~15 m
    ((139.60, 35.42, 140.13, 35.72), 0.00015, 2e-6),   # Tokyo Bay: Odaiba, Haneda, Keiyō shore, Yokohama
    ((135.10, 34.56, 135.48, 34.74), 0.00015, 2e-6),   # Osaka port and Kobe
    ((136.78, 34.98, 136.93, 35.11), 0.00015, 2e-6),   # Nagoya port
    ((130.27, 33.56, 130.46, 33.68), 0.00015, 2e-6),   # Hakata Bay
    ((127.62, 26.17, 127.75, 26.27), 0.00015, 2e-6),   # Naha
    # the rest of those bays, Sendai, Hakodate: ~80 m
    ((138.95, 34.90, 140.50, 35.85), 0.0008, 2e-5),
    ((134.90, 34.30, 135.60, 34.85), 0.0008, 2e-5),
    ((136.45, 34.55, 137.10, 35.15), 0.0008, 2e-5),
    ((130.05, 33.45, 130.65, 33.80), 0.0008, 2e-5),
    ((140.85, 38.05, 141.25, 38.45), 0.0008, 2e-5),
    ((140.55, 41.65, 140.90, 41.90), 0.0008, 2e-5),
    ((127.50, 26.00, 127.95, 26.45), 0.0008, 2e-5),
    # where the long lines run (Kantō to Kansai, the Inland Sea, northern Kyūshū, the Pacific coast north): ~500 m
    ((134.00, 33.90, 140.90, 36.00), 0.005, 3e-4),
    ((130.30, 33.40, 135.00, 34.90), 0.005, 3e-4),
    ((140.30, 36.00, 141.70, 38.80), 0.005, 3e-4),
    ((139.80, 40.50, 141.60, 42.20), 0.005, 3e-4),
    (BOX, 0.012, 3e-3),                                  # everything else: ~1 km, big islands only
]


def fetch():
    import pyarrow.dataset as ds
    import pyarrow.fs as pfs
    s3 = pfs.S3FileSystem(anonymous=True, region="us-west-2")
    d = ds.dataset(f"overturemaps-us-west-2/release/{RELEASE}/theme=base/type=land/", filesystem=s3, format="parquet")
    x0, y0, x1, y1 = BOX
    f = (ds.field("class") == "land") & (ds.field("bbox", "xmin") < x1) & (ds.field("bbox", "xmax") > x0) & \
        (ds.field("bbox", "ymin") < y1) & (ds.field("bbox", "ymax") > y0)
    return d.to_table(columns=["geometry"], filter=f)


def fetch_water():
    import pyarrow.dataset as ds
    import pyarrow.fs as pfs
    s3 = pfs.S3FileSystem(anonymous=True, region="us-west-2")
    d = ds.dataset(f"overturemaps-us-west-2/release/{RELEASE}/theme=base/type=water/", filesystem=s3, format="parquet")
    x0, y0, x1, y1 = BOX
    f = ds.field("subtype").isin(["lake", "pond", "reservoir"]) & (ds.field("bbox", "xmin") < x1) & \
        (ds.field("bbox", "xmax") > x0) & (ds.field("bbox", "ymin") < y1) & (ds.field("bbox", "ymax") > y0) & \
        ((ds.field("bbox", "xmax") - ds.field("bbox", "xmin")) > 0.004)
    return d.to_table(columns=["geometry", "names"], filter=f)


def parks_fix(s):
    import pyarrow.dataset as ds
    import pyarrow.fs as pfs
    rows = []
    for m in re.finditer(r'^    \{ (?:n: "([^"]+)", )?r: \d, (?:at: \[\[[^\]]*\]\], )?c: (\[\[.*?\]\]) \},?(?: // (\S+))?$', s, flags=re.M):
        name = m.group(1) or m.group(3)
        if name in PARKS:
            pts = [tuple(map(float, q.split(","))) for q in re.findall(r"\[([\d.]+, [\d.]+)\]", m.group(2))]
            rows.append((name, m.group(2), pts))
    s3 = pfs.S3FileSystem(anonymous=True, region="us-west-2")
    d = ds.dataset(f"overturemaps-us-west-2/release/{RELEASE}/theme=base/type=land_use/", filesystem=s3, format="parquet")
    f = None
    for _, _, pts in rows:
        la = [p[0] for p in pts]; lo = [p[1] for p in pts]
        q = (ds.field("bbox", "xmin") < max(lo) + 0.01) & (ds.field("bbox", "xmax") > min(lo) - 0.01) & \
            (ds.field("bbox", "ymin") < max(la) + 0.01) & (ds.field("bbox", "ymax") > min(la) - 0.01)
        f = q if f is None else f | q
    t = d.to_table(columns=["geometry", "names"], filter=f).to_pylist()
    for name, old, pts in rows:
        here = Polygon([(p[1], p[0]) for p in pts]).buffer(0.004)
        found = [make_valid(wkb.loads(r["geometry"])) for r in t
                 if any(k in ((r["names"] or {}).get("primary") or "") for k in PARKS[name])]
        found = [g for g in found if g.intersects(here) and g.area < here.area * 6]
        if not found:
            print("park not found, kept by hand:", name, file=sys.stderr)
            continue
        g = unary_union(found).buffer(0.0007, join_style=2).buffer(-0.0007, join_style=2)
        g = max(polys(g), key=lambda p: p.area)
        x0, y0, x1, y1 = g.bounds
        g = g.simplify(max(0.00006, max(x1 - x0, y1 - y0) / 60), preserve_topology=True)
        c = "[" + ", ".join(f"[{lat:.4f}, {lon:.4f}]" for lon, lat in list(g.exterior.coords)[:-1]) + "]"
        s = s.replace("c: " + old + " }", "c: " + c + " }", 1)
    return s


def lakes_block(table):
    rows = [(r["names"] or {}).get("primary") for r in table.select(["names"]).to_pylist()]
    geoms = table.column("geometry").to_pylist()
    out = ["    // lakes-start (tools/coast.py: real outlines from Overture Maps / OpenStreetMap)"]
    for name, osm, at in LAKES:
        found = [make_valid(wkb.loads(g)) for n, g in zip(rows, geoms) if n in osm]
        if name in LAKE_NEAR:
            x, y = LAKE_NEAR[name]
            found = [g for g in found if abs(g.centroid.x - x) < 0.1 and abs(g.centroid.y - y) < 0.1]
        if not found:
            print("lake not found:", name or osm, file=sys.stderr)
            continue
        g = max(polys(unary_union(found)), key=lambda p: p.area) if len(osm) == 1 else unary_union(found).buffer(0.003).buffer(-0.003)
        g = max(polys(g), key=lambda p: p.area)
        x0, y0, x1, y1 = g.bounds
        g = g.simplify(max(0.00015, max(x1 - x0, y1 - y0) / 90), preserve_topology=True)
        c = ", ".join(f"[{lat:.4f}, {lon:.4f}]" for lon, lat in list(g.exterior.coords)[:-1])
        head = (f'n: "{name}", ' if name else "") + (f"at: {at}, " if at else "")
        out.append(f"    {{ {head}c: [{c}] }},{'' if name else ' // ' + osm[0]}")
    out.append("    // lakes-end")
    return "\n".join(out) + "\n"


def polys(g):
    if g.is_empty:
        return []
    if isinstance(g, Polygon):
        return [g]
    if isinstance(g, MultiPolygon):
        return list(g.geoms)
    return [p for q in getattr(g, "geoms", []) for p in polys(q)]


def main():
    if len(sys.argv) > 1:
        import pyarrow.parquet as pq
        table = pq.read_table(sys.argv[1], columns=["geometry"])
    else:
        table = fetch()
    raw = [make_valid(wkb.loads(g)) for g in table.column("geometry").to_pylist()]
    raw = [p for g in raw for p in polys(g)]
    tree = STRtree(raw)
    print(f"{len(raw)} land pieces read", file=sys.stderr)

    # each zone: its share of the land (not taken by an earlier zone), narrow canals closed, small islands dropped,
    # simplified at the zone's tolerance
    done, pieces = None, []
    for z, tol, amin in ZONES:
        zb = box(*z)
        area = zb if done is None else zb.difference(done)
        done = zb if done is None else done.union(zb)
        if area.is_empty:
            continue
        near = [raw[i] for i in tree.query(zb)]
        near = [p.simplify(tol / 3, preserve_topology=True) for p in near if p.area >= amin / 4]
        # a little past the zone's edge, so the neighbours' simplified outlines overlap instead of leaving slivers
        grown = area.buffer(tol * 3, join_style=2)
        part = unary_union([p.intersection(grown) for p in near])
        if part.is_empty:
            continue
        part = part.buffer(tol * 0.6, join_style=2).buffer(-tol * 0.6, join_style=2).intersection(grown)
        keep = [p for p in polys(part) if p.area >= amin]
        pieces.append(unary_union(keep).simplify(tol, preserve_topology=True))
        print(z, sum(len(p.exterior.coords) for p in polys(pieces[-1])), file=sys.stderr)
    # zone seams: a tiny closing removes the slivers left where two zones' outlines meet
    land2 = unary_union(pieces).buffer(0.0001, join_style=2).buffer(-0.0001, join_style=2)
    sea = box(*BOX).difference(land2)
    # the sea's own small leftovers (lagoons cut off by the simplification) go too
    sea = unary_union([p for p in polys(sea) if p.area > 2e-6])

    rings = []
    for p in polys(sea):
        for r in [p.exterior, *p.interiors]:
            c = list(r.coords)[:-1]
            if len(c) >= 3:
                rings.append(c)
    print(f"{len(rings)} rings, {sum(map(len, rings))} points", file=sys.stderr)

    # one string per ring: first point absolute, then steps, all in 1e-4° (~10 m): "lat,lon lat,lon …"
    def enc(ring):
        out, pl, po = [], 0, 0
        for lon, lat in ring:
            a, o = round(lat * 1e4), round(lon * 1e4)
            if out and a == pl and o == po:
                continue
            out.append(f"{a - pl},{o - po}")
            pl, po = a, o
        return " ".join(out)
    body = ",\n    ".join(f'"{enc(r)}"' for r in rings)
    block = (f"  // sea: the real coast, built by tools/coast.py from Overture Maps / OpenStreetMap land (© OpenStreetMap "
             f"contributors, ODbL).\n  // Rings of steps in 1e-4°, first point absolute; drawn even-odd, so islands are "
             f"just more rings. Don't edit by hand.\n  // sea-start\n  sea: [\n    {body}\n  ],\n  // sea-end\n")
    s = SCENERY.read_text()
    if "// sea-start" in s:
        s = re.sub(r"  // sea: the real coast.*?// sea-end\n", lambda m: block, s, flags=re.S)
    else:
        s = s.replace("  water: [\n", block + "\n  water: [\n", 1)
    water = fetch_water()
    lakes = lakes_block(water)
    s = re.sub(r"    // (lakes and ponds|lakes-start).*?(?=    \{ c: \[\[35\.7135)", lambda m: lakes, s, flags=re.S)
    s = parks_fix(s)
    SCENERY.write_text(s)
    print(f"scenery.js: {len(body) // 1024} KB of coast", file=sys.stderr)


if __name__ == "__main__":
    main()
