// The home page's route finder (乗換案内): the quickest way between two stations on the lines this site has, and
// the way with the fewest transfers when that is a different route. Pure logic on window.NETWORK (shared/network.js,
// built by tools/build-network.js); index.html draws the result. Also loaded by tests/route.test.js (module.exports).
//
// Times are rough estimates: each hop takes its straight-line distance at a speed that grows with the distance
// between stops (a subway crawls, a rapid line with stops far apart runs faster, the Shinkansen fastest), plus a stop.
// A transfer costs TRANSFER minutes (WALK when the stations have different names), SK_GATE more to or from the
// Shinkansen (its own gates and longer waits).
(function () {
  "use strict";
  const STOP = 0.5, TRANSFER = 8, WALK = 11, SK_GATE = 7;
  const speed = (d, sk) => (sk ? 200 : Math.min(80, 28 + 8 * d));  // km/h for a hop of d km
  const km = (a, b) => Math.hypot((a[2] - b[2]) * 111, (a[3] - b[3]) * 111 * Math.cos(a[2] * Math.PI / 180));

  function graph(NET) {
    if (NET._g) return NET._g;
    const base = [], at = [];  // base[line] = id of its first station; at[id] = [line, station]
    let n = 0;
    NET.lines.forEach((l, li) => { base[li] = n; l.s.forEach((s, i) => at.push([li, i])); n += l.s.length; });
    const adj = Array.from({ length: n }, () => []);
    // edge: { to, t: minutes, x: 1 for a transfer }
    NET.lines.forEach((l, li) => {
      for (const e of l.e) {
        const [i, j] = Array.isArray(e) ? e : [e, e + 1];
        const d = km(l.s[i], l.s[j]);
        const t = Math.max(1, d / speed(d, l.sk) * 60 + STOP);
        adj[base[li] + i].push({ to: base[li] + j, t, x: 0 });
        adj[base[li] + j].push({ to: base[li] + i, t, x: 0 });
      }
    });
    const ids = (p) => { const m = NET.places[p][2], r = []; for (let k = 0; k < m.length; k += 2) r.push(base[m[k]] + m[k + 1]); return r; };
    const place = new Array(n);
    NET.places.forEach((p, pi) => ids(pi).forEach((id) => { place[id] = pi; }));
    const sk = (id) => NET.lines[at[id][0]].sk;
    const link = (A, B, t) => {
      for (const a of A) for (const b of B) if (a !== b && at[a][0] !== at[b][0]) adj[a].push({ to: b, t: t + (sk(a) || sk(b) ? SK_GATE : 0), x: 1 });
    };
    NET.places.forEach((p, pi) => { const I = ids(pi); link(I, I, TRANSFER); });
    for (const [p, q] of NET.walks) { const P = ids(p), Q = ids(q); link(P, Q, WALK); link(Q, P, WALK); }
    return (NET._g = { n, at, adj, ids, place });
  }

  // Dijkstra from every station of place `from` to the first station of place `to`. `few`: fewest transfers first,
  // then time. Returns the list of station ids, or null.
  function search(G, from, to, few) {
    const cost = new Float64Array(G.n).fill(Infinity), prev = new Int32Array(G.n).fill(-1);
    const goal = new Set(G.ids(to));
    const heap = [];
    const push = (id, c) => {
      heap.push([c, id]);
      for (let i = heap.length - 1; i > 0;) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; }
    };
    const pop = () => {
      const top = heap[0], last = heap.pop();
      if (heap.length) {
        heap[0] = last;
        for (let i = 0; ;) {
          const l = 2 * i + 1, r = l + 1;
          let m = i;
          if (l < heap.length && heap[l][0] < heap[m][0]) m = l;
          if (r < heap.length && heap[r][0] < heap[m][0]) m = r;
          if (m === i) break;
          [heap[m], heap[i]] = [heap[i], heap[m]]; i = m;
        }
      }
      return top;
    };
    for (const id of G.ids(from)) { cost[id] = 0; push(id, 0); }
    while (heap.length) {
      const [c, id] = pop();
      if (c > cost[id]) continue;
      if (goal.has(id)) {
        const path = [];
        for (let k = id; k >= 0; k = prev[k]) path.unshift(k);
        return path;
      }
      for (const e of G.adj[id]) {
        const nc = c + e.t + (few && e.x ? 10000 : 0);
        if (nc < cost[e.to]) { cost[e.to] = nc; prev[e.to] = id; push(e.to, nc); }
      }
    }
    return null;
  }

  // Which way a train runs: the station at the end of the line beyond the leg (riding on along the track), or -1 on
  // a loop. At a junction with no way to tell, the junction itself.
  function towards(NET, li, stops) {
    const l = NET.lines[li];
    if (l.loop) return -1;
    const nb = (i) => {
      const r = [];
      for (const e of l.e) { const [a, b] = Array.isArray(e) ? e : [e, e + 1]; if (a === i) r.push(b); else if (b === i) r.push(a); }
      return r;
    };
    let p = stops[stops.length - 2], x = stops[stops.length - 1];
    for (let guard = 0; guard < l.s.length; guard++) {
      const on = nb(x).filter((k) => k !== p);
      if (on.length !== 1) return x;
      p = x; x = on[0];
    }
    return -1;
  }

  // A path of station ids as legs: { line, stops: [station indexes on that line], towards, min } and the transfers
  // between them ({ walk: true } when the stations have different names).
  function legs(NET, G, path) {
    const out = [];
    let min = 0;
    for (let k = 0; k < path.length; k++) {
      const [li, i] = G.at[path[k]];
      const last = out[out.length - 1];
      if (last && last.line === li) {
        last.stops.push(i);
        last.min += G.adj[path[k - 1]].find((e) => e.to === path[k]).t;
      } else {
        if (last) {
          const t = G.adj[path[k - 1]].find((e) => e.to === path[k]).t;
          last.walk = G.place[path[k - 1]] !== G.place[path[k]];
          last.change = t; min += t;
        }
        out.push({ line: li, stops: [i], min: 0 });
      }
    }
    // A leg of one station at either end is a walk from the station you start at (有楽町 → 日比谷) or to the one
    // you asked for: it is no ride, so it becomes walkFrom / walkTo, the station walked from or to.
    const r = { walkFrom: null, walkTo: null };
    if (out.length > 1 && out[0].stops.length === 1) { const g = out.shift(); r.walkFrom = [g.line, g.stops[0]]; }
    if (out.length > 1 && out[out.length - 1].stops.length === 1) {
      const g = out.pop(), last = out[out.length - 1];
      r.walkTo = [g.line, g.stops[0]]; delete last.walk; delete last.change;
    }
    for (const g of out) { g.towards = g.stops.length > 1 ? towards(NET, g.line, g.stops) : -1; min += g.min; }
    return Object.assign(r, { legs: out, min: Math.round(min), transfers: Math.max(0, out.length - 1), stops: out.reduce((s, g) => s + g.stops.length - 1, 0) });
  }

  // The routes from place `from` to place `to`, best first. The quickest, unless the one with the fewest transfers
  // takes at most EASY minutes longer: then that one leads, and the quickest follows (fast: true). The second is
  // there only when it has a different number of transfers. [] when no line on the site joins them.
  const EASY = 5;
  function plan(NET, from, to) {
    if (from == null || to == null || from === to) return [];
    const G = graph(NET);
    const fp = search(G, from, to, false);
    if (!fp) return [];
    const fast = legs(NET, G, trim(G, fp));
    const few = legs(NET, G, trim(G, search(G, from, to, true)));
    if (few.transfers >= fast.transfers) return [fast];
    if (few.min <= fast.min + EASY) return fast.min < few.min ? [few, Object.assign(fast, { fast: true })] : [few];
    return [fast, Object.assign(few, { fewer: true })];
  }
  // A path may start or end with a transfer inside the station you start or finish at: those don't count.
  function trim(G, path) {
    let a = 0, b = path.length - 1;
    while (a < b && G.place[path[a + 1]] === G.place[path[0]]) a++;
    while (b > a && G.place[path[b - 1]] === G.place[path[path.length - 1]]) b--;
    return path.slice(a, b + 1);
  }

  // Search: places whose name starts with or contains what was typed (Japanese, or English without macrons and
  // hyphens), best first: exact, then starts with, then contains; busy stations (more lines) first among equals.
  const fold = (s) => String(s || "").normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase()
    .replace(/[ヶヵ]/g, "ケ").replace(/[^a-z0-9぀-ヿ㐀-鿿]+/g, "");
  function find(NET, q, max) {
    const f = fold(q);
    if (!f) return [];
    const hits = [];
    NET.places.forEach((p, pi) => {
      const a = fold(p[0]), b = fold(p[1]);
      const rank = a === f || b === f ? 0 : a.startsWith(f) || b.startsWith(f) ? 1 : a.includes(f) || b.includes(f) ? 2 : -1;
      if (rank >= 0) hits.push([rank, -p[2].length, a.length, pi]);
    });
    hits.sort((x, y) => x[0] - y[0] || x[1] - y[1] || x[2] - y[2] || x[3] - y[3]);
    return hits.slice(0, max || 8).map((h) => h[3]);
  }

  const TrainRoute = { EASY, plan, find, fold, graph, towards, TRANSFER, WALK, SK_GATE };
  if (typeof window !== "undefined") window.TrainRoute = TrainRoute;
  if (typeof module === "object" && module && module.exports) module.exports = TrainRoute;
})();
