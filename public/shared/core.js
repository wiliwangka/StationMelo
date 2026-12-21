// The line page's logic that never touches the page: how the track runs (branches, loops, the "6"), what ◀ / ▶ and
// auto mode ride to next, which transfer chips a station shows, station numbers, audio file names and the map's
// scale bar. app.js draws and plays; this decides. Loaded before app.js on every line page (window.TrainCore), and
// by the unit tests in tests/ (module.exports), so each rule here can be checked on its own.
(function () {
  "use strict";

  // ── the track ─────────────────────────────
  // Stations in riding order. LINE.loop joins the last station back to the first (山手線). LINE.loopTo (opt-in) is
  // the index of a station the last one also connects back to, for "6"-shaped lines such as 大江戸線 (…→ 都庁前 →
  // loop → 新宿 → 都庁前); the ride still stops at both ends. Branches (opt-in, used by 丸ノ内線): a station with
  // `from: <index>` starts a branch off that station, and the stations after it continue the branch. A loop can have
  // branches too (LB, 名城線 with the 名港線 and 上飯田線): the loop is stations 0..M-1, the branches come after it.
  function route(S, LINE) {
    const N = S.length;
    const LOOP = !!LINE.loop;
    const TO = !LOOP && Number.isInteger(LINE.loopTo) ? LINE.loopTo : null;
    const nextOf = (i) => i === N - 1 && TO != null ? TO : (i + 1) % N;
    const isBr = (i) => i > 0 && i < N && Number.isInteger(S[i].from);
    const BR = TO == null && S.some((s, i) => isBr(i));
    const LB = LOOP && BR;
    // LB: the loop's stations are 0..M-1 (M is the first branch station); otherwise every station is on the main run
    const M = LB ? S.findIndex((s, i) => isBr(i)) : N;
    // the station the track reaches i from (on a loop with branches, station 0 is reached from the loop's last)
    const trk = (i) => BR && isBr(i) ? S[i].from : LB && i === 0 ? M - 1 : i - 1;
    // a station index moved past an end: loops wrap round, lines stop at their ends
    const fix = (i) => LOOP ? (i + N) % N : Math.min(N - 1, Math.max(0, i));

    // Branched lines: the track is a tree from station 0. ◀ goes toward station 0 (trk), ▶ away from it. kids(i) are
    // the stations the track leads to away from station 0, nbrs(i) every station it links i to.
    const kids = (i) => {
      const k = [];
      if (LB && i < M) k.push((i + 1) % M);
      else if (i + 1 < N && !isBr(i + 1)) k.push(i + 1);
      for (let j = 1; j < N; j++) if (isBr(j) && S[j].from === i) k.push(j);
      return k;
    };
    const nbrs = (i) => (i > 0 || LB ? [trk(i)] : []).concat(kids(i));
    // The ways an arrow leads from i: ▶ every way away from station 0; ◀ toward station 0, except that a ride coming
    // in along one way on (`came`, from 成田空港 or from 押上 into 青砥) can carry on into any of the other ways.
    function waysOn(i, d, came) {
      if (d > 0) return kids(i);
      if (came != null && kids(i).includes(came)) return nbrs(i).filter((k) => k !== came);
      return i > 0 || LB ? [trk(i)] : [];
    }
    const stepTo = (i, d, came) => { const w = waysOn(i, d, came); return w.length === 1 ? w[0] : i; };
    // The far end of the line beyond `to`, riding from `from` (straight on at any later junction).
    // On a loop with branches, a way that goes on round the loop has no far end: -1.
    function endOf(from, to) {
      if (LB && to < M) return -1;
      let p = from, x = to;
      for (let guard = 0; guard < N; guard++) {
        const on = nbrs(x).filter((k) => k !== p);
        if (!on.length) return x;
        const st = on.find((k) => k === trk(x)) ?? on.find((k) => !isBr(k)) ?? on[0];
        p = x; x = st;
      }
      return x;
    }
    // Auto mode rides branched lines by station number: `n` when every station has one and the numbers run one way
    // along each leg (京成's 押上線 counts down from KS49 at 青砥 to KS45 押上), else the order in the list.
    const LEGS = [];
    if (BR) { let st = 0; for (let i = 0; i < N; i++) if (i === N - 1 || isBr(i + 1)) { LEGS.push([st, i]); st = i + 1; } }
    const NUMKEY = BR && S.every((s) => Number.isFinite(s.n)) && LEGS.every(([a, b]) => {
      if (b - a < 1) return true;
      const sg = Math.sign(S[a + 1].n - S[a].n);
      for (let k = a; k < b; k++) if (!sg || Math.sign(S[k + 1].n - S[k].n) !== sg) return false;
      return true;
    });
    const key = (i) => (NUMKEY ? S[i].n : i);
    // the next station riding with the numbers going up (sg 1) or down (sg -1): the nearest number that way
    function nextBy(i, sg) {
      let best = -1;
      for (const k of nbrs(i)) {
        const dk = (key(k) - key(i)) * sg;
        if (dk > 0 && (best < 0 || dk < (key(best) - key(i)) * sg || (dk === (key(best) - key(i)) * sg && k < best))) best = k;
      }
      return best;
    }
    // the unvisited station to jump to (the highest number riding down, the lowest riding up), or -1
    function jumpTo(sg, visited) {
      let best = -1;
      for (let k = 0; k < N; k++) if (!visited.has(k) && (best < 0 || (key(k) - key(best)) * sg < 0)) best = k;
      return best;
    }
    // ── ◀ / ▶ by hand, on every kind of line ──
    // links(i): every station the track joins i to. ways(i, d, came): where the arrow d (◀ -1, ▶ 1) leads from i, one
    // station (it goes there), two or more (a junction: the page asks which), or none (the end of the line).
    // A "6" (大江戸線): ▶ goes on from the last station round to loopTo (新宿 → 都庁前), and ◀ at loopTo can go
    // either down the tail (都庁前 → 西新宿五丁目 → 光が丘) or back round the loop (都庁前 → 新宿), so it asks.
    function links(i) {
      if (BR) return nbrs(i);
      if (LOOP) return N < 2 ? [] : N === 2 ? [1 - i] : [(i + N - 1) % N, (i + 1) % N];
      const l = [];
      if (i > 0) l.push(i - 1);
      if (i < N - 1) l.push(i + 1);
      if (TO != null && i === N - 1 && TO < N - 2) l.push(TO);
      if (TO != null && i === TO && TO < N - 2) l.push(N - 1);
      return l;
    }
    function ways(i, d, came) {
      if (BR) return waysOn(i, d, came);
      if (LOOP) return N < 2 ? [] : [fix(i + d)];
      if (TO != null && TO < N - 2) {
        if (d > 0 && i === N - 1) return [TO];
        if (d < 0 && i === TO) return TO > 0 ? [TO - 1, N - 1] : [N - 1];
      }
      const j = i + d;
      return j >= 0 && j < N ? [j] : [];
    }
    // How far the arrow d goes from i, for its label: the station at the end of the line that way (on a "6", ▶ always
    // ends at loopTo, where its trains end), or -1 when it has no single end (round a loop, or a junction next).
    function farEnd(i, d, came) {
      const w = ways(i, d, came);
      if (w.length !== 1) return -1;
      if (BR) return endOf(i, w[0]);
      if (LOOP) return -1;
      if (TO != null && TO < N - 2) return d > 0 ? TO : 0;
      return d > 0 ? N - 1 : 0;
    }
    // At the end of a line with branches, ▶ offers a branch still to ride (William, 2026-12-14): the first station of
    // the first branch (in list order) that has a station not yet visited and that `i` is not on, or -1.
    function branchLeft(i, visited) {
      if (!BR) return -1;
      for (const [a, b] of LEGS) {
        if (!isBr(a) || (i >= a && i <= b)) continue;
        for (let k = a; k <= b; k++) if (!visited.has(k)) return a;
      }
      return -1;
    }
    return { N, M, LOOP, LB, TO, BR, nextOf, branchLeft, isBr, trk, fix, kids, nbrs, waysOn, stepTo, endOf, NUMKEY, key, nextBy, jumpTo, links, ways, farEnd };
  }

  // ── auto mode ─────────────────────────────
  // It stops by itself at the end of the line: a terminus in the riding direction on a line, back at the starting
  // station after one lap on a loop, and on branched lines once every station is visited (or, when every station
  // was already visited as it started, at a terminus). rideStart picks the way; call it before marking `cur` visited.
  function rideStart(R, cur, dir, came, visited) {
    const ride = { dir, sg: 1, full: visited.size === R.N, from: cur, moves: 0, jumped: false };
    // starting at a terminus that faces off the end of the line: ride the other way. On a "6" the last station is not
    // a terminus riding ▶: the track goes on round to loopTo (新宿 → 都庁前), where the ride ends.
    const toLoop = R.TO != null && cur === R.N - 1 && dir > 0;
    if (!R.LOOP && !R.BR && !toLoop && (cur + dir < 0 || cur + dir > R.N - 1)) ride.dir = -dir;
    // branched lines ride by station number: the way the last move went (or the way ◀ / ▶ points), turning round
    // at a terminus
    if (R.BR) {
      const from = came != null && R.nbrs(cur).includes(came) ? came : null;
      const ahead = from == null ? R.stepTo(cur, dir, came) : cur;
      ride.sg = from != null ? Math.sign(R.key(cur) - R.key(from)) || 1
        : ahead !== cur ? Math.sign(R.key(ahead) - R.key(cur)) || 1 : dir;
      if (R.nextBy(cur, ride.sg) < 0) ride.sg = -ride.sg;
    }
    return ride;
  }
  // The station the ride goes to after `cur` and the arrow direction it moves in ({ to, dir }), or null when it is over.
  // Branched lines: past a terminus the ride jumps to the next unvisited station, and from then on it only goes to
  // stations it hasn't visited yet (riding on through visited ones, it went back along the whole main line to reach
  // a branch), jumping again where the next station is a visited one.
  function rideNext(R, ride, cur, visited) {
    if (R.BR) {
      if (!ride.full && visited.size === R.N) return null; // every station visited: the ride is done
      let to = R.nextBy(cur, ride.sg);
      if (to < 0 || (ride.jumped && !ride.full && visited.has(to))) {
        to = R.jumpTo(ride.sg, visited);
        if (to < 0) return null;
        ride.jumped = true;
      }
      return { to, dir: to === R.trk(cur) ? -1 : 1 };
    }
    // A "6" (大江戸線) rides like its trains: ▶ 光が丘 → 都庁前 → once round the loop → 新宿 → back to 都庁前, where it
    // ends; ◀ starting at 都庁前 goes round the other way first (都庁前 → 新宿 → … → 新宿西口 → 都庁前 → 光が丘).
    if (R.TO != null) {
      if (ride.closed) return null;
      if (ride.dir > 0 && cur === R.N - 1) { ride.closed = true; ride.moves++; return { to: R.TO, dir: 1 }; }
      if (ride.dir < 0 && ride.moves === 0 && cur === R.TO) { ride.moves++; return { to: R.N - 1, dir: -1 }; }
    }
    if (R.LOOP ? ride.moves > 0 && cur === ride.from : cur + ride.dir < 0 || cur + ride.dir > R.N - 1) return null;
    ride.moves++;
    return { to: R.fix(cur + ride.dir), dir: ride.dir };
  }

  // ── what a station shows ──────────────────
  // Transfer chips, in the order the station lists them, lines with their own page here (the coloured, clickable
  // chips) first. Shinkansen: named just 新幹線 (the line goes underneath); only the Shinkansen with a page here get
  // a chip, one each, linking to their page; the others are left off. Unknown keys are left off too, and so are the
  // lines whose page is `here`, the page showing the station (常磐線各駅停車 on the 常磐線 page, which has its stops):
  // their chip would only open this same page again.
  function chips(s, LINES, here) {
    const out = [];
    for (const k of s.tr || []) {
      const l = LINES[k];
      if (!l || (here && l.page === here)) continue;
      if (l.kind !== "sk") { out.push({ ...l, k }); continue; }
      if (l.page) out.push({ ...l, k, ja: "新幹線", en: l.en.replace(/ Shinkansen$/, ""), tip: l.ja });
    }
    return [...out.filter((l) => l.page), ...out.filter((l) => !l.page)];
  }
  // `thru: [keys]` (opt-in, on an end station): lines in LINES that the trains run on onto past this end (直通).
  // One entry per end with such lines: { i, keys, nb }, nb being the station the line reaches the end from.
  function thru(S, R, LINES) {
    if ((R.LOOP && !R.LB) || R.TO != null) return [];
    return S.map((s, i) => ({ i, keys: (R.LB && i < R.M) ? [] : (s.thru || []).filter((k) => LINES[k]) }))
      .filter((t) => t.keys.length).map((t) => ({ ...t, nb: t.i === 0 ? 1 : R.trk(t.i) }));
  }
  // Station number as [prefix, digits]: `pre` replaces the line code (`pre: ""` keeps a bare number), and `n: null`
  // marks a station without a number, which shows "—" on the sign and nothing in the list.
  const numOf = (s, LINE) => s.n == null ? ["", ""] : [s.pre ?? LINE.code ?? "", String(s.n).padStart(2, "0")];

  // ── audio ─────────────────────────────────
  // All the audio is in one folder, public/audio/: the melodies, shared by every line, in audio/melodies/<mel>.mp3,
  // and each line's announcements in audio/announcements/<line>/.
  //
  // What a station plays is looked up from the most specific place that says, so one data shape covers every way
  // operators hand out melodies (William's eight systems, 2026-12-20):
  //   platform (s.plats[k]) → station (s) → line (LINE) → operator (OPERATORS[LINE.op], in shared/lines.js)
  // Each of those can hold `mel` (current, riding ▶), `back` (current, riding ◀; left out = same as `mel`), `old` and
  // `oldBack` (the generation before, ▶ / ◀) and `sound` (what kind of sound it is, SOUNDS below). The current pair
  // and the former pair are looked up separately: a station with its own `mel` keeps the line's `old`, and so on.
  //   A  station × direction   every station has mel + back
  //   B  station only          every station has mel
  //   C  direction only        LINE.mel + LINE.back, nothing on the stations
  //   D  line only             LINE.mel
  //   E  network-wide          LINE.op, the pair in OPERATORS
  //   F  standard + local      LINE.mel/back (or LINE.op) plus some stations with their own mel/back
  //   G  platform-specific     s.plats: [{ no: "1", dir: 1, mel, old, … }] (dir: 1 = ▶, -1 = ◀, left out = both)
  //   H  selected stations     a few stations with mel, the rest `mel: false` or a line-wide bell (LINE.mel, sound)
  // `mel: false` says the station has no melody (a bell, a buzzer or nothing: William, 2026-12-21, plain bells and
  // buzzers are not played), and stops the lookup there; `back: false` does the same riding ◀ only; `mel`
  // left out or null says there is no recording here (yet), and the line's or operator's applies if there is one.
  // A station always plays its current melody; `swap` (the ⇄ 別メロ button) plays the former one instead. A station
  // with only a former one (no current recording) plays that.
  const SOUNDS = {
    dep: "発車メロディ", bell: "発車ベル", buzzer: "発車ブザー", app: "接近メロディ", arr: "到着メロディ",
    chime: "車内チャイム", door: "ドアチャイム", ann: "駅自動放送"
  };
  const has = (v) => typeof v === "string" || v === false;
  // The platforms of station s used riding `dir`, and the one chosen (`plat`, its `no`; else the first).
  const platsOf = (s, dir) => (s && s.plats || []).filter((p) => !p.dir || p.dir === (dir < 0 ? -1 : 1));
  const platOf = (s, dir, plat) => { const ps = platsOf(s, dir); return ps.find((p) => String(p.no) === String(plat)) || ps[0] || null; };
  function melodies(S, LINE = {}, OPS = {}) {
    const op = (LINE && LINE.op && OPS && OPS[LINE.op]) || null;
    const chain = (s, dir, plat) => [platOf(s, dir, plat), s, LINE, op].filter(Boolean);
    // The level that holds the current (`cur`) or former (`old`) pair, and the file it gives riding `dir`.
    const KEYS = { cur: ["mel", "back"], old: ["old", "oldBack"] };
    const find = (s, dir, plat, which) => {
      const [f, b] = KEYS[which];
      for (const L of chain(s, dir, plat)) {
        if (has(L[f]) || has(L[b])) {
          // `back: false`: no melody riding ◀ even though ▶ has one (a bell was all there was).
          if (dir < 0 && L[b] === false) return { L, m: null, none: true };
          return { L, m: (dir < 0 && L[b]) || L[f] || null, none: L[f] === false && !(dir < 0 && L[b]) };
        }
      }
      return null;
    };
    const curOf = (s, dir = 1, plat) => { const r = find(s, dir, plat, "cur"); return r ? r.m : null; };
    const oldOf = (s, dir = 1, plat) => { const r = find(s, dir, plat, "old"); return r ? r.m : null; };
    const defOld = (s, dir = 1, plat) => !!oldOf(s, dir, plat) && !curOf(s, dir, plat);
    const isOld = (s, swap, dir = 1, plat) => !!oldOf(s, dir, plat) && defOld(s, dir, plat) !== !!swap;
    const pick = (s, dir = 1, swap, plat) => find(s, dir, plat, isOld(s, swap, dir, plat) ? "old" : "cur");
    const melOf = (s, dir = 1, swap, plat) => { const r = pick(s, dir, swap, plat); return r ? r.m : null; };
    // Does the station have a former melody either way (the ⇄ button is there for it)?
    const hasOld = (s) => [1, -1].some((d) => [null, ...platsOf(s, d).map((p) => p.no)].some((p) => !!oldOf(s, d, p)));
    // "ok" (a file plays), "none" (the station has no melody: `mel: false`) or "missing" (not recorded yet).
    const stateOf = (s, dir = 1, swap, plat) => { const r = pick(s, dir, swap, plat); return r && r.m ? "ok" : r && r.none ? "none" : "missing"; };
    // What kind of sound it is: the `sound` of the level that gave the file, else the station's, the line's, "dep".
    // (LINE.sound is the whole line's: ゆいレール's station songs are all arrival chimes, LINE.sound "arr".)
    const soundOf = (s, dir = 1, swap, plat) => { const r = pick(s, dir, swap, plat); return (r && r.L.sound) || s.sound || LINE.sound || "dep"; };
    const uses = {};
    for (const s of S) for (const m of new Set([curOf(s), oldOf(s)])) if (m) uses[m] = (uses[m] || 0) + 1;
    return { uses, defOld, isOld, melOf, curOf, oldOf, hasOld, stateOf, soundOf, platsOf, platOf };
  }
  // Which of the eight systems a line's data follows (LINE.system, when set, wins). `shared`: melody ids other lines
  // play too, to tell a network-wide pair (E) from a line's own (C / D) when the line doesn't name its operator.
  function systemOf(S, LINE = {}, OPS = {}, shared) {
    if (LINE.system) return LINE.system;
    if (S.some((s) => s.plats && s.plats.length)) return "G";
    const M = melodies(S, LINE, OPS);
    const pair = (s) => [M.curOf(s, 1), M.curOf(s, -1)];
    const own = (s) => has(s.mel) || typeof s.back === "string";
    const op = !!(LINE.op && OPS[LINE.op]);
    const lineWide = op || has(LINE.mel) || typeof LINE.back === "string";
    const net = (p) => op || (shared && p.every((m) => m && shared.has(m)));
    if (lineWide) {
      if (S.some(own)) return S.some((s) => s.mel === false) && !LINE.back ? "H" : "F";
      const p = pair(S[0] || {});
      return net(p) ? "E" : p[0] === p[1] ? "D" : "C";
    }
    const rec = S.filter((s) => pair(s).some(Boolean));
    if (!rec.length) return null;
    const count = {};
    for (const s of rec) { const k = pair(s).join("|"); count[k] = (count[k] || 0) + 1; }
    const kinds = Object.entries(count).sort((a, b) => b[1] - a[1]);
    if (kinds.length === 1 && rec.length === S.length) {
      const p = kinds[0][0].split("|");
      return net(p) ? "E" : p[0] === p[1] ? "D" : "C";
    }
    if (S.some((s) => s.mel === false) || rec.length * 2 < S.length) return "H";
    if (kinds.length > 1 && kinds[0][1] >= 2 && kinds[0][1] * 2 >= rec.length) return "F";
    return rec.some((s) => { const [a, b] = pair(s); return a !== b; }) ? "A" : "B";
  }
  const melFile = (m) => m ? `../audio/melodies/${m}.mp3` : "";
  // The announcement: audio/announcements/<line>/NN - <en>.mp3, <line> the page's folder (`page`, the way LINES names
  // pages: "../chuo-line/"), NN the station number (or LINE.annNo(s), for lines that number them another way); ""
  // for a station without one (`ann: false`).
  const annFile = (s, LINE, page) => s.ann === false ? "" :
    `../audio/announcements/${String(page).replace(/^\.\.\/|\/$/g, "")}/${String(LINE.annNo ? LINE.annNo(s) : s.n).padStart(2, "0")} - ${s.en}.mp3`;

  // ── links between pages ───────────────────
  // A page as LINES names it ("../chuo-line/"), from its path ("/chuo-line/" or "/chuo-line/index.html").
  const pageOf = (path) => `../${String(path).replace(/[^/]*$/, "").split("/").filter(Boolean).pop() || ""}/`;
  // A transfer link opens the other line's page at the same station: #at=<name>&lat=…&lon=…
  const hereHash = (s) => new URLSearchParams({ at: s.ja, lat: s.lat, lon: s.lon }).toString();
  const parseHere = (hash) => {
    const h = new URLSearchParams(String(hash || "").replace(/^#/, ""));
    return h.has("at") ? { at: h.get("at"), lat: parseFloat(h.get("lat")), lon: parseFloat(h.get("lon")) } : null;
  };

  // ── the map's scale bar ───────────────────
  // The shortest round distance whose bar is at least `min` map units long (km = map units per km), so the bar
  // stays readable on long lines where 1 km is a few pixels.
  const SCALE_KM = [1, 2, 5, 10, 20, 50, 100, 200, 500];
  const scaleKm = (km, min = 30) => SCALE_KM.find((d) => d * km >= min) || SCALE_KM[SCALE_KM.length - 1];

  const TrainCore = { route, rideStart, rideNext, chips, thru, numOf, melodies, systemOf, SOUNDS, melFile, annFile, pageOf, hereHash, parseHere, scaleKm };
  if (typeof window !== "undefined") window.TrainCore = TrainCore;
  if (typeof module === "object" && module && module.exports) module.exports = TrainCore;
})();
