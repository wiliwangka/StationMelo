"use strict";
// The rules in public/shared/core.js (and findStation in shared/lines.js), on small made-up lines where every
// answer can be worked out by hand, then auto mode on every real line from every station.
const { describe, test } = require("node:test");
const assert = require("node:assert/strict");
const site = require("./lib/site");
const Core = require("../public/shared/core.js");

const line = (n, more = {}) => Array.from({ length: n }, (_, i) => ({ n: i + 1, ja: `S${i}`, en: `S${i}`, lat: 35, lon: 139 + i / 100, tr: [], ...(more[i] || {}) }));
const plain = Core.route(line(5), { loop: false });
const loop = Core.route(line(6), { loop: true });
const six = Core.route(line(6), { loop: false, loopTo: 2 });
// a "Y": main line 0-1-2-3-4 (numbered 1-5), a branch 2-5-6 (numbered 13, 14)
const ySt = line(7, { 5: { n: 13, from: 2 }, 6: { n: 14 } });
const Y = Core.route(ySt, { loop: false });

// Auto mode as app.js runs it: rideStart before the first station is marked visited, then rideNext until null.
function ride(R, cur, { dir = 1, came = null, visited = new Set() } = {}) {
  const r = Core.rideStart(R, cur, dir, came, visited);
  visited.add(cur);
  const order = [cur];
  for (let guard = 0; guard < 4 * R.N + 4; guard++) {
    const step = Core.rideNext(R, r, cur, visited);
    if (!step) return { order, ended: true, dir: r.dir };
    assert.ok(Number.isInteger(step.to) && step.to >= 0 && step.to < R.N, `ride went to ${step.to}`);
    assert.ok(step.dir === 1 || step.dir === -1);
    cur = step.to;
    visited.add(cur);
    order.push(cur);
  }
  return { order, ended: false };
}

describe("route: the track", () => {
  test("a line: ends stop, nothing branches", () => {
    assert.equal(plain.N, 5);
    assert.ok(!plain.LOOP && !plain.BR && plain.TO === null);
    assert.equal(plain.fix(-1), 0);
    assert.equal(plain.fix(5), 4);
    assert.equal(plain.trk(3), 2);
    assert.equal(plain.nextOf(3), 4);
  });

  test("a loop wraps round", () => {
    assert.ok(loop.LOOP && !loop.BR);
    assert.equal(loop.fix(-1), 5);
    assert.equal(loop.fix(6), 0);
    assert.equal(loop.nextOf(5), 0);
  });

  test('a "6": the last station joins back to loopTo, but the ends still stop', () => {
    assert.equal(six.TO, 2);
    assert.equal(six.nextOf(5), 2);
    assert.equal(six.nextOf(4), 5);
    assert.equal(six.fix(6), 5);
    assert.equal(Core.route(line(6), { loop: true, loopTo: 2 }).TO, null, "loopTo is ignored on a loop");
  });

  test("branches: `from` starts a branch, the track is a tree from station 0", () => {
    assert.ok(Y.BR);
    assert.ok(Y.isBr(5) && !Y.isBr(6) && !Y.isBr(3));
    assert.equal(Y.trk(5), 2);
    assert.equal(Y.trk(6), 5);
    assert.deepEqual(Y.kids(2), [3, 5]);
    assert.deepEqual(Y.kids(4), [], "the main line ends at 4: 5 is not after it");
    assert.deepEqual(Y.nbrs(2), [1, 3, 5]);
    assert.deepEqual(Y.nbrs(0), [1]);
    assert.deepEqual(Y.nbrs(6), [5]);
  });

  // an "O" with a tail: loop 0-1-2-3-4 (numbered 1-5), a branch 2-5-6 (numbered 13, 14), as 名城線 with 名港線
  const oSt = line(7, { 5: { n: 13, from: 2 }, 6: { n: 14 } });
  const O = Core.route(oSt, { loop: true });
  test("a loop with a branch: the loop closes, the branch hangs off it", () => {
    assert.ok(O.LOOP && O.BR && O.LB);
    assert.equal(O.M, 5, "the loop is stations 0-4");
    assert.equal(O.trk(0), 4, "station 0 is reached from the loop's last station");
    assert.equal(O.trk(5), 2);
    assert.deepEqual(O.kids(4), [0], "round the loop, not into the branch");
    assert.deepEqual(O.kids(2), [3, 5]);
    assert.deepEqual(O.nbrs(0), [4, 1]);
    assert.deepEqual(O.nbrs(6), [5]);
    assert.deepEqual(O.waysOn(2, 1, null), [3, 5], "▶ at the junction: on round the loop, or into the branch");
    assert.deepEqual(O.waysOn(2, -1, 3), [1, 5], "◀ coming round from 3: on round the loop, or into the branch");
    assert.deepEqual(O.waysOn(0, -1, null), [4], "◀ at station 0 goes on round the loop");
    assert.equal(O.endOf(2, 3), -1, "round the loop has no far end");
    assert.equal(O.endOf(2, 5), 6);
    assert.equal(O.endOf(5, 2), -1, "back onto the loop: no far end either");
  });

  test("waysOn: ▶ leads every way away from station 0, ◀ back, or on into the other ways after coming in from one", () => {
    assert.deepEqual(Y.waysOn(2, 1, null), [3, 5], "a junction: two ways on, so the picker opens");
    assert.deepEqual(Y.waysOn(2, -1, null), [1]);
    assert.deepEqual(Y.waysOn(2, -1, 1), [1], "came from 1: ◀ goes back there");
    assert.deepEqual(Y.waysOn(2, -1, 3), [1, 5], "came in from 3: ◀ can carry on to 1 or into the branch");
    assert.deepEqual(Y.waysOn(0, -1, null), []);
    assert.deepEqual(Y.waysOn(4, 1, null), []);
    assert.deepEqual(Y.waysOn(6, 1, null), []);
    assert.equal(Y.stepTo(2, 1, null), 2, "no single way on: stays");
    assert.equal(Y.stepTo(3, 1, null), 4);
  });

  test("endOf: the far end beyond a way on (straight on toward station 0 at a junction)", () => {
    assert.equal(Y.endOf(2, 3), 4);
    assert.equal(Y.endOf(2, 5), 6);
    assert.equal(Y.endOf(2, 1), 0);
    assert.equal(Y.endOf(3, 2), 0);
    assert.equal(Y.endOf(6, 5), 0);
  });

  test("auto mode's order: station numbers when they run one way along every leg, else the list order", () => {
    assert.ok(Y.NUMKEY);
    assert.equal(Y.key(5), 13);
    const mixed = Core.route(line(7, { 2: { n: 9 }, 5: { n: 13, from: 2 }, 6: { n: 14 } }), { loop: false });
    assert.ok(!mixed.NUMKEY, "1, 2, 9, 4, 5 doesn't run one way");
    assert.equal(mixed.key(5), 5);
    const unnumbered = Core.route(line(7, { 3: { n: null }, 5: { n: 13, from: 2 }, 6: { n: 14 } }), { loop: false });
    assert.ok(!unnumbered.NUMKEY);
  });

  test("nextBy / jumpTo: the nearest number up or down; the lowest (highest) unvisited one", () => {
    assert.equal(Y.nextBy(2, 1), 3);
    assert.equal(Y.nextBy(2, -1), 1);
    assert.equal(Y.nextBy(5, -1), 2);
    assert.equal(Y.nextBy(5, 1), 6);
    assert.equal(Y.nextBy(4, 1), -1);
    assert.equal(Y.nextBy(0, -1), -1);
    const seen = new Set([0, 1, 2, 3, 4]);
    assert.equal(Y.jumpTo(1, seen), 5);
    assert.equal(Y.jumpTo(-1, seen), 6);
    assert.equal(Y.jumpTo(1, new Set([0, 1, 2, 3, 4, 5, 6])), -1);
  });
});

describe("auto mode on made-up lines", () => {
  test("a line rides to the end it faces, and turns round when it starts facing off an end", () => {
    assert.deepEqual(ride(plain, 2).order, [2, 3, 4]);
    assert.deepEqual(ride(plain, 2, { dir: -1 }).order, [2, 1, 0]);
    const r = ride(plain, 4);
    assert.deepEqual(r.order, [4, 3, 2, 1, 0]);
    assert.equal(r.dir, -1);
    assert.deepEqual(ride(plain, 0, { dir: -1 }).order, [0, 1, 2, 3, 4]);
  });

  test("a loop goes once round and stops back where it started", () => {
    assert.deepEqual(ride(loop, 2).order, [2, 3, 4, 5, 0, 1, 2]);
    assert.deepEqual(ride(loop, 2, { dir: -1 }).order, [2, 1, 0, 5, 4, 3, 2]);
    assert.deepEqual(ride(loop, 0, { visited: new Set([0, 1, 2, 3, 4, 5]) }).order, [0, 1, 2, 3, 4, 5, 0], "again once every station is visited");
  });

  test('a "6" rides like its trains: tail, once round the loop, end back at loopTo', () => {
    assert.deepEqual(ride(six, 0).order, [0, 1, 2, 3, 4, 5, 2], "tail, once round the loop, ends back at loopTo");
    assert.deepEqual(ride(six, 5).order, [5, 2], "▶ from the last station: on round to loopTo, then the end");
    assert.deepEqual(ride(six, 5, { dir: -1 }).order, [5, 4, 3, 2, 1, 0]);
    assert.deepEqual(ride(six, 2, { dir: -1 }).order, [2, 5, 4, 3, 2, 1, 0], "◀ from loopTo: round the loop first, then the tail");
    assert.deepEqual(ride(six, 3, { dir: 1 }).order, [3, 4, 5, 2]);
  });

  test("branches: out to an end, then a jump to the next station not yet visited", () => {
    assert.deepEqual(ride(Y, 0).order, [0, 1, 2, 3, 4, 5, 6]);
    assert.deepEqual(ride(Y, 4, { dir: -1 }).order, [4, 3, 2, 1, 0, 6, 5]);
    assert.deepEqual(ride(Y, 6, { dir: 1 }).order, [6, 5, 2, 1, 0, 4, 3], "at the end of the branch facing off it: rides the other way (down), then jumps to the highest number left");
  });

  test("branches: after a jump it never rides back through stations it has visited", () => {
    // in at 3 from 2, riding up: 3 4 | jump to 0 | 0 1 2, and 3 is visited: jump to 5 (it used to ride 3 4 again)
    assert.deepEqual(ride(Y, 3, { came: 2 }).order, [3, 4, 0, 1, 2, 5, 6]);
  });

  test("branches: with every station visited it rides to one end and stops", () => {
    const all = () => new Set([0, 1, 2, 3, 4, 5, 6]);
    assert.deepEqual(ride(Y, 2, { visited: all() }).order, [2, 3, 4]);
    assert.deepEqual(ride(Y, 2, { dir: -1, visited: all() }).order, [2, 1, 0]);
    assert.deepEqual(ride(Y, 5, { came: 2, visited: all() }).order, [5, 6]);
  });
});

describe("auto mode on every line, from every station", () => {
  for (const dir of site.lineDirs()) {
    test(dir, () => {
      const { STATIONS: S, LINE } = site.loadLine(dir);
      const R = Core.route(S, LINE), N = S.length;
      const all = () => new Set(S.map((s, i) => i));
      for (let i = 0; i < N; i++) {
        for (const d of [1, -1]) {
          for (const visited of [new Set(), all()]) {
            const full = visited.size === N, at = `from ${S[i].ja} (${i}) ${d > 0 ? "▶" : "◀"}${full ? ", all visited" : ""}`;
            const r = ride(R, i, { dir: d, visited });
            assert.ok(r.ended, `${at}: the ride never stops`);
            const o = r.order;
            if (R.LOOP && !R.BR) {
              assert.equal(o.length, N + 1, `${at}: one lap`);
              assert.equal(o[N], i, `${at}: back where it started`);
              assert.equal(new Set(o).size, N, `${at}: every station once`);
            } else if (R.TO != null) {
              // a "6": every move is along the track, and the ride ends at 光が丘 (◀) or back at loopTo (▶)
              for (let k = 1; k < o.length; k++) {
                const [a, b] = [o[k - 1], o[k]];
                assert.ok(Math.abs(a - b) === 1 || (a === N - 1 && b === R.TO) || (a === R.TO && b === N - 1), `${at}: ${a} → ${b} is off the track`);
              }
              const end = o[o.length - 1];
              assert.ok(end === 0 || (end === R.TO && o[o.length - 2] === N - 1), `${at}: stops at an end: ${o.join(" ")}`);
            } else if (!R.BR) {
              const step = o.length > 1 ? o[1] - o[0] : 0;
              assert.ok(o.every((x, k) => x === i + k * step), `${at}: station by station`);
              assert.ok(o[o.length - 1] === 0 || o[o.length - 1] === N - 1, `${at}: stops at an end`);
            } else {
              assert.equal(new Set(o).size, o.length, `${at}: rides through a station twice: ${o.join(" ")}`);
              if (!full) {
                assert.equal(o.length, N, `${at}: visits every station: ${o.join(" ")}`);
              } else {
                for (let k = 1; k < o.length; k++) assert.ok(R.nbrs(o[k - 1]).includes(o[k]), `${at}: jumps with every station visited`);
              }
            }
          }
        }
        // branched lines: coming in from each neighbour (the way the last move went)
        if (R.BR) {
          for (const came of R.nbrs(i)) {
            const r = ride(R, i, { came });
            assert.ok(r.ended && r.order.length === N && new Set(r.order).size === N, `from ${S[i].ja} coming from ${S[came].ja}: ${r.order.join(" ")}`);
          }
        }
      }
    });
  }

  // Rides recorded on the pages (start station, the station it came from, ◀ / ▶), fixed when they stopped riding
  // back along the main line after a jump.
  test("京成線: up from 日暮里 jumps from 京成上野 to 押上 (not back along the main line)", () => {
    const { STATIONS: S, LINE } = site.loadLine("keisei-line");
    const r = ride(Core.route(S, LINE), 1, { came: 0, dir: -1, visited: new Set([1]) });
    assert.deepEqual(r.order.map((i) => S[i].ja), [...S.slice(1, 42), S[0], ...S.slice(42).reverse()].map((s) => s.ja));
  });

  test("丸ノ内線: down from 霞ケ関 to 荻窪, a jump to 池袋 and down to 銀座, then the 方南町 branch", () => {
    const { STATIONS: S, LINE } = site.loadLine("marunouchi-line");
    const at = (ja) => S.findIndex((s) => s.ja === ja);
    const down = (a, b) => Array.from({ length: a - b + 1 }, (_, k) => a - k);
    const r = ride(Core.route(S, LINE), at("霞ケ関"), { came: at("銀座"), visited: new Set([at("霞ケ関")]) });
    const want = [...down(at("霞ケ関"), at("荻窪")), ...down(at("池袋"), at("銀座")), at("方南町"), at("中野富士見町"), at("中野新橋")];
    assert.deepEqual(r.order.map((i) => S[i].ja), want.map((i) => S[i].ja));
  });
});

// ◀ / ▶ by hand: every move an arrow (or the junction picker it opens) makes must be along the track, and from every
// station every station the track joins it to must be one press away, whichever way the rider came in.
// Explores every (station, came-from) state the arrows can reach, starting from a tap on any station (came: null).
function arrowCheck(R, name = (i) => String(i)) {
  const seen = new Set(), todo = [];
  for (let i = 0; i < R.N; i++) todo.push([i, null]);
  while (todo.length) {
    const [i, came] = todo.pop(), id = `${i}<${came}`;
    if (seen.has(id)) continue;
    seen.add(id);
    const at = `at ${name(i)}${came == null ? "" : ` (in from ${name(came)})`}`;
    const links = R.links(i), reach = new Set();
    for (const d of [-1, 1]) {
      const w = R.ways(i, d, came);
      assert.equal(new Set(w).size, w.length, `${at}: ${d > 0 ? "▶" : "◀"} lists a way twice`);
      for (const k of w) {
        assert.ok(links.includes(k), `${at}: ${d > 0 ? "▶" : "◀"} jumps off the track to ${name(k)}`);
        reach.add(k);
        todo.push([k, R.BR ? i : null]); // only branched lines remember where the rider came from
      }
    }
    for (const k of links) assert.ok(reach.has(k), `${at}: no arrow leads to ${name(k)}, next to it on the track`);
  }
  return seen.size;
}

describe("◀ / ▶ by hand", () => {
  test("a line: one station each way, nothing past the ends", () => {
    assert.deepEqual(plain.ways(2, 1), [3]);
    assert.deepEqual(plain.ways(2, -1), [1]);
    assert.deepEqual(plain.ways(0, -1), []);
    assert.deepEqual(plain.ways(4, 1), []);
    arrowCheck(plain);
  });

  test("a loop wraps round", () => {
    assert.deepEqual(loop.ways(5, 1), [0]);
    assert.deepEqual(loop.ways(0, -1), [5]);
    arrowCheck(loop);
  });

  test('a "6": ▶ at the last station goes on round to loopTo, ◀ at loopTo asks which way', () => {
    // 0-1-2 tail, 2-3-4-5 loop, 5 joins back to 2 (大江戸線: 光が丘 … 都庁前, 新宿西口 … 新宿 → 都庁前)
    assert.deepEqual(six.links(5), [4, 2]);
    assert.deepEqual(six.links(2), [1, 3, 5]);
    assert.deepEqual(six.ways(5, 1), [2], "新宿 ▶ → 都庁前 (it used to stay at 新宿)");
    assert.deepEqual(six.ways(2, -1), [1, 5], "都庁前 ◀: down the tail or back round to 新宿");
    assert.deepEqual(six.ways(2, 1), [3], "都庁前 ▶ → 新宿西口, as the trains go");
    assert.deepEqual(six.ways(0, -1), []);
    assert.equal(six.farEnd(4, 1), 2, "▶ on a \"6\" ends at loopTo");
    assert.equal(six.farEnd(4, -1), 0);
    assert.equal(six.farEnd(2, -1), -1, "a junction has no single end");
    arrowCheck(six);
    // loopTo at station 0 (no tail) still reaches everything
    arrowCheck(Core.route(line(5), { loop: false, loopTo: 0 }));
  });

  test("branches and a loop with branches", () => {
    arrowCheck(Y);
    arrowCheck(Core.route(line(7, { 5: { n: 13, from: 2 }, 6: { n: 14 } }), { loop: true }));
    // two branches off one station, and a branch off a branch
    arrowCheck(Core.route(line(9, { 4: { n: 20, from: 1 }, 6: { n: 30, from: 1 }, 8: { n: 40, from: 5 } }), { loop: false }));
  });

  test("the labels: the end each arrow heads for", () => {
    assert.equal(plain.farEnd(2, 1), 4);
    assert.equal(plain.farEnd(2, -1), 0);
    assert.equal(plain.farEnd(0, -1), -1, "nothing past the end");
    assert.equal(loop.farEnd(2, 1), -1, "a loop keeps its own names (外回り / 内回り)");
    assert.equal(Y.farEnd(2, 1), -1, "a junction: the picker names the ways");
    assert.equal(Y.farEnd(1, 1), 4, "past a junction: straight on along the main line, as the picker names it");
    assert.equal(Y.farEnd(5, 1), 6);
    assert.equal(Y.farEnd(5, -1), 0);
  });

  test("at the end of the line ▶ offers a branch still to ride: its first station", () => {
    assert.equal(Y.branchLeft(4, new Set([0, 1, 2, 3, 4])), 5, "main line ridden, branch 5-6 not: go to 5");
    assert.equal(Y.branchLeft(4, new Set([0, 1, 2, 3, 4, 5])), 5, "part of the branch still to ride");
    assert.equal(Y.branchLeft(4, new Set([0, 1, 2, 3, 4, 5, 6])), -1, "every station ridden");
    assert.equal(Y.branchLeft(6, new Set([5, 6])), -1, "never the branch you are on");
    assert.equal(plain.branchLeft(4, new Set()), -1, "no branches");
    const two = Core.route(line(9, { 4: { n: 20, from: 1 }, 6: { n: 30, from: 1 }, 8: { n: 40, from: 5 } }), { loop: false });
    assert.equal(two.branchLeft(3, new Set([0, 1, 2, 3, 4, 5])), 6, "the first branch with a station not visited");
  });
});

describe("◀ / ▶ by hand on every line: every station reachable from its neighbours, both ways", () => {
  for (const dir of site.lineDirs()) {
    test(dir, () => {
      const { STATIONS: S, LINE } = site.loadLine(dir);
      const R = Core.route(S, LINE);
      // every station the map draws a segment to must be in links (the map and the arrows agree on the track)
      for (let i = 0; i < R.N; i++) for (const k of R.links(i)) assert.ok(R.links(k).includes(i), `${S[i].ja} → ${S[k].ja} is one way only`);
      arrowCheck(R, (i) => `${S[i].ja} (${i})`);
    });
  }
});

describe("what a station shows", () => {
  const LINES = {
    A: { kind: "jr", code: "A", color: "#111111", ja: "A線", en: "A Line", page: "../a/" },
    B: { kind: "fill", code: "B", color: "#222222", ja: "B線", en: "B Line" },
    C: { kind: "ring", code: "C", color: "#333333", ja: "C線", en: "C Line", page: "../c/" },
    SKT: { kind: "sk", code: "", color: "#444444", ja: "東海道新幹線", en: "Tōkaidō Shinkansen", page: "../t/" },
    SKY: { kind: "sk", code: "", color: "#555555", ja: "山形新幹線", en: "Yamagata Shinkansen" }
  };

  test("chips: lines with a page first, Shinkansen as 新幹線, unknown and page-less Shinkansen left off", () => {
    const cs = Core.chips({ tr: ["B", "SKY", "A", "X", "SKT", "C"] }, LINES);
    assert.deepEqual(cs.map((c) => c.k), ["A", "SKT", "C", "B"]);
    const sk = cs[1];
    assert.equal(sk.ja, "新幹線");
    assert.equal(sk.en, "Tōkaidō");
    assert.equal(sk.tip, "東海道新幹線");
    assert.equal(LINES.SKT.ja, "東海道新幹線", "the dictionary is left as it was");
  });

  test("chips: no chip for this page's own line", () => {
    assert.deepEqual(Core.chips({ tr: ["A", "B", "C"] }, LINES, "../a/").map((c) => c.k), ["C", "B"]);
    assert.deepEqual(Core.chips({}, LINES), []);
  });

  test("numOf: line code (or `pre`) and two digits; nothing for n: null", () => {
    const L = { code: "JC" };
    assert.deepEqual(Core.numOf({ n: 5 }, L), ["JC", "05"]);
    assert.deepEqual(Core.numOf({ n: 12, pre: "Mb" }, L), ["Mb", "12"]);
    assert.deepEqual(Core.numOf({ n: 3, pre: "" }, L), ["", "03"]);
    assert.deepEqual(Core.numOf({ n: 105 }, L), ["JC", "105"]);
    assert.deepEqual(Core.numOf({ n: null }, L), ["", ""]);
    assert.deepEqual(Core.numOf({ n: 7 }, {}), ["", "07"]);
  });

  test("thru: dotted lines past the ends, none on loops or a 6", () => {
    const S = line(5, { 0: { thru: ["A", "X"] }, 4: { thru: ["C"] } });
    assert.deepEqual(Core.thru(S, Core.route(S, {}), LINES).map((t) => [t.i, t.keys, t.nb]), [[0, ["A"], 1], [4, ["C"], 3]]);
    assert.deepEqual(Core.thru(S, Core.route(S, { loop: true }), LINES), []);
    const yS = line(7, { 4: { thru: ["A"] }, 5: { n: 13, from: 2 }, 6: { n: 14, thru: ["C"] } });
    assert.deepEqual(Core.thru(yS, Core.route(yS, {}), LINES).map((t) => [t.i, t.nb]), [[4, 3], [6, 5]]);
  });
});

describe("audio", () => {
  const S = [
    { mel: "a" }, { mel: "a" }, { mel: "a", old: "b" }, { mel: "c", old: "a" }, { mel: null, old: "d" }, { mel: "e", back: "f" }, { mel: null }
  ];
  const M = Core.melodies(S);

  test("each melody's use count (current and former)", () => {
    assert.deepEqual({ ...M.uses }, { a: 4, b: 1, c: 1, d: 1, e: 1 });
  });

  test("a station with two melodies plays the current one; ⇄ plays the former", () => {
    assert.equal(M.melOf(S[2], 1, false), "a");
    assert.equal(M.melOf(S[2], 1, true), "b");
    assert.equal(M.melOf(S[3], 1, false), "c");
    assert.equal(M.melOf(S[3], 1, true), "a");
    assert.equal(M.melOf(S[4], 1, false), "d", "no current recording: the former one");
    assert.ok(M.isOld(S[2], true) && !M.isOld(S[2], false) && !M.isOld(S[0], true));
  });

  test("⇄ plays the former generation in each direction (`old` / `oldBack`)", () => {
    const T = [{ mel: "x", back: "y", old: "z", oldBack: "w" }, { mel: "x", back: "y", old: "z" }];
    const N = Core.melodies(T);
    assert.deepEqual([1, -1].map((d) => N.melOf(T[0], d, false)), ["x", "y"]);
    assert.deepEqual([1, -1].map((d) => N.melOf(T[0], d, true)), ["z", "w"]);
    assert.deepEqual([1, -1].map((d) => N.melOf(T[1], d, true)), ["z", "z"]);
  });

  test("riding ◀ plays `back` where there is one", () => {
    assert.equal(M.melOf(S[5], -1, false), "f");
    assert.equal(M.melOf(S[5], 1, false), "e");
    assert.equal(M.melOf(S[0], -1, false), "a");
    assert.equal(M.melOf(S[6], 1, false), null);
  });

  // William's eight melody systems (2026-12-20): one lookup, platform → station → line → operator.
  describe("the eight melody systems", () => {
    const both = (M, s, swap, plat) => [1, -1].map((d) => M.melOf(s, d, swap, plat));
    const sys = (S, L, O, sh) => Core.systemOf(S, L, O, sh);

    test("A station × direction: each station, each way", () => {
      const S = [{ mel: "a1", back: "a2" }, { mel: "b1", back: "b2" }];
      const M = Core.melodies(S);
      assert.deepEqual(both(M, S[0]), ["a1", "a2"]);
      assert.deepEqual(both(M, S[1]), ["b1", "b2"]);
      assert.equal(sys(S), "A");
    });

    test("B station only: one song a station, both ways", () => {
      const S = [{ mel: "a" }, { mel: "b" }, { mel: "c" }];
      assert.deepEqual(both(Core.melodies(S), S[1]), ["b", "b"]);
      assert.equal(sys(S), "B");
    });

    test("C direction only: the line's pair at every station", () => {
      const S = [{}, {}, {}], L = { mel: "up", back: "down" };
      const M = Core.melodies(S, L);
      for (const s of S) assert.deepEqual(both(M, s), ["up", "down"]);
      assert.equal(sys(S, L), "C");
      assert.equal(sys([{ mel: "up", back: "down" }, { mel: "up", back: "down" }]), "C", "the same pair written on each station");
    });

    test("D line only: one sound everywhere", () => {
      const S = [{}, {}], L = { mel: "one" };
      assert.deepEqual(both(Core.melodies(S, L), S[1]), ["one", "one"]);
      assert.equal(sys(S, L), "D");
    });

    test("E network-wide: the operator's pair, on every line that names it", () => {
      const O = { toei: { mel: "sunao", back: "toei" } }, S = [{}, {}];
      assert.deepEqual(both(Core.melodies(S, { op: "toei" }, O), S[0]), ["sunao", "toei"]);
      assert.equal(sys(S, { op: "toei" }, O), "E");
      assert.equal(sys([{ mel: "x" }, { mel: "x" }], {}, {}, new Set(["x"])), "E", "a file other lines play too");
      const M = Core.melodies(S, { op: "nope" }, O);
      assert.equal(M.melOf(S[0], 1), null, "an unknown operator gives nothing");
    });

    test("F standard + local: the line's pair, some stations their own (one way or both)", () => {
      const L = { mel: "std1", back: "std2" };
      const S = [{}, { mel: "c1", back: "c2" }, { mel: "e" }, {}];
      const M = Core.melodies(S, L);
      assert.deepEqual(both(M, S[0]), ["std1", "std2"]);
      assert.deepEqual(both(M, S[1]), ["c1", "c2"]);
      assert.deepEqual(both(M, S[2]), ["e", "e"], "a local song without `back` plays both ways");
      assert.equal(sys(S, L), "F");
      // the standard pair written out on most stations, a few locals (not moved to LINE yet): still F
      assert.equal(sys([{ mel: "s", back: "t" }, { mel: "s", back: "t" }, { mel: "s", back: "t" }, { mel: "x" }]), "F");
    });

    test("F with history: a station's own current melody keeps the line's former pair", () => {
      const L = { mel: "ikst1", back: "ikst2", old: "sh3" };
      const S = [{ old: "seseragi" }, { mel: "atom-a", back: "atom-b", old: "atom-old" }, {}];
      const M = Core.melodies(S, L);
      assert.deepEqual(both(M, S[0]), ["ikst1", "ikst2"]);
      assert.deepEqual(both(M, S[0], true), ["seseragi", "seseragi"]);
      assert.deepEqual(both(M, S[1], true), ["atom-old", "atom-old"]);
      assert.deepEqual(both(M, S[2], true), ["sh3", "sh3"], "the line's former melody");
      assert.ok(S.every(M.hasOld));
    });

    test("G platform-specific: the platform picked (else the first) for the way the train goes", () => {
      const S = [{ mel: "station", plats: [
        { no: "1", dir: 1, mel: "yuenchi" }, { no: "2", dir: 1, mel: "umi", old: "umi-old" },
        { no: "3", dir: -1, mel: "kyokai" }, { no: "4", dir: -1, mel: "sf10" }] }, {}];
      const M = Core.melodies(S);
      assert.deepEqual(M.platsOf(S[0], 1).map((p) => p.no), ["1", "2"]);
      assert.deepEqual(M.platsOf(S[0], -1).map((p) => p.no), ["3", "4"]);
      assert.equal(M.melOf(S[0], 1), "yuenchi", "no platform picked: the first");
      assert.equal(M.melOf(S[0], 1, false, "2"), "umi");
      assert.equal(M.melOf(S[0], 1, true, "2"), "umi-old");
      assert.equal(M.melOf(S[0], 1, true, "1"), "yuenchi", "a platform without a former melody stays current");
      assert.equal(M.melOf(S[0], -1, false, "4"), "sf10");
      assert.equal(M.melOf(S[0], -1, false, "2"), "kyokai", "a platform of the other way: the first of this way");
      assert.ok(M.hasOld(S[0]));
      assert.equal(sys(S), "G");
    });

    test("H selected stations: a few songs, the rest a bell or nothing", () => {
      const S = [{ mel: false }, { mel: "local" }, { mel: false }, { mel: false }];
      const M = Core.melodies(S);
      assert.equal(M.melOf(S[0], 1), null);
      assert.equal(M.stateOf(S[0], 1), "none");
      assert.equal(M.stateOf(S[1], 1), "ok");
      assert.equal(sys(S), "H");
      // a line-wide bell, a station with its own song (LINE.sound is the whole line's, so the song says it is a
      // departure melody), and one with nothing at all
      const L = { mel: "bell", sound: "bell" }, T = [{}, { mel: "local", sound: "dep" }, { mel: false }];
      const N = Core.melodies(T, L);
      assert.deepEqual(T.map((s) => N.melOf(s, 1)), ["bell", "local", null]);
      assert.deepEqual(T.map((s) => N.soundOf(s, 1)), ["bell", "dep", "bell"]);
      assert.equal(sys(T, L), "H");
    });

    test("no melody (`mel: false`) and not recorded (left out) are told apart", () => {
      const S = [{ mel: false }, {}, { mel: null }], M = Core.melodies(S);
      assert.deepEqual(S.map((s) => M.stateOf(s, 1)), ["none", "missing", "missing"]);
      const L = { mel: "std" }, N = Core.melodies(S, L);
      assert.deepEqual(S.map((s) => N.melOf(s, 1)), [null, "std", "std"], "the line's melody fills a gap, not a `false`");
      assert.equal(sys([{}, {}]), null, "no melodies at all");
    });

    test("`back: false`: a melody riding ▶, none riding ◀ (the line's doesn't fill in)", () => {
      const s = { mel: "a", back: false }, M = Core.melodies([s], { mel: "std", back: "stdb" });
      assert.equal(M.melOf(s, 1), "a");
      assert.equal(M.melOf(s, -1), null);
      assert.equal(M.stateOf(s, -1), "none");
    });

    test("sound kind: from the level that gave the file, then the station, the line, 発車メロディ", () => {
      const L = { sound: "arr" }, S = [{ mel: "a" }, { mel: "b", sound: "app" }, { plats: [{ no: 1, mel: "c", sound: "bell" }] }];
      const M = Core.melodies(S, L);
      assert.deepEqual(S.map((s) => M.soundOf(s, 1)), ["arr", "app", "bell"]);
      assert.equal(Core.melodies([{ mel: "a" }]).soundOf({ mel: "a" }, 1), "dep");
      assert.equal(Core.SOUNDS.dep, "発車メロディ");
      assert.equal(Core.SOUNDS.app, "接近メロディ");
    });

    test("LINE.system, when set, is taken as it is", () => assert.equal(sys([{ mel: "a" }], { system: "H" }), "H"));
  });

  test("file names: everything in audio/, announcements in a folder named like the page", () => {
    assert.equal(Core.melFile("sh1"), "../audio/melodies/sh1.mp3");
    assert.equal(Core.melFile(null), "");
    assert.equal(Core.annFile({ n: 3, en: "Tokyo" }, {}, "../chuo-line/"), "../audio/announcements/chuo-line/03 - Tokyo.mp3");
    assert.equal(Core.annFile({ n: 3, en: "Tokyo", ann: false }, {}, "../chuo-line/"), "");
    assert.equal(Core.annFile({ n: 1, en: "Tokyo" }, { annNo: () => 31 }, "../yamanote-line/"), "../audio/announcements/yamanote-line/31 - Tokyo.mp3");
    assert.equal(Core.annFile({ n: 12, en: "Ōji" }, {}, "../keihin-tohoku-line/"), "../audio/announcements/keihin-tohoku-line/12 - Ōji.mp3");
    // the page the way app.js finds it, from the address bar
    for (const path of ["/chuo-line/", "/chuo-line/index.html"]) {
      assert.equal(Core.annFile({ n: 1, en: "Tokyo" }, {}, Core.pageOf(path)), "../audio/announcements/chuo-line/01 - Tokyo.mp3", path);
    }
  });
});

describe("links between pages", () => {
  test("hereHash / parseHere carry a station's name and position", () => {
    const s = { ja: "日本橋〈東京〉 & #=?", lat: 35.6812, lon: 139.7671 };
    const h = Core.parseHere("#" + Core.hereHash(s));
    assert.deepEqual({ ...h }, { at: s.ja, lat: s.lat, lon: s.lon });
    assert.equal(Core.parseHere(""), null);
    assert.equal(Core.parseHere("#x=1"), null);
    assert.ok(Number.isNaN(Core.parseHere("at=東京").lat));
  });

  test("pageOf: a page's path the way LINES names pages", () => {
    assert.equal(Core.pageOf("/chuo-line/"), "../chuo-line/");
    assert.equal(Core.pageOf("/chuo-line/index.html"), "../chuo-line/");
    assert.equal(Core.pageOf("/a/b/chuo-line/"), "../chuo-line/");
  });

  const find = site.shared.findStation;
  const st = [
    { ja: "東京", lat: 35.6812, lon: 139.7671 },
    { ja: "千駄ケ谷", lat: 35.6812, lon: 139.7113 },
    { ja: "日比谷", lat: 35.6748, lon: 139.7598 },
    { ja: "府中", lat: 35.6720, lon: 139.4800 },
    { ja: "府中", lat: 34.5687, lon: 133.2369 }
  ];
  test("findStation: by name, ignoring notes and ヶ / ケ, the nearest of two with the same name", () => {
    assert.equal(find(st, "東京", 35.68, 139.76), 0);
    assert.equal(find(st, "東京〈丸ノ内〉", NaN, NaN), 0);
    assert.equal(find(st, "千駄ヶ谷", 35.68, 139.71), 1);
    assert.equal(find(st, "府中", 34.57, 133.24), 4);
    assert.equal(find(st, "府中", 35.67, 139.48), 3);
  });

  test("findStation: a station joined under another name (STATION_GROUPS)", () => {
    assert.equal(find(st, "有楽町", 35.675, 139.763), 2);
  });

  test("findStation: else the nearest station within 10 km, for pages that stop short", () => {
    assert.equal(find(st, "どこか", 35.70, 139.80), 0, "3.6 km from 東京");
    assert.equal(find(st, "どこか", 35.80, 139.90), -1, "18 km away");
    assert.equal(find(st, "どこか", NaN, NaN), -1);
    assert.equal(find(st, "どこか", 35.70, NaN), -1);
  });
});

describe("the map's scale bar", () => {
  test("the shortest round distance at least 30 units long", () => {
    assert.equal(Core.scaleKm(40), 1);
    assert.equal(Core.scaleKm(30), 1);
    assert.equal(Core.scaleKm(29.9), 2);
    assert.equal(Core.scaleKm(13.7), 5, "中央線 (5 km: 68 px)");
    assert.equal(Core.scaleKm(5.47), 10, "東海道線 (10 km: 55 px)");
    assert.equal(Core.scaleKm(0.01), 500);
  });
});
