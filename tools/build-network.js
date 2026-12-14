#!/usr/bin/env node
"use strict";
// Builds public/shared/network.js, the rail network the home page's route finder (乗換案内) searches.
// Run it after adding or changing a line page:   node tools/build-network.js
// (tests/data.test.js fails while the file is out of date.)
//
// Every line page (public/<dir>/line.js) gives its stations and, through TrainCore.route (shared/core.js), which
// stations its track joins: loops, "6" lines and branches included. Two stations on different pages are one
// transfer when they have the same name (findStation's rules: 〈…〉 notes and ヶ / ケ ignored) or are joined in
// STATION_GROUPS (有楽町 / 日比谷, a walk), and are less than 1.5 km apart. Names, colours and badges come from the
// home page's own line list, so the route finder shows each line the way the list does.
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..", "public");
const OUT = path.join(ROOT, "shared", "network.js");
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");
const Core = require(path.join(ROOT, "shared", "core.js"));

const norm = (s) => String(s || "").replace(/[〈（(].*?[〉）)]/g, "").replace(/[ヶヵ]/g, "ケ").replace(/\s/g, "");
const km = (a, b) => Math.hypot((a.lat - b.lat) * 111, (a.lon - b.lon) * 111 * Math.cos(a.lat * Math.PI / 180));
const round = (v, d) => Math.round(v * 10 ** d) / 10 ** d;
const unesc = (s) => s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"');
const TRANSFER_KM = 1.5;

function sandbox() {
  const win = {};
  win.window = win;
  const ctx = vm.createContext(win);
  vm.runInContext(read("shared/lines.js"), ctx, { filename: "shared/lines.js" });
  return { win, ctx };
}

function build() {
  // The home page's line list, in its order: <a class="line" href="dir/" style="--c:..;--f:.."><span class="tag">..</span>
  // <b>ja</b><small>en</small>. The Start here card is not in the list (its line is listed again below it).
  const home = read("index.html");
  const rows = [];
  const re = /<a class="line" href="([^"/]+)\/" style="--c:([^;"]+);--f:([^;"]+)"><span class="tag">([^<]*)<\/span><span class="tx"><b>([^<]*)<\/b><small>([^<]*)<\/small>/g;
  for (let m; (m = re.exec(home));) rows.push({ dir: m[1], c: m[2], f: m[3], tag: unesc(m[4]), ja: unesc(m[5]), en: unesc(m[6]) });
  // A line page the list leaves out (山手線 is only on the Start here card) comes after, named as its transfer chip.
  const shared = sandbox().win.LINES;
  for (const dir of fs.readdirSync(ROOT).filter((d) => fs.existsSync(path.join(ROOT, d, "line.js"))).sort()) {
    if (rows.some((r) => r.dir === dir)) continue;
    const k = Object.values(shared).find((v) => v.page === `../${dir}/`);
    if (!k) throw new Error(`${dir}: not on the home page and no LINES entry links to it`);
    const [r, g, b] = [1, 3, 5].map((o) => parseInt(k.color.slice(o, o + 2), 16));
    rows.push({ dir, c: k.color, f: r * 0.299 + g * 0.587 + b * 0.114 > 150 ? "#111" : "#fff", tag: k.code, ja: k.ja, en: k.en });
  }

  const lines = [], nodes = [];
  for (const r of rows) {
    if (!fs.existsSync(path.join(ROOT, r.dir, "line.js")) || lines.some((l) => l.d === r.dir)) continue;
    const { win, ctx } = sandbox();
    vm.runInContext(read(`${r.dir}/line.js`), ctx, { filename: `${r.dir}/line.js` });
    const S = win.STATIONS, R = Core.route(S, win.LINE);
    const li = lines.length;
    const sk = /shinkansen/.test(r.dir);
    const line = { d: r.dir, t: r.tag, ja: r.ja, en: r.en, c: r.c, f: r.f, sk: sk ? 1 : 0, loop: R.LOOP ? 1 : 0, s: [], e: [] };
    S.forEach((s, i) => {
      line.s.push([s.ja, s.en, round(s.lat, 4), round(s.lon, 4)]);
      nodes.push({ li, i, ja: s.ja, n: norm(s.ja), lat: s.lat, lon: s.lon });
      for (const j of R.links(i)) if (j > i) line.e.push(j === i + 1 ? i : [i, j]);
    });
    // most links are i → i + 1: those are listed by their first station alone
    lines.push(line);
  }

  // Places: what the From / To boxes offer. Stations with the same name less than TRANSFER_KM apart are one place,
  // whatever line they are on. Each place: [ja, en, [line, station, line, station, ...]].
  const byName = new Map();
  for (const nd of nodes) (byName.get(nd.n) || byName.set(nd.n, []).get(nd.n)).push(nd);
  const places = [];
  for (const group of byName.values()) {
    const left = group.slice();
    while (left.length) {
      const seed = left.shift(), members = [seed];
      for (let k = 0; k < left.length;) {
        if (members.some((m) => km(m, left[k]) < TRANSFER_KM)) { members.push(left[k]); left.splice(k, 1); k = 0; } else k++;
      }
      const s = lines[seed.li].s[seed.i];
      members.forEach((m) => { m.p = places.length; });
      places.push([s[0], s[1], members.flatMap((m) => [m.li, m.i])]);
    }
  }

  // Walks between differently named stations joined in STATION_GROUPS: [place, place] pairs.
  const { win } = sandbox();
  const walks = [];
  const groupOf = (n) => win.STATION_GROUPS.findIndex((g) => g.includes(n));
  for (let a = 0; a < nodes.length; a++) {
    const ga = groupOf(nodes[a].n);
    if (ga < 0) continue;
    for (let b = a + 1; b < nodes.length; b++) {
      const A = nodes[a], B = nodes[b];
      if (A.p === B.p || A.n === B.n || groupOf(B.n) !== ga || km(A, B) >= TRANSFER_KM) continue;
      const pair = A.p < B.p ? [A.p, B.p] : [B.p, A.p];
      if (!walks.some((w) => w[0] === pair[0] && w[1] === pair[1])) walks.push(pair);
    }
  }
  walks.sort((x, y) => x[0] - y[0] || x[1] - y[1]);
  return { lines, places, walks };
}

function render(net) {
  const head = "// Generated by tools/build-network.js from every line page: do not edit by hand, run `node tools/build-network.js`.\n" +
    "// The rail network the home page's route finder searches. lines[k]: { d: page folder, t: badge, ja, en, c: colour,\n" +
    "// f: badge text colour, sk: Shinkansen, loop, s: stations [ja, en, lat, lon], e: track links (a number i joins i and\n" +
    "// i + 1; a pair [i, j] joins i and j) }. places: [ja, en, [line, station, ...]], one per station name and town.\n" +
    "// walks: [place, place], differently named stations joined for transfers (有楽町 / 日比谷).\n";
  const lines = net.lines.map((l) => "  " + JSON.stringify(l)).join(",\n");
  return `${head}window.NETWORK = {\nlines: [\n${lines}\n],\nplaces: ${JSON.stringify(net.places)},\nwalks: ${JSON.stringify(net.walks)}\n};\n`;
}

if (require.main === module) {
  const net = build();
  fs.writeFileSync(OUT, render(net));
  const st = net.lines.reduce((n, l) => n + l.s.length, 0);
  console.log(`${path.relative(process.cwd(), OUT)}: ${net.lines.length} lines, ${st} stations, ${net.places.length} places, ${net.walks.length} walks`);
}

module.exports = { build, render, OUT };
