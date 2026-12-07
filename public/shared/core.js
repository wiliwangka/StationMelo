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
  // `from: <index>` starts a branch off that station, and the stations after it continue the branch.
  function route(S, LINE) {
    const N = S.length;
    const LOOP = !!LINE.loop;
    const TO = !LOOP && Number.isInteger(LINE.loopTo) ? LINE.loopTo : null;
    const nextOf = (i) => i === N - 1 && TO != null ? TO : (i + 1) % N;
    const isBr = (i) => i > 0 && i < N && Number.isInteger(S[i].from);
    const BR = !LOOP && TO == null && S.some((s, i) => isBr(i));
    // the station the track reaches i from
    const trk = (i) => BR && isBr(i) ? S[i].from : i - 1;
    // a station index moved past an end: loops wrap round, lines stop at their ends
    const fix = (i) => LOOP ? (i + N) % N : Math.min(N - 1, Math.max(0, i));

    // Branched lines: the track is a tree from station 0. ◀ goes toward station 0 (trk), ▶ away from it. kids(i) are
    // the stations the track leads to away from station 0, nbrs(i) every station it links i to.
    const kids = (i) => {
      const k = [];
      if (i + 1 < N && !isBr(i + 1)) k.push(i + 1);
      for (let j = 1; j < N; j++) if (isBr(j) && S[j].from === i) k.push(j);
      return k;
    };
    const nbrs = (i) => (i > 0 ? [trk(i)] : []).concat(kids(i));
    // The ways an arrow leads from i: ▶ every way away from station 0; ◀ toward station 0, except that a ride coming
    // in along one way on (`came`, from 成田空港 or from 押上 into 青砥) can carry on into any of the other ways.
    function waysOn(i, d, came) {
      if (d > 0) return kids(i);
      if (came != null && kids(i).includes(came)) return nbrs(i).filter((k) => k !== came);
      return i > 0 ? [trk(i)] : [];
    }
    const stepTo = (i, d, came) => { const w = waysOn(i, d, came); return w.length === 1 ? w[0] : i; };
    // The far end of the line beyond `to`, riding from `from` (straight on at any later junction).
    function endOf(from, to) {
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
    return { N, LOOP, TO, BR, nextOf, isBr, trk, fix, kids, nbrs, waysOn, stepTo, endOf, NUMKEY, key, nextBy, jumpTo };
  }

  // ── auto mode ─────────────────────────────
  // It stops by itself at the end of the line: a terminus in the riding direction on a line, back at the starting
  // station after one lap on a loop, and on branched lines once every station is visited (or, when every station
  // was already visited as it started, at a terminus). rideStart picks the way; call it before marking `cur` visited.
  function rideStart(R, cur, dir, came, visited) {
    const ride = { dir, sg: 1, full: visited.size === R.N, from: cur, moves: 0, jumped: false };
    // starting at a terminus that faces off the end of the line: ride the other way
    if (!R.LOOP && !R.BR && (cur + dir < 0 || cur + dir > R.N - 1)) ride.dir = -dir;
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
    if (R.LOOP || R.TO != null) return [];
    return S.map((s, i) => ({ i, keys: (s.thru || []).filter((k) => LINES[k]) }))
      .filter((t) => t.keys.length).map((t) => ({ ...t, nb: t.i === 0 ? 1 : R.trk(t.i) }));
  }
  // Station number as [prefix, digits]: `pre` replaces the line code (`pre: ""` keeps a bare number), and `n: null`
  // marks a station without a number, which shows "—" on the sign and nothing in the list.
  const numOf = (s, LINE) => s.n == null ? ["", ""] : [s.pre ?? LINE.code ?? "", String(s.n).padStart(2, "0")];

  // ── audio ─────────────────────────────────
  // All the audio is in one folder, public/audio/: the melodies, shared by every line, in audio/melodies/<mel>.mp3,
  // and each line's announcements in audio/announcements/<line>/. A station with both `mel` (current) and `old`
  // (former) plays by default whichever is more unique on its line (used by fewer stations); `swap` (the ⇄ button)
  // plays the other one. `back` is the melody for riding ◀ (lines with one tune per direction).
  function melodies(S) {
    const uses = {};
    for (const s of S) for (const m of [s.mel, s.old]) if (m) uses[m] = (uses[m] || 0) + 1;
    const defOld = (s) => !!s.old && (!s.mel || uses[s.old] < uses[s.mel]);
    const isOld = (s, swap) => !!s.old && defOld(s) !== !!swap;
    const melOf = (s, dir, swap) => (dir < 0 && s.back ? s.back : isOld(s, swap) ? s.old : s.mel) || null;
    return { uses, defOld, isOld, melOf };
  }
  // ── one shared melody, a few special ones ──
  // Lines where most stations play the same melody (中央・総武線, 京葉線, 都営新宿線 …): the map then mutes those
  // stations and rings the few with their own melody. It applies when at least SHARE_MIN of the stations with a
  // melody (and at least 5 of them) share one, and some station plays another. Lines whose melodies are not on the
  // site yet can say it by hand: LINE.melShare = { name: "<the shared melody>", special: { <station ja>: "<its
  // melody>" } }; LINE.melShare = false turns it off. Returns null, or { name, count (stations on the shared
  // melody), special: Map(station index → melody name), common: Set(station index) }.
  const SHARE_MIN = 0.6;
  function melShare(S, LINE, names) {
    names = names || {};
    const o = LINE && LINE.melShare;
    if (o === false) return null;
    if (o && typeof o === "object") {
      const special = new Map(), common = new Set();
      S.forEach((s, i) => { if (o.special && o.special[s.ja] != null) special.set(i, o.special[s.ja]); else common.add(i); });
      return special.size ? { name: o.name, count: common.size, special, common } : null;
    }
    const uses = {};
    let n = 0;
    for (const s of S) if (s.mel) { uses[s.mel] = (uses[s.mel] || 0) + 1; n++; }
    const top = Object.keys(uses).sort((a, b) => uses[b] - uses[a])[0];
    if (!top || n < 5 || uses[top] < n * SHARE_MIN || uses[top] === n) return null;
    const special = new Map(), common = new Set();
    S.forEach((s, i) => { if (s.mel === top) common.add(i); else if (s.mel) special.set(i, names[s.mel] || s.mel); });
    return { name: names[top] || top, count: uses[top], special, common };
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

  const TrainCore = { route, rideStart, rideNext, chips, thru, numOf, melodies, melShare, melFile, annFile, pageOf, hereHash, parseHere, scaleKm };
  if (typeof window !== "undefined") window.TrainCore = TrainCore;
  if (typeof module === "object" && module && module.exports) module.exports = TrainCore;
})();
