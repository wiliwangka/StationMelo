"use strict";
// The home page's route finder: shared/network.js is up to date with the line pages, and shared/route.js finds
// sensible routes on it (the right lines, transfers where the stations are, walks between differently named ones).
const { describe, test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const vm = require("vm");
const Net = require("../tools/build-network.js");
const R = require("../public/shared/route.js");

const win = {};
vm.runInNewContext(fs.readFileSync(Net.OUT, "utf8"), { window: win });
const NET = win.NETWORK;
const place = (en) => {
  const all = NET.places.map((p, i) => i).filter((i) => NET.places[i][1] === en);
  assert.ok(all.length, `no station ${en}`);
  return all.sort((a, b) => NET.places[b][2].length - NET.places[a][2].length)[0];
};
const lineOf = (g) => NET.lines[g.line].d;
const name = (g, k) => NET.lines[g.line].s[g.stops[k < 0 ? g.stops.length + k : k]][0];

describe("network.js", () => {
  test("is up to date with the line pages (run `node tools/build-network.js`)", () => {
    assert.equal(fs.readFileSync(Net.OUT, "utf8"), Net.render(Net.build()));
  });
  test("has every line page", () => {
    const dirs = fs.readdirSync(Net.OUT.replace(/shared\/network\.js$/, "")).filter((d) => fs.existsSync(`${Net.OUT.replace(/shared\/network\.js$/, "")}${d}/line.js`));
    assert.deepEqual([...NET.lines].map((l) => l.d).sort(), dirs.sort());
  });
  test("same-name stations on different lines are one place (渋谷 has the 山手線 and 銀座線)", () => {
    const lines = new Set();
    const m = NET.places[place("Shibuya")][2];
    for (let k = 0; k < m.length; k += 2) lines.add(NET.lines[m[k]].d);
    assert.ok(lines.has("yamanote-line") && lines.has("ginza-line"), [...lines].join(" "));
  });
});

describe("route.js", () => {
  test("渋谷 → 秋葉原 leads with the 山手線, no transfers", () => {
    const [r] = R.plan(NET, place("Shibuya"), place("Akihabara"));
    assert.equal(r.transfers, 0);
    assert.equal(lineOf(r.legs[0]), "yamanote-line");
    assert.equal(r.legs[0].towards, -1, "a loop has no end to ride towards");
  });
  test("東京 → 博多 changes from the 東海道新幹線 to the 山陽新幹線 at 新大阪", () => {
    const [r] = R.plan(NET, place("Tokyo"), place("Hakata"));
    assert.deepEqual(r.legs.map(lineOf), ["tokaido-shinkansen", "sanyo-shinkansen"]);
    assert.equal(name(r.legs[0], -1), "新大阪");
    assert.equal(NET.lines[r.legs[1].line].s[r.legs[1].towards][0], "博多");
  });
  test("有楽町 → 霞ケ関 walks to 日比谷 for the 千代田線", () => {
    const [r] = R.plan(NET, place("Yurakucho"), place("Kasumigaseki"));
    assert.ok(r.walkFrom, "starts with a walk");
    assert.equal(name(r.legs[0], 0), "日比谷");
    assert.equal(lineOf(r.legs[0]), "chiyoda-line");
  });
  test("a transfer between stations with different names is a walk (津田沼 → 京成津田沼)", () => {
    const [r] = R.plan(NET, place("Takao"), place("Narita Airport"));
    const k = r.legs.findIndex((g) => g.walk);
    assert.ok(k >= 0, "no walk");
    assert.equal(name(r.legs[k], -1), "津田沼");
    assert.equal(name(r.legs[k + 1], 0), "京成津田沼");
  });
  test("each leg's stops follow the track, and legs join where they meet", () => {
    for (const [a, b] of [["Shinjuku", "Osaka"], ["Asakusa", "Shin-Osaka"], ["Ikebukuro", "Yokohama"], ["Kyoto", "Namba"]]) {
      for (const r of R.plan(NET, place(a), place(b))) {
        for (const g of r.legs) {
          const l = NET.lines[g.line], ok = new Set(l.e.map((e) => (Array.isArray(e) ? e : [e, e + 1]).join("-")));
          for (let k = 1; k < g.stops.length; k++) {
            const [x, y] = [g.stops[k - 1], g.stops[k]].sort((p, q) => p - q);
            assert.ok(ok.has(`${x}-${y}`), `${a} → ${b}: ${l.d} has no track ${l.s[x][0]}–${l.s[y][0]}`);
          }
        }
        assert.ok(r.min > 0 && r.stops > 0);
      }
    }
  });
  test("no route between stations no line joins (札幌 and 東京), and none from a station to itself", () => {
    assert.deepEqual(R.plan(NET, place("Sapporo"), place("Tokyo")), []);
    assert.deepEqual(R.plan(NET, place("Tokyo"), place("Tokyo")), []);
  });
  test("search finds stations by Japanese or English, without macrons, exact names first", () => {
    assert.equal(NET.places[R.find(NET, "shibuya")[0]][0], "渋谷");
    assert.equal(NET.places[R.find(NET, "渋谷")[0]][0], "渋谷");
    assert.equal(NET.places[R.find(NET, "Ōsaki")[0]][0], "大崎");
    assert.deepEqual(R.find(NET, "zzzz"), []);
    assert.ok(R.find(NET, "a").length <= 8);
  });
});
