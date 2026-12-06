"use strict";
// Loads the site's data the way the pages do: each line page runs shared/lines.js, then its own line.js, in one
// window. Here each line gets its own sandbox (a vm context standing in for `window`), so no line sees another's
// STATIONS, and window.LINES / STATION_GROUPS / findStation come from the real shared/lines.js.
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..", "..", "public");
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");
const exists = (rel) => fs.existsSync(path.join(ROOT, rel));

function sharedWindow() {
  const win = {};
  win.window = win;
  const ctx = vm.createContext(win);
  vm.runInContext(read("shared/lines.js"), ctx, { filename: "shared/lines.js" });
  return { win, ctx };
}

// Folders under public/ that are line pages (they have a line.js).
function lineDirs() {
  return fs.readdirSync(ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory() && exists(`${d.name}/line.js`))
    .map((d) => d.name)
    .sort();
}

const cache = new Map();
function loadLine(dir) {
  if (cache.has(dir)) return cache.get(dir);
  const { win, ctx } = sharedWindow();
  vm.runInContext(read(`${dir}/line.js`), ctx, { filename: `${dir}/line.js` });
  const line = { dir, LINE: win.LINE, STATIONS: win.STATIONS, MELODIES: win.MELODIES || {}, LINES: win.LINES, win };
  cache.set(dir, line);
  return line;
}

// The shared dictionary on its own (what every page starts from).
const shared = sharedWindow().win;

// A page as window.LINES names it, and the LINES keys whose chips link to that page.
const pageOf = (dir) => `../${dir}/`;
const keysOf = (dir) => Object.keys(shared.LINES).filter((k) => shared.LINES[k].page === pageOf(dir));
const dirOf = (page) => page.replace(/^\.\.\//, "").replace(/\/$/, "");

// Station names the way findStation compares them, and the distance between two stations in km.
const norm = (s) => String(s || "").replace(/[〈（(].*?[〉）)]/g, "").replace(/[ヶヵ]/g, "ケ").replace(/\s/g, "");
const km = (a, b) => Math.hypot((a.lat - b.lat) * 111, (a.lon - b.lon) * 111 * Math.cos(a.lat * Math.PI / 180));

// How a station `s` (from another page) is found on line `to`: by name, through STATION_GROUPS, or only as the
// nearest station. { i, kind, km }, or { i: -1 }.
function arrive(to, s) {
  const i = to.win.findStation(to.STATIONS, s.ja, s.lat, s.lon);
  if (i < 0) return { i };
  const t = to.STATIONS[i], n = norm(s.ja);
  const group = to.win.STATION_GROUPS.find((g) => g.includes(n));
  const kind = norm(t.ja) === n ? "name" : group && group.includes(norm(t.ja)) ? "group" : "nearest";
  return { i, kind, km: km(s, t) };
}

module.exports = { ROOT, read, exists, sharedWindow, lineDirs, loadLine, shared, pageOf, keysOf, dirOf, norm, km, arrive };
