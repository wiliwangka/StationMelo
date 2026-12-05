(() => {
  "use strict";
  // Asset version from this script's own "?v=NN". Audio URLs carry it too, so a browser that cached the
  // old "not found" page at an audio address (before the file existed) fetches the real file after a bump.
  const AV = (() => { try { return new URL(document.currentScript.src).searchParams.get("v") || ""; } catch (e) { return ""; } })();
  const withV = (u) => AV ? `${u}?v=${AV}` : u;
  const S = window.STATIONS;
  const N = S.length;
  // Per-line settings live in each line folder's line.js (window.LINE).
  const LINE = Object.assign({ code: "", ja: "", loop: false, key: "line", map: {} }, window.LINE || {});
  const LOOP = !!LINE.loop;
  // LINE.loopTo (opt-in): index of a station the last one also connects back to, for "6"-shaped lines
  // such as 大江戸線 (…→ 都庁前 → loop → 新宿 → 都庁前). The ride still stops at both ends.
  const TO = !LOOP && Number.isInteger(LINE.loopTo) ? LINE.loopTo : null;
  const nextOf = (i) => i === N - 1 && TO != null ? TO : (i + 1) % N;
  // Branches (opt-in, used by 丸ノ内線): a station with `from: <index>` starts a branch off that station, and
  // the stations after it continue the branch. trk(i) is the station the track reaches i from.
  const isBr = (i) => i > 0 && i < N && Number.isInteger(S[i].from);
  const BR = !LOOP && TO == null && S.some((s, i) => isBr(i));
  const trk = (i) => BR && isBr(i) ? S[i].from : i - 1;
  // `thru: [keys]` (opt-in, on an end station): lines in window.LINES that the trains run on onto past this end
  // (直通 / shared track). The map draws a dotted line past the end for each, labelled with that line's name and
  // linked to its page (opening at this station). nb is the station the line reaches the end from.
  const THRU = LOOP || TO != null ? [] : S.map((s, i) => ({ i, keys: (s.thru || []).filter((k) => window.LINES[k]) }))
    .filter((t) => t.keys.length).map((t) => ({ ...t, nb: t.i === 0 ? 1 : trk(t.i) }));
  const textW = (t, f) => [...t].reduce((w, ch) => w + (ch.charCodeAt(0) > 0x2e7f ? 1 : 0.6), 0) * f;
  const THRU_F = 13, THRU_H = THRU_F + 6, THRU_LEN = { v: 46, h: 40 }, THRU_FAN = 0.32; // tag font / height, dotted length (map units), fan (rad)
  const fanOf = (n, k) => (k - (n - 1) / 2) * THRU_FAN;
  const turnBy = ([x, y], a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
  const unit = (a, b) => { const x = a[0] - b[0], y = a[1] - b[1], l = Math.hypot(x, y) || 1; return [x / l, y / l]; };
  // how far past the end the dotted line and its label reach, in map units (so the layout keeps room for them)
  // (tags of one end stack in a column: below / above the tip on a line that ends up / down, else beside it)
  const thruReach = (u, t, orient) => THRU_LEN[orient] + 8 + Math.abs(u[0]) * (Math.max(...t.keys.map((k) => textW(window.LINES[k].ja, THRU_F))) + 12) +
    Math.abs(u[1]) * (THRU_H + 4) * t.keys.length;
  const K_ = (k) => `${LINE.key}.${k}`;
  const $ = (id) => document.getElementById(id);
  const SVG = "http://www.w3.org/2000/svg";
  const el = (name, attrs, parent) => {
    const e = document.createElementNS(SVG, name);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };

  // ── saved state ───────────────────────────
  // Every visit starts fresh: visited stations and settings live in sessionStorage, so they carry over
  // between line pages in the same tab but are gone once the tab is closed. Older versions saved them
  // in localStorage (kept forever), so clear that on load.
  try { localStorage.clear(); } catch { /* private mode */ }
  const store = {
    get(k, d) { try { const v = sessionStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } }
  };
  const visited = new Set(store.get(K_("visited"), []).filter((i) => i >= 0 && i < N));
  let cur = Math.min(N - 1, Math.max(0, store.get(K_("cur"), 0) | 0));
  // Opened from another line's transfer panel (#at=<station>&lat=…&lon=…): start at the same
  // station on this line (matched by name, see findStation in lines.js). Auto play never carries over:
  // it starts only from the auto play button.
  const arrival = (() => {
    const h = new URLSearchParams(location.hash.slice(1));
    if (!h.has("at")) return null;
    try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { /* ignore */ }
    const i = window.findStation ? window.findStation(S, h.get("at"), parseFloat(h.get("lat")), parseFloat(h.get("lon"))) : -1;
    if (i < 0) return null;
    cur = i; visited.add(i);
    return true;
  })();
  let soundOn = store.get(K_("sound"), true);

  // ── transfer walk ─────────────────────────
  // Tapping a transfer chip (or a 直通 tag on the map) plays a short walk to the other line before the page
  // changes, the way a real 乗換 feels: a hanging のりかえ sign, the floor's guide stripe in the new line's
  // colour sliding by, a ピッ at the transfer gate, then the new colour sweeps across. The next page opens
  // with that colour and slides it apart like platform doors. ~1.1 s out, ~0.6 s in; a tap, click or key
  // skips it, and with reduced motion the page just changes. Modified clicks (new tab …) are left alone.
  const XF_KEY = "xfer";
  const xfLight = (hex) => {
    const h = hex.replace("#", ""), [r, g, b] = [0, 2, 4].map((o) => parseInt(h.slice(o, o + 2), 16) / 255);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.55;
  };
  // dark line colours (東上線 navy …) are lifted toward white so outlines and glows show on the dark scene
  const xfLift = (hex) => {
    const h = hex.replace("#", ""), rgb = [0, 2, 4].map((o) => parseInt(h.slice(o, o + 2), 16));
    const m = (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255 < 0.18 ? 0.45 : 0;
    return `rgb(${rgb.map((v) => Math.round(v + (255 - v) * m)).join(",")})`;
  };
  const xfEsc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const xfCalm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  // a soft IC-card ピッ, made on the spot (no file to load)
  function xfBeep(when) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      const ac = xfBeep.ac || (xfBeep.ac = new AC());
      if (ac.state === "suspended") ac.resume();
      const t = ac.currentTime + when / 1000, o = ac.createOscillator(), g = ac.createGain();
      o.type = "sine"; o.frequency.value = 2350;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.12, t + 0.008);
      g.gain.setValueAtTime(0.12, t + 0.085);
      g.gain.linearRampToValueAtTime(0, t + 0.11);
      o.connect(g).connect(ac.destination);
      o.start(t); o.stop(t + 0.13);
    } catch (e) { /* no Web Audio: walk on in silence */ }
  }
  // the gate drawing (see .xf-gate in styles.css): the two cabinets of one lane, drawn flat like the rest of
  // the site (dark panels, thin glowing outlines in the new line's colour), the right one mirrored
  const XF_CAB = (m) => `<g${m ? ' transform="translate(360 0) scale(-1 1)"' : ""}>
    <path class="top" d="M42 74 L58 26 H124 L130 28 L122 74Z"/>
    <path class="side" d="M122 74 L130 28 V178 L122 212Z"/>
    <rect class="face" x="42" y="74" width="80" height="138" rx="12"/>
    <rect class="slot" x="62" y="88" width="40" height="7" rx="3.5"/>
    <rect class="ind" x="64" y="108" width="36" height="36" rx="9"/>
    <path class="arw" d="M82 116 L92 127 H86 V137 H78 V127 H72Z"/>
    <path class="dash" d="M58 166 H106 M58 178 H94"/>
  </g>`;
  const XF_GATE = `<svg viewBox="0 0 360 224">
    ${XF_CAB(false)}${XF_CAB(true)}
    <ellipse class="rd-glow" cx="268" cy="47" rx="19" ry="8.5"/>
    <ellipse class="rd" cx="268" cy="47" rx="13" ry="5.5"/>
    <rect class="disp" x="291" y="52" width="18" height="6" rx="2" transform="skewX(-14)"/>
    <ellipse class="rd-off" cx="92" cy="47" rx="13" ry="5.5"/>
    <rect class="flap l" x="131" y="118" width="45" height="28" rx="8"/>
    <rect class="flap r" x="184" y="118" width="45" height="28" rx="8"/>
  </svg>`;
  // Trial gate designs (picked by link while choosing one): ?gate=1 pictogram, ?gate=2 top-down map, ?gate=4 side view.
  // The choice is kept for the tab so it carries across transfers; anything else draws the outlined gate above.
  const XF_GATES = {
    "1": `<svg viewBox="0 0 360 300">
      <rect class="frame" x="50" y="10" width="260" height="260" rx="36"/>
      <rect class="cab l" x="88" y="120" width="48" height="110" rx="10"/><rect class="cab r" x="224" y="120" width="48" height="110" rx="10"/>
      <rect class="pad" x="232" y="112" width="20" height="5" rx="2"/>
      <g class="man"><circle cx="180" cy="78" r="15"/>
        <path d="M168 98 h24 l10 52 l-12 2 l-6 -30 l-4 0 l4 34 l12 46 h-14 l-12 -40 l-10 40 h-14 l10 -48 l2 -34 l-6 28 l-12 -2z"/></g>
      <g class="wave"><path d="M240 96 q10 8 0 16"/><path d="M250 90 q16 14 0 28"/></g>
      <text x="180" y="296" text-anchor="middle">改 札 · TICKET GATE</text>
    </svg>`,
    "2": `<svg viewBox="0 0 360 400">
      <path class="lane" d="M180 396 V4"/>
      <rect class="cab" x="16" y="120" width="48" height="190" rx="20"/><rect class="cab on" x="104" y="120" width="48" height="190" rx="20"/>
      <rect class="cab on" x="208" y="120" width="48" height="190" rx="20"/><rect class="cab" x="296" y="120" width="48" height="190" rx="20"/>
      <circle class="node" cx="40" cy="150" r="8"/><circle class="node" cx="128" cy="150" r="8"/><circle class="node" cx="320" cy="150" r="8"/>
      <circle class="node rd" cx="232" cy="150" r="8"/>
      <path class="flap dim" d="M64 215 H82 M104 215 H86 M256 215 H274 M296 215 H278"/>
      <path class="flap l" d="M152 215 H178"/><path class="flap r" d="M208 215 H182"/>
      <circle class="me" cx="180" cy="262" r="14"/>
    </svg>`,
    "4": `<svg viewBox="0 0 360 240">
      <g class="cab">
        <path class="body" d="M20 90 Q20 60 50 60 H300 Q340 60 340 100 V220 H20Z"/>
        <path class="rim" d="M20 90 Q20 60 50 60 H300 Q340 60 340 100"/>
        <rect class="base" x="20" y="212" width="320" height="8"/>
        <rect class="disp" x="200" y="57" width="40" height="6" rx="2"/>
        <ellipse class="rd" cx="270" cy="62" rx="26" ry="6"/>
        <rect class="panel" x="60" y="100" width="30" height="80" rx="8"/><rect class="panel" x="110" y="100" width="70" height="80" rx="8"/>
        <path class="flap" d="M40 126 H20"/>
      </g>
      <g class="card"><rect width="52" height="34" rx="5"/><rect class="chip" x="6" y="6" width="14" height="10" rx="2"/></g>
      <g class="wave"><path d="M306 14 q8 8 0 16"/><path d="M314 8 q14 14 0 28"/></g>
    </svg>`
  };
  const xfGatePick = (() => {
    try {
      const q = new URLSearchParams(location.search).get("gate");
      if (q != null) sessionStorage.setItem("xfGate", q);
      return sessionStorage.getItem("xfGate") || "";
    } catch (e) { return ""; }
  })();
  function xfGo(a, e) {
    const href = a.getAttribute("href"), l = window.LINES[a.getAttribute("data-k")];
    if (!href || !l || xfCalm() || document.querySelector(".xfer")) return;
    e.preventDefault();
    const s = S[cur], light = xfLight(l.color);
    const sk = l.kind === "sk";
    const name = sk ? "新幹線" : l.ja, en = sk ? l.en.replace(/ Shinkansen$/, "") : l.en;
    try { sessionStorage.setItem(XF_KEY, JSON.stringify({ k: a.getAttribute("data-k"), ja: name, en, at: s.ja, t: Date.now() })); } catch (err) { /* private mode */ }
    // fetch the next page while the walk plays
    const pf = document.createElement("link"); pf.rel = "prefetch"; pf.href = href.split("#")[0]; document.head.appendChild(pf);
    stopAuto(); stopAudio();
    const ov = document.createElement("div");
    const gk = XF_GATES[xfGatePick] ? xfGatePick : "";
    ov.className = "xfer out" + (light ? " light" : "") + (gk ? ` gate${gk}` : "");
    ov.style.setProperty("--c", l.color);
    ov.style.setProperty("--cl", xfLift(l.color));
    ov.setAttribute("role", "status");
    ov.innerHTML = `
      <div class="xf-floor" aria-hidden="true"><i class="xf-plane"></i></div>
      <div class="xf-walk">
        <div class="xf-sign"><i class="xf-wire l"></i><i class="xf-wire r"></i>
          <div class="xf-board">
            <div class="xf-top"><span>のりかえ</span><span>Transfer</span></div>
            <div class="xf-row">${icHTML(l, l.color)}<span class="tx"><b>${xfEsc(name)}</b><small>${xfEsc(en)}</small></span><span class="xf-arrow" aria-hidden="true">→</span></div>
          </div>
        </div>
        <div class="xf-gate" aria-hidden="true">${gk ? XF_GATES[gk] : XF_GATE}</div>
      </div>
      <div class="xf-wipe"><div class="xf-name"><b>${xfEsc(name)}</b><small>${xfEsc(en)} · ${xfEsc(s.ja)}駅</small></div></div>
      <div class="xf-skip" aria-hidden="true">タップでスキップ · tap to skip</div>`;
    document.body.appendChild(ov);
    if (soundOn) xfBeep(560);
    let gone = false;
    const go = () => {
      if (gone) return; gone = true;
      clearTimeout(timer); removeEventListener("keydown", go, true);
      location.href = href;
    };
    const timer = setTimeout(go, 1150);
    ov.addEventListener("pointerdown", go);
    addEventListener("keydown", go, true);
  }
  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest && e.target.closest("a.line.link, a.thru-t.link");
    if (a) xfGo(a, e);
  });
  // Back / forward can bring this page back from the browser's cache with the walk still on it.
  addEventListener("pageshow", (e) => { if (e.persisted) document.querySelectorAll(".xfer.out").forEach((n) => n.remove()); });
  // Arriving: start on the new line's colour and open it like platform doors.
  (() => {
    let x = null;
    try { x = JSON.parse(sessionStorage.getItem(XF_KEY)); sessionStorage.removeItem(XF_KEY); } catch (e) { /* none */ }
    const l = x && window.LINES[x.k];
    if (!arrival || !l || Date.now() - x.t > 8000 || xfCalm()) return;
    const ov = document.createElement("div");
    ov.className = "xfer in" + (xfLight(l.color) ? " light" : "");
    ov.style.setProperty("--c", l.color);
    ov.setAttribute("aria-hidden", "true");
    ov.innerHTML = `<i class="xf-door l"></i><i class="xf-door r"></i><div class="xf-name"><b>${xfEsc(x.ja)}</b><small>${xfEsc(x.en)} · ${xfEsc(x.at)}駅</small></div>`;
    document.body.appendChild(ov);
    const done = () => ov.remove();
    ov.addEventListener("animationend", (e) => { if (e.target.classList.contains("r")) done(); });
    ov.addEventListener("pointerdown", done);
    setTimeout(done, 1500); // in case the animation never runs (background tab)
  })();
  // What each station plays: "both" (melody, then announcement), "mel" (melody only) or "ann"
  // (announcement only). A listening preference, so it is shared by every line page.
  const SND_MODES = ["both", "mel", "ann"];
  let sndMode = store.get("sndMode", "both");
  if (!SND_MODES.includes(sndMode)) sndMode = "both";
  let fast = store.get(K_("fast"), false); // 2x speed in auto mode
  // A station with both `mel` (current) and `old` (former) defaults to whichever is more unique on this
  // line, i.e. used by fewer stations; the #era button swaps every such station to the other one.
  let swap = store.get(K_("swap"), false);
  const uses = {};
  for (const s of S) for (const m of [s.mel, s.old]) if (m) uses[m] = (uses[m] || 0) + 1;
  const defOld = (s) => !!s.old && (!s.mel || uses[s.old] < uses[s.mel]);
  const isOld = (s) => !!s.old && defOld(s) !== swap;
  // `back` (opt-in): the melody played when riding in the ◀ direction (lines with one tune per direction).
  let dir = 1;
  const melOf = (s) => (dir < 0 && s.back ? s.back : isOld(s) ? s.old : s.mel);
  // LINE.melTags (opt-in): labels for `mel` / `old` when they are two directions rather than current / former.
  const melLabel = (s) => { const m = melOf(s); const t = LINE.melTags || ["現行 ", "旧 "]; return m ? (s.old ? t[isOld(s) ? 1 : 0] : "") + (window.MELODIES[m] || m) : "—"; };
  let autoTimer = null;

  // ── map ───────────────────────────────────
  // Two map styles:
  //  "geo" (default): north up, fixed scale and offsets given in LINE.map (the Yamanote loop).
  //  "fit": for long lines. When the map box is taller than wide (desktop) the line is turned to run
  //         from the first station (top) to the last (bottom) with labels beside it; when the box is
  //         wider than tall (phones) it stays north-up, fills the width, and labels slant above/below.
  const MC = LINE.map;
  const KX = Math.cos(35.68 * Math.PI / 180);
  let K, W, H, ROT = 0, proj, P, KM, ORIENT = "geo";

  const flat = (lat, lon) => [lon * KX, -lat]; // x east, y south, in degrees of latitude
  function flatPts() {
    // LINE.map.even (0..1): schematic spacing. Each segment keeps its direction but its length moves
    // toward the average, so dense city-centre stretches open up and long rural gaps shrink.
    let F = S.map((s) => flat(s.lat, s.lon));
    if (MC.even) {
      const seg = F.slice(1).map((f, i) => [f[0] - F[trk(i + 1)][0], f[1] - F[trk(i + 1)][1]]);
      const len = seg.map(([x, y]) => Math.hypot(x, y) || 1e-9);
      const avg = len.reduce((a, b) => a + b, 0) / len.length;
      const E = [F[0]];
      seg.forEach(([x, y], i) => {
        const L = len[i] * (1 - MC.even) + avg * MC.even;
        const o = E[trk(i + 1)];
        E.push([o[0] + x / len[i] * L, o[1] + y / len[i] * L]);
      });
      if (TO != null) { // "6" shape: space the closing segment too, and spread the gap it leaves along the loop
        const [x, y] = [F[TO][0] - F[N - 1][0], F[TO][1] - F[N - 1][1]], l = Math.hypot(x, y) || 1e-9;
        const L = l * (1 - MC.even) + avg * MC.even;
        const err = [E[TO][0] - (E[N - 1][0] + x / l * L), E[TO][1] - (E[N - 1][1] + y / l * L)];
        for (let i = TO + 1; i < N; i++) { const f = (i - TO) / (N - 1 - TO); E[i] = [E[i][0] + err[0] * f, E[i][1] + err[1] * f]; }
      }
      F = E;
    }
    return F;
  }
  // The tall (desktop) layout turns the line so first→last points down. When that would leave north pointing
  // more than FLIP_DEG away from up (a line that heads north), it is turned the other way round instead, so the
  // last station is on top and north stays roughly up; the phone snake then starts from the last station too.
  // East–west lines (north about sideways) keep first→last. LINE.map.flip: true / false overrides the choice.
  const FLIP_DEG = 105;
  let VROT = 0, FLIP = false;
  if (MC.type === "fit") {
    const F = flatPts(), a = F[0], b = F[N - 1];
    let r = MC.rot != null ? MC.rot * Math.PI / 180 // LINE.map.rot: fixed turn in degrees (opt-in)
      : Math.atan2(b[1] - a[1], b[0] - a[0]) - Math.PI / 2; // turn so first→last points down
    r = Math.atan2(Math.sin(r), Math.cos(r)); // -π..π
    FLIP = MC.flip != null ? !!MC.flip : Math.abs(r) > FLIP_DEG * Math.PI / 180;
    VROT = FLIP ? Math.atan2(-Math.sin(r), -Math.cos(r)) : r;
  }
  const FLIPSIDE = { r: "l", l: "r", t: "b", b: "t" };

  function layout(orient) {
    ORIENT = orient;
    if (MC.type === "fit") {
      const F = flatPts();
      ROT = orient === "v" ? VROT : 0;
      const c = Math.cos(-ROT), sn = Math.sin(-ROT);
      const turn = ([x, y]) => [x * c - y * sn, x * sn + y * c];
      const T = F.map(turn);
      let minX, maxX, minY, maxY;
      const bounds = (pts) => {
        const xs = pts.map((t) => t[0]), ys = pts.map((t) => t[1]);
        minX = Math.min(...xs); maxX = Math.max(...xs); minY = Math.min(...ys); maxY = Math.max(...ys);
      };
      let padL, padT;
      const lab = MC.hLabel || 92; // phones / wide: room for the slanted labels above and below
      if (orient === "v") { H = MC.H || 826; padT = MC.padT || 40; padL = MC.padX || 150; }
      else { W = MC.hW || 600; padL = MC.hPadX || 26; padT = lab; }
      const fitK = () => orient === "v" ? (H - padT - (MC.padB || 56)) / (maxY - minY) : (W - padL * 2) / (maxX - minX);
      bounds(T); K = fitK();
      // through-running lines: keep room for their dotted lines and labels past the ends (the reach is in
      // map units, so it depends on the scale; a few rounds settle it)
      for (let it = 0; it < 4 && THRU.length; it++) {
        const tips = THRU.flatMap((t) => t.keys.map((k, j) => {
          const u = turnBy(unit(T[t.i], T[t.nb]), fanOf(t.keys.length, j)), d = thruReach(u, t, orient) / K;
          return [T[t.i][0] + u[0] * d, T[t.i][1] + u[1] * d];
        }));
        bounds([...T, ...tips]); K = fitK();
      }
      if (orient === "v") W = Math.round((maxX - minX) * K + padL * 2);
      else H = Math.round((maxY - minY) * K + lab * 2 + 26);
      proj = (lat, lon) => { const [x, y] = turn(flat(lat, lon)); return [padL + (x - minX) * K, padT + (y - minY) * K]; };
      P = T.map(([x, y]) => [padL + (x - minX) * K, padT + (y - minY) * K]);
    } else {
      K = MC.K || 6000; W = MC.W || 600; H = MC.H || 826;
      const LON0 = MC.lon0, LAT1 = MC.lat1, PADL = MC.padL || 0, PADT = MC.padT || 0;
      proj = (lat, lon) => [PADL + (lon - LON0) * KX * K, PADT + (LAT1 - lat) * K];
    }
    if (MC.type !== "fit") P = S.map((s) => proj(s.lat, s.lon));
    KM = K / 111.19;
  }

  const map = $("map");
  let dots = [], labels = [], segs = [];
  let marker;

  // through-running: a dotted line in the other line's colour, and a tag in its colour with its name
  // (centred on y, anchored at x like an SVG text), linking to its page at this station when it has one
  function thruLine(x1, y1, x2, y2, k) {
    // dark colours (東上線 navy …) are lifted toward white so the dots show on the dark map
    const c = window.LINES[k].color.replace("#", ""), rgb = [0, 2, 4].map((o) => parseInt(c.slice(o, o + 2), 16));
    const lum = (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255, m = lum < 0.3 ? 0.4 : 0;
    const col = `rgb(${rgb.map((v) => Math.round(v + (255 - v) * m)).join(",")})`;
    el("line", { class: "thru", x1: x1.toFixed(1), y1: y1.toFixed(1), x2: x2.toFixed(1), y2: y2.toFixed(1), style: `stroke:${col}` }, map);
  }
  function thruTag(parent, k, i, x, y, anchor, f) {
    const l = window.LINES[k], s = S[i], w = textW(l.ja, f) + 10, h = f + 6;
    const x0 = anchor === "start" ? x : anchor === "end" ? x - w : x - w / 2;
    const g = l.page ? el("a", { class: "thru-t link", "data-k": k, href: `${l.page}#${hereHash(s)}` }, parent) : el("g", { class: "thru-t" }, parent);
    el("title", {}, g).textContent = `${s.ja}から${l.ja}へ直通 · through service onto the ${l.en}` + (l.page ? "" : "（ページなし / no page yet）");
    const hex = l.color.replace("#", ""), [r, gg, b] = [0, 2, 4].map((o) => parseInt(hex.slice(o, o + 2), 16) / 255);
    const light = 0.2126 * r + 0.7152 * gg + 0.0722 * b > 0.55;
    el("rect", { x: x0.toFixed(1), y: (y - h / 2).toFixed(1), width: w.toFixed(1), height: h, rx: h / 2, style: `fill:${l.color}` }, g);
    const t = el("text", { x: (x0 + w / 2).toFixed(1), y: (y + f * 0.36).toFixed(1), "text-anchor": "middle", style: `font-size:${f}px;fill:${light ? "#10140c" : "#fff"}` }, g);
    t.textContent = l.ja;
  }

  function buildMap(orient) {
    map.replaceChildren();
    dots = []; labels = []; segs = [];
    if (orient === "s") { ORIENT = "s"; buildSnake(); return; }
    layout(orient);
    map.setAttribute("viewBox", `0 0 ${W} ${H}`);
    // 1 km grid (turned with the map)
    const grid = el("g", { class: "grid" }, map);
    const [ox, oy] = MC.type === "fit" ? P[0] : [MC.padL || 0, MC.padT || 0], R2 = Math.hypot(W, H) * 1.5;
    if (ROT) grid.setAttribute("transform", `rotate(${(-ROT * 180 / Math.PI).toFixed(2)} ${ox} ${oy})`);
    for (let x = ox - Math.ceil(R2 / KM) * KM; x < ox + R2; x += KM) el("line", { x1: x, y1: oy - R2, x2: x, y2: oy + R2 }, grid);
    for (let y = oy - Math.ceil(R2 / KM) * KM; y < oy + R2; y += KM) el("line", { x1: ox - R2, y1: y, x2: ox + R2, y2: y }, grid);

    // landmarks for orientation (LINE.map.extras): circles with a label, and dashed paths
    for (const x of MC.extras || []) {
      if (x.type === "circle") {
        const [px, py] = proj(x.lat, x.lon);
        el("circle", { class: x.cls || "palace", cx: px, cy: py, r: x.r || 30 }, map);
        el("text", { class: (x.cls || "palace") + "-t", x: px, y: py + 5, "text-anchor": "middle" }, map).textContent = x.label || "";
      } else if (x.type === "path") {
        const pts = x.coords.map((c) => proj(c[0], c[1]));
        el("path", { class: x.cls || "chuo", d: "M" + pts.map((p) => p.map((v) => v.toFixed(1)).join(",")).join("L") }, map);
        if (x.label) {
          const at = pts[x.labelAt || 0];
          el("text", { class: (x.cls || "chuo") + "-t", x: at[0] + (x.dx || 0), y: at[1] + (x.dy || 0), "text-anchor": x.anchor || "middle" }, map).textContent = x.label;
        }
      }
    }

    // track
    const xy = (p) => p.map((v) => v.toFixed(1)).join(",");
    if (BR) { // one polyline per run; a branch run starts at its junction
      let run = [P[0]];
      const flush = () => { if (run.length > 1) el("polyline", { class: "track", points: run.map(xy).join(" ") }, map); };
      for (let i = 1; i < N; i++) { if (isBr(i)) { flush(); run = [P[S[i].from]]; } run.push(P[i]); }
      flush();
    } else el(LOOP ? "polygon" : "polyline", { class: "track", points: (TO != null ? [...P, P[TO]] : P).map(xy).join(" ") }, map);
    for (let i = 0; i < (LOOP || TO != null ? N : N - 1); i++) {
      const a = P[BR ? trk(i + 1) : i], b = P[nextOf(i)];
      segs.push(el("line", { class: "seg", x1: a[0], y1: a[1], x2: b[0], y2: b[1] }, map));
    }
    const thruTags = [];
    for (const t of THRU) {
      const u0 = unit(P[t.i], P[t.nb]), L = THRU_LEN[ORIENT] || 40, [x, y] = P[t.i], n = t.keys.length;
      t.keys.forEach((k, j) => {
        const u = turnBy(u0, fanOf(n, j));
        thruLine(x, y, x + u[0] * L, y + u[1] * L, k);
      });
      // the tags: a column past the tip, centred on it when the line ends sideways
      const lx = x + u0[0] * (L + 8), ly = y + u0[1] * (L + 8), side = Math.abs(u0[0]) > Math.abs(u0[1]);
      const anchor = !side ? "middle" : u0[0] > 0 ? "start" : "end", sy = u0[1] > 0 ? 1 : -1;
      // order the column so each tag sits nearest its own dotted line
      const order = t.keys.map((k, j) => [k, turnBy(u0, fanOf(n, j))]).sort((a, b) => side ? a[1][1] - b[1][1] : sy * (Math.abs(a[1][0]) - Math.abs(b[1][0])));
      order.forEach(([k], j) => thruTags.push([k, t.i, lx, side ? ly + (j - (n - 1) / 2) * (THRU_H + 4) : ly + sy * (THRU_H / 2 + 2 + j * (THRU_H + 4)), anchor]));
    }

    // labels point away from the centre of the loop; on a line they go to the side in LINE.map.side ("r" default)
    // with loopTo, stations on the loop part point away from the loop's own centre
    const LP = TO != null ? P.slice(TO) : P;
    const cx = LP.reduce((t, p) => t + p[0], 0) / LP.length, cy = LP.reduce((t, p) => t + p[1], 0) / LP.length;
    const defSide = LOOP ? null : (MC.side || "r");
    const gl = el("g", {}, map), gd = el("g", {}, map);
    // LINE.map.hGap: on the wide (phone) layout, only label stations at least this far apart, picking
    // the ones with the most transfers first; the others show their name only while they're current.
    let shown = null, upOf = (i) => i % 2 === 0;
    if (ORIENT === "h" && MC.hGap) {
      const rank = S.map((s, i) => i).sort((a, b) => (b === 0 || b === N - 1) - (a === 0 || a === N - 1) || S[b].tr.length - S[a].tr.length || a - b);
      shown = new Set();
      // ("6"-shaped lines: straight-line distance, since stations above and below the loop share an x)
      // (branched lines too; and a station's `hSide: "t" | "b"` pins a slanted phone label, so opposite sides never clash)
      const far = (i, j) => (TO == null && S[i].hSide && S[j].hSide && S[i].hSide !== S[j].hSide) ||
        (TO != null || BR ? Math.hypot(P[j][0] - P[i][0], P[j][1] - P[i][1]) : Math.abs(P[j][0] - P[i][0])) >= MC.hGap;
      for (const i of rank) if ([...shown].every((j) => far(i, j))) shown.add(i);
      const order = [...shown].sort((a, b) => a - b);
      upOf = (i) => shown.has(i) ? order.indexOf(i) % 2 === 0 : i % 2 === 0;
    }
    if (ORIENT === "h" && TO == null && S.some((s) => s.hSide)) { const alt = upOf; upOf = (i) => S[i].hSide ? S[i].hSide === "t" : alt(i); }
    P.forEach(([x, y], i) => {
      if (ORIENT === "h" && TO == null) { // slanted labels, alternating above and below the line
        // LINE.map.hAngle: 45 slants labels down-right instead of up-right (for lines that run NE to SW,
        // so the labels cross the line instead of lying along it).
        const up = upOf(i), dn = MC.hAngle === 45;
        const lx = x + (dn ? (up ? -7 : 7) : (up ? 6 : -6)), ly = y + (dn ? (up ? -7 : 13) : (up ? -12 : 22));
        const t = el("text", {
          class: "lb" + (shown && !shown.has(i) ? " minor" : ""), x: lx, y: ly, "text-anchor": up === !dn ? "start" : "end",
          transform: `rotate(${dn ? 45 : -45} ${lx} ${ly})`
        }, gl);
        t.textContent = S[i].ja; labels.push(t);
        dots.push(el("circle", { class: "dot", cx: x, cy: y, r: 5.5 }, gd));
        return;
      }
      const dx = x - cx, dy = y - cy, len = Math.hypot(dx, dy);
      // "6"-shaped lines: loop labels point away from the loop's centre unless a station sets `side`
      // (desktop) or `hSide` (phones); the tail uses LINE.map.side on desktop and the right side on phones.
      let side = ORIENT === "h" ? S[i].hSide || (i < TO ? "r" : null) : S[i].side || (TO != null && i >= TO ? null : defSide);
      // turned round (see FLIP): mirror the sides too, so the labels keep the spacing they were tuned for
      if (FLIP && ORIENT === "v" && side) side = FLIPSIDE[side];
      const SIDES = { r: [1, 0], l: [-1, 0], t: [0, -1], b: [0, 1] };
      const [ux, uy] = side ? SIDES[side] : [dx / len, dy / len];
      const t = el("text", {
        class: "lb" + (shown && !shown.has(i) ? " minor" : ""), x: x + ux * 15, y: y + uy * 15 + 6 + uy * 6,
        "text-anchor": ux > 0.3 ? "start" : ux < -0.3 ? "end" : "middle"
      }, gl);
      t.textContent = S[i].ja;
      labels.push(t);
      dots.push(el("circle", { class: "dot", cx: x, cy: y, r: 5.5 }, gd));
    });

    // LINE.map.vThin (opt-in, for very long lines): on the tall (desktop) layout, a label that would touch
    // another label (or, for a station with less than two transfers, another station's dot) shows only while
    // it's current. The ends and the stations with most transfers are placed first; `side` moves a label.
    if (ORIENT === "v" && MC.vThin && !LOOP) {
      const box = (t) => { const b = t.getBBox(); return b.width ? [b.x - 2, b.y + 2, b.x + b.width + 2, b.y + b.height - 2] : null; };
      const hit = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
      const rank = S.map((s, i) => i).sort((a, b) => (b === 0 || b === N - 1) - (a === 0 || a === N - 1) || S[b].tr.length - S[a].tr.length || a - b);
      const kept = [];
      for (const i of rank) {
        const b = box(labels[i]);
        if (!b) continue;
        const free = i === 0 || i === N - 1 || S[i].tr.length > 1; // ends and junctions may cross the track
        const clash = kept.some((k) => hit(b, k)) || (!free && P.some(([x, y], j) => j !== i && hit(b, [x - 6, y - 6, x + 6, y + 6])));
        if (clash) labels[i].classList.add("minor"); else kept.push(b);
      }
    }

    for (const [k, i, x, y, anchor] of thruTags) thruTag(map, k, i, x, y, anchor, THRU_F);

    marker = el("g", { class: "marker" }, map);
    el("circle", { cx: 0, cy: 0, r: 10 }, marker);
    el("rect", { x: -9, y: -9, width: 18, height: 18, rx: 5 }, marker);

    // scale + north
    const sc = el("g", { class: "scale" }, map);
    if (MC.even) sc.style.display = "none"; // distances are schematic
    el("line", { x1: 24, y1: H - 22, x2: 24 + KM, y2: H - 22 }, sc);
    el("text", { x: 32 + KM, y: H - 18 }, sc).textContent = "1km";
    const no = el("g", { class: "north" }, map);
    if (ORIENT === "h" && TO == null) no.setAttribute("transform", `translate(${60 - W} 0)`); // top-left, away from the first station
    if (ROT) no.setAttribute("transform", `rotate(${(-ROT * 180 / Math.PI).toFixed(2)} ${W - 30} 36)`);
    el("path", { d: `M${W - 30},30 l7,18 l-7,-5 l-7,5 z` }, no);
    el("text", { x: W - 30, y: 22, "text-anchor": "middle" }, no).textContent = "N";

    // tap targets on top
    P.forEach(([x, y], i) => {
      const h = el("circle", { class: "hit", cx: x, cy: y, r: 14 }, map);
      el("title", {}, h).textContent = `${S[i].ja} ${S[i].en}`;
      h.addEventListener("click", () => goManual(i));
    });
  }

  // ── phone "snake" diagram ─────────────────
  // On the phone layout, lines that aren't loops are drawn as a schematic that runs left → right, turns,
  // runs right → left, and so on, sized to the map box in real pixels so the labels stay readable.
  // Stations per row: the fewest (5 or more) that still leave ≥ 46px between rows; on a 360–400px phone
  // that is 5 for most lines and 6–7 for the longest (京浜東北線, 47 stations). Labels alternate above and
  // below by column, so each name can use about two columns of width. A branch (stations with `from`)
  // gets its own row(s) at the bottom, starting from a small ring that names its junction station.
  const SNAKE_OK = MC.type === "fit" && !LOOP && TO == null;
  const SN = { pitch: 46, maxPitch: 70, ext: 20, side: 32, top: 28, bot: 30, font: 12.5, minFont: 9 };
  function buildSnake() {
    W = Math.max(240, Math.round(wrap.clientWidth)); H = Math.max(160, Math.round(wrap.clientHeight));
    map.setAttribute("viewBox", `0 0 ${W} ${H}`);
    // runs: the main line, then each branch (a station with `from` starts one)
    const runs = [[]];
    for (let i = 0; i < N; i++) { if (BR && isBr(i)) runs.push([]); runs[runs.length - 1].push(i); }
    if (FLIP) runs[0].reverse(); // north-heading line: start the snake from the last (northern) station
    // branch rows start with the junction's ring, so they hold one item more
    const items = runs.map((r, k) => (k ? [-1 - S[r[0]].from, ...r] : r));
    const inner = W - SN.side * 2, avail = H - SN.top - SN.bot;
    const rowsFor = (c) => items.reduce((t, r) => t + Math.ceil(r.length / c), 0);
    const pitchFor = (c) => { const R = rowsFor(c); return R > 1 ? avail / (R - 1) : SN.maxPitch; };
    const cMax = Math.max(5, Math.min(10, Math.floor(inner / 40) + 1));
    let C = 5;
    while (C < cMax && pitchFor(C) < SN.pitch) C++;
    const R = rowsFor(C), p = Math.min(SN.maxPitch, pitchFor(C)), sp = inner / (C - 1);
    const y0 = SN.top + (avail - p * (R - 1)) / 2;
    P = new Array(N);
    const place = []; // every drawn point: { i (station, or -1-j for the ring of junction j), x, y, row, col, run, rr }
    let g = 0;
    items.forEach((r, k) => {
      for (let j = 0; j < r.length; j++) {
        const rr = Math.floor(j / C), col = rr % 2 ? C - 1 - (j % C) : j % C;
        const pt = { i: r[j], x: SN.side + col * sp, y: y0 + (g + rr) * p, row: g + rr, col, run: k, rr };
        place.push(pt);
        if (r[j] >= 0) P[r[j]] = [pt.x, pt.y];
      }
      g += Math.ceil(r.length / C);
    });
    const at = new Map(place.map((q) => [q.i, q]));
    // path from one point to the next one in its run (straight, or round the turn at the row's end)
    const link = (a, b) => {
      if (a.row === b.row) return `M${a.x.toFixed(1)},${a.y.toFixed(1)}L${b.x.toFixed(1)},${b.y.toFixed(1)}`;
      const right = a.rr % 2 === 0, xt = a.x + (right ? SN.ext : -SN.ext), q = Math.min(p / 2, 14), s = right ? 1 : 0;
      const xi = xt + (right ? -q : q);
      return `M${a.x.toFixed(1)},${a.y.toFixed(1)}L${xi.toFixed(1)},${a.y.toFixed(1)}A${q},${q} 0 0 ${s} ${xt.toFixed(1)},${(a.y + q).toFixed(1)}` +
        `L${xt.toFixed(1)},${(b.y - q).toFixed(1)}A${q},${q} 0 0 ${s} ${xi.toFixed(1)},${b.y.toFixed(1)}L${b.x.toFixed(1)},${b.y.toFixed(1)}`;
    };
    const seq = items.map((r) => r.map((i) => at.get(i)));
    for (const r of seq) if (r.length > 1) el("path", { class: "track", d: r.slice(1).map((b, j) => link(r[j], b)).join("") }, map);
    for (let i = 0; i < N - 1; i++) {
      const b = at.get(i + 1), a = BR && isBr(i + 1) ? at.get(-1 - S[i + 1].from) : at.get(BR ? trk(i + 1) : i);
      segs.push(el("path", { class: "seg", d: FLIP && a.run === 0 && b.run === 0 ? link(b, a) : link(a, b) }, map));
    }
    // labels: above on even columns, below on odd; kept inside the box and clear of the turns, and nudged
    // apart (then shrunk) where two in the same lane would touch
    const wOf = textW;
    const lanes = new Map();
    for (const q of place) {
      const up = q.col % 2 === 0, name = q.i >= 0 ? S[q.i].ja : S[-1 - q.i].ja;
      const f = Math.max(SN.minFont, Math.min(SN.font, (sp * 2 - 8) / wOf(name, 1)));
      const lab = { q, up, name, f, w: wOf(name, f) };
      const key = q.row * 2 + (up ? 0 : 1);
      if (!lanes.has(key)) lanes.set(key, []);
      lanes.get(key).push(lab);
    }
    // through-running: a dotted line on past the end, along its row (into the margin when the end sits at the
    // row's end), and a tag per line in the lane on the other side of the row from the end station's own name
    const TF = 10.5;
    for (const t of THRU) {
      const q = at.get(t.i), r = seq[q.run], j = r.indexOf(q), rowDir = q.rr % 2 ? -1 : 1;
      const dir = j === 0 ? -rowDir : rowDir, edge = dir > 0 ? q.col === C - 1 : q.col === 0;
      const len = edge ? SN.ext + 6 : Math.min(34, sp * 0.45), up = q.col % 2 === 1;
      t.keys.forEach((k, n) => {
        const dy = (n - (t.keys.length - 1) / 2) * 7;
        thruLine(q.x, q.y, q.x + dir * len, q.y + dy, k);
      });
      let x = q.x + dir * len;
      for (const k of t.keys) {
        const w = wOf(window.LINES[k].ja, TF) + 10;
        const lab = { q: { ...q, x: x + dir * w / 2 }, up, name: window.LINES[k].ja, f: TF, w, thru: { k, i: t.i } };
        x += dir * (w + 4);
        const key = q.row * 2 + (up ? 0 : 1);
        if (!lanes.has(key)) lanes.set(key, []);
        lanes.get(key).push(lab);
      }
    }
    const turnX = (row, below) => { // the turn in this lane's gap, if any: its side and the x of its outer edge
      const gr = below ? row : row - 1;
      for (const r of seq) for (let j = 1; j < r.length; j++) if (r[j - 1].row === gr && r[j].row === gr + 1) {
        const right = r[j - 1].rr % 2 === 0;
        return { right, x: r[j - 1].x + (right ? SN.ext : -SN.ext) };
      }
      return null;
    };
    for (const [key, L] of lanes) {
      const row = key >> 1, below = key % 2 === 1, t = turnX(row, below);
      const lo = t && !t.right ? t.x + 6 : 3, hi = t && t.right ? t.x - 6 : W - 3;
      L.sort((a, b) => a.q.x - b.q.x);
      for (const l of L) l.x = Math.min(hi - l.w, Math.max(lo, l.q.x - l.w / 2));
      for (let k = 1; k < L.length; k++) L[k].x = Math.max(L[k].x, L[k - 1].x + L[k - 1].w + 5);
      for (let k = L.length - 1; k >= 0; k--) {
        const lim = k === L.length - 1 ? hi : L[k + 1].x - 5;
        if (L[k].x + L[k].w > lim) L[k].x = lim - L[k].w;
      }
      for (let k = 0; k < L.length; k++) { // still squeezed: shrink to fit the room left
        const left = k ? L[k - 1].x + L[k - 1].w + 5 : lo;
        if (L[k].x < left) { const room = (k < L.length - 1 ? L[k + 1].x - 5 : hi) - left; L[k].f *= Math.max(0.7, room / L[k].w); L[k].w = wOf(L[k].name, L[k].f) + (L[k].thru ? 10 : 0); L[k].x = left; }
      }
    }
    // LINE.map.sThin (opt-in, for very long lines): when the rows are too close for every name, labels that
    // would still touch another one (in their own lane or the facing lane across the gap) show only while
    // they're current, keeping the ends and the stations with most transfers first
    const hide = new Set();
    if (MC.sThin) {
      const all = [...lanes.values()].flat().map((l) => {
        const y = l.q.y + (l.up ? -10 : 10 + l.f * 0.85);
        return { l, x0: l.x - 2, x1: l.x + l.w + 2, y0: y - l.f * 0.9, y1: y + l.f * 0.2 };
      });
      const pri = (b) => b.l.q.i < 0 || b.l.thru ? 99 : (b.l.q.i === 0 || b.l.q.i === N - 1 ? 50 : 0) + S[b.l.q.i].tr.length;
      all.sort((a, b) => pri(b) - pri(a) || a.l.q.i - b.l.q.i);
      const kept = [];
      for (const b of all) {
        if (kept.some((k) => b.x0 < k.x1 && k.x0 < b.x1 && b.y0 < k.y1 && k.y0 < b.y1)) hide.add(b.l);
        else kept.push(b);
      }
    }
    const gl = el("g", {}, map), gd = el("g", {}, map), gt = el("g", {}, map);
    labels = new Array(N); dots = new Array(N);
    for (const L of lanes.values()) for (const l of L) {
      if (l.thru) { // centred on the line where a name of this lane would sit
        const yb = l.q.y + (l.up ? -10 : 10 + l.f * 0.85);
        thruTag(gt, l.thru.k, l.thru.i, l.x, yb - l.f * 0.36, "start", l.f);
        continue;
      }
      const t = el("text", { class: "lb sn" + (l.q.i < 0 ? " jn" : "") + (hide.has(l) ? " minor" : ""), x: l.x.toFixed(1), y: (l.q.y + (l.up ? -10 : 10 + l.f * 0.85)).toFixed(1) }, gl);
      t.style.fontSize = l.f.toFixed(1) + "px";
      t.textContent = l.name;
      if (l.q.i >= 0) labels[l.q.i] = t;
    }
    for (const q of place) {
      if (q.i >= 0) dots[q.i] = el("circle", { class: "dot", cx: q.x, cy: q.y, r: 5 }, gd);
      else el("circle", { class: "jn", cx: q.x, cy: q.y, r: 4 }, gd);
    }
    marker = el("g", { class: "marker sn" }, map);
    el("circle", { cx: 0, cy: 0, r: 9 }, marker);
    el("rect", { x: -7.5, y: -7.5, width: 15, height: 15, rx: 4 }, marker);
    for (const q of place) {
      const i = q.i >= 0 ? q.i : -1 - q.i;
      const h = el("circle", { class: "hit", cx: q.x, cy: q.y, r: Math.min(18, sp / 2, p / 2) }, map);
      el("title", {}, h).textContent = `${S[i].ja} ${S[i].en}`;
      h.addEventListener("click", () => goManual(i));
    }
  }

  // ── list + segment bar ────────────────────
  const listEl = $("list"), segBar = $("segs");
  const rows = [], cells = [];
  function buildList() {
    segBar.style.gridTemplateColumns = `repeat(${N}, 1fr)`;
    listEl.style.setProperty("--rows", Math.ceil(N / 2));
    S.forEach((s, i) => {
      const li = document.createElement("li");
      const st = document.createElement("button");
      st.type = "button"; st.className = "st";
      st.innerHTML = `<span class="chk" aria-hidden="true"></span><span class="nm${[...s.ja].length > 5 ? " long" : ""}">${s.ja}</span><span class="no">${numOf(s).join("")}</span>`;
      st.addEventListener("click", () => goManual(i));
      li.append(st);
      listEl.appendChild(li);
      rows.push({ li, st });
      cells.push(segBar.appendChild(document.createElement("i")));
    });
  }

  // ── rendering ─────────────────────────────
  const spans = (text) => [...text].map((c) => c === " " || c === "-" ? '<span class="gap"></span>' : `<span>${c}</span>`).join("");

  const hereHash = (s) => new URLSearchParams({ at: s.ja, lat: s.lat, lon: s.lon }).toString();
  // Shinkansen: the panel names them just 新幹線 (the line goes underneath). Only the two Shinkansen with a page here,
  // 東海道・山陽 (SKT) and 東北・北海道 (SKH), get a chip, one each, linking to their page; the Shinkansen lines taken off
  // the site (SKY SKA SKJ SKR SKK SKN) are left off the panel.
  function chips(s) {
    const out = [];
    for (const k of s.tr) {
      const l = window.LINES[k];
      if (!l || l.kind !== "sk") { out.push(l && { ...l, k }); continue; }
      if (l.page) out.push({ ...l, k, ja: "新幹線", en: l.en.replace(/ Shinkansen$/, ""), tip: l.ja });
    }
    // lines with their own page (the coloured, clickable chips) go first, keeping the order within each group
    return [...out.filter((l) => l && l.page), ...out.filter((l) => !(l && l.page))];
  }
  // a line's symbol: JR square, subway ring, private railway tile, or the Shinkansen nose
  function icHTML(l, c) {
    return l.kind === "sk"
      ? `<span class="ic sk" style="--c:${c}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 15c0-5 5-9 12-9h6v9a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zm9-6.5c-2.6.4-4.6 1.6-5.8 3.5H12zm2 0V12h5V8.5z"/></svg></span>`
      : `<span class="ic ${l.kind}" style="--c:${c}">${l.code}</span>`;
  }
  function linesHTML(s) {
    const cs = chips(s);
    if (!cs.length) return '<span class="none">乗換なし · No transfers</span>';
    return cs.map((l) => {
      // lines without a page on this site are drawn in neutral grey (CSS .line.off) so the coloured chips are the clickable ones
      const c = l.page ? l.color : "var(--off)";
      const inner = `${icHTML(l, c)}<span class="tx"><b${[...l.ja].length > 6 ? ' class="long"' : ""}>${l.ja}</b><small>${l.en}</small></span>`;
      // lines that have their own page on this site link to it
      // (opening at this same station there: see `arrival`)
      return l.page ? `<a class="line link" data-k="${l.k}" href="${l.page}#${hereHash(s)}" title="${l.tip || l.ja}の${s.ja}駅へ">${inner}</a>` : `<div class="line off" title="${l.ja}（ページなし / no page yet）">${inner}</div>`;
    }).join("");
  }

  // Phones: the transfer lines run as a strip that slides right → left and loops forever. It is a real
  // horizontal scroller, so a finger (or a mouse drag) can slide it too: the auto slide pauses while it's
  // touched and picks up again a few seconds after the last swipe, from wherever it was left.
  // Desktop: a grid whose height is fixed to the busiest station, so nothing below moves.
  // Desktop = the one-screen layout; everything else gets the phone layout.
  const deskMQ = matchMedia("(min-width: 900px) and (orientation: landscape) and (min-height: 540px)");
  const phoneMQ = { get matches() { return !deskMQ.matches; }, addEventListener: (t, f) => deskMQ.addEventListener(t, f) };
  const calmMQ = matchMedia("(prefers-reduced-motion: reduce)");
  const SPEED = 38; // px per second
  const RESUME_MS = 2500; // auto slide waits this long after the last touch / swipe
  // marquee state: three identical copies, the view stays inside the middle one, and moving by exactly one
  // copy's width (setW) shows the same pixels, so the jump back is invisible in both directions
  const mq = { on: false, setW: 0, pos: 0, set: 0, held: false, idleAt: 0, last: 0, raf: 0 };
  function mqPut(box, x) { box.scrollLeft = x; mq.pos = x; mq.set = box.scrollLeft; }
  function mqWrap(box) {
    let x = box.scrollLeft;
    while (x >= 2 * mq.setW) x -= mq.setW;
    while (x < mq.setW) x += mq.setW;
    mqPut(box, x);
  }
  function mqFrame(t) {
    mq.raf = 0;
    if (!mq.on) return;
    const box = $("lines"), dt = mq.last ? Math.min(100, t - mq.last) : 0;
    mq.last = t;
    if (mq.held || t < mq.idleAt) { mq.raf = requestAnimationFrame(mqFrame); return; }
    if (mq.idleAt) { mq.idleAt = 0; mqWrap(box); } // just resumed: carry on from where the swipe left it
    let x = mq.pos + SPEED * dt / 1000;
    if (x >= 2 * mq.setW) x -= mq.setW;
    mqPut(box, x);
    mq.raf = requestAnimationFrame(mqFrame);
  }
  function mqHold() { if (mq.on) { mq.held = true; mq.idleAt = Infinity; } }
  function mqRelease() { if (mq.on) { mq.held = false; mq.idleAt = performance.now() + RESUME_MS; } }
  function renderLines() {
    const box = $("lines"), s = S[cur];
    box.classList.remove("marquee");
    mq.on = false; mq.held = false; mq.idleAt = 0; mq.last = 0;
    if (!phoneMQ.matches) { box.innerHTML = linesHTML(s); fixLinesHeight(); return; }
    box.style.minHeight = ""; lastLinesW = 0;
    const one = linesHTML(s);
    box.innerHTML = `<div class="track">${one}</div>`;
    box.scrollLeft = 0;
    const setW = box.firstElementChild.scrollWidth;
    if (!chips(s).length || calmMQ.matches || setW <= box.clientWidth - 24) return;
    const dup = `<div class="dup" aria-hidden="true">${one.replace(/<a /g, '<a tabindex="-1" ')}</div>`;
    box.innerHTML = `<div class="track">${dup}${one}${dup}</div>`;
    box.classList.add("marquee");
    mq.setW = box.firstElementChild.scrollWidth / 3; // the copies lose the first one's left padding
    mq.on = true;
    mqPut(box, mq.setW);
    if (!mq.raf) mq.raf = requestAnimationFrame(mqFrame);
  }
  {
    const box = $("lines");
    // a scroll that isn't the one this code just made is the person swiping (or its momentum): wait for it
    box.addEventListener("scroll", () => {
      if (mq.on && Math.abs(box.scrollLeft - mq.set) > 1 && !mq.held) mq.idleAt = performance.now() + RESUME_MS;
    }, { passive: true });
    box.addEventListener("touchstart", mqHold, { passive: true });
    box.addEventListener("touchend", mqRelease, { passive: true });
    box.addEventListener("touchcancel", mqRelease, { passive: true });
    box.addEventListener("wheel", () => { if (mq.on) mq.idleAt = performance.now() + RESUME_MS; }, { passive: true });
    // mouse: drag the strip; a drag doesn't count as a click on the chip it started on
    let drag = null;
    box.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0 || !mq.on) return;
      drag = { x: e.clientX, left: box.scrollLeft, moved: false, id: e.pointerId };
      mqHold();
    });
    box.addEventListener("pointermove", (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) > 6) { drag.moved = true; box.setPointerCapture(e.pointerId); box.classList.add("dragging"); }
      if (drag.moved) box.scrollLeft = drag.left - dx;
    });
    const endDrag = () => {
      if (!drag) return;
      const moved = drag.moved;
      drag = null;
      box.classList.remove("dragging");
      mqRelease();
      if (!moved) return;
      // the click that follows this pointerup (if any) comes in the same task, so the guard only lives that long
      const eat = (e) => { e.preventDefault(); e.stopPropagation(); };
      addEventListener("click", eat, { capture: true, once: true });
      setTimeout(() => removeEventListener("click", eat, true), 0);
    };
    box.addEventListener("pointerup", endDrag);
    box.addEventListener("pointercancel", endDrag);
    box.addEventListener("dragstart", (e) => e.preventDefault()); // links and images would start a native drag
  }
  let lastLinesW = 0;
  function fixLinesHeight() {
    const box = $("lines"), w = box.clientWidth;
    if (!w || w === lastLinesW) return;
    lastLinesW = w;
    const keep = box.innerHTML;
    box.style.minHeight = "0px";
    let max = 0;
    for (const s of S) { box.innerHTML = linesHTML(s); max = Math.max(max, box.offsetHeight); }
    box.innerHTML = keep;
    box.style.minHeight = max + "px";
  }
  
  // Station number as [prefix, digits]: `pre` replaces the line code (`pre: ""` keeps a bare number, like 札幌 01 on the
  // 函館本線 page), and `n: null` marks a station without a
  // number (鹿児島本線 south of 荒尾), which shows "—" on the sign and nothing in the list.
  function numOf(s) { return s.n == null ? ["", ""] : [s.pre ?? LINE.code, String(s.n).padStart(2, "0")]; }

  function renderSign(animate) {
    const s = S[cur];
    $("code").textContent = s.code;
    const [pre, no] = numOf(s);
    $("num").textContent = no || "—";
    $("num").previousElementSibling.textContent = pre; // e.g. "Mb" on 丸ノ内線's branch, "MM" past 横浜 on 東横線
    const ja = $("ja");
    ja.style.setProperty("--n", Math.max(2, [...s.ja].length));
    ja.innerHTML = spans(s.ja);
    $("en").innerHTML = spans(s.en.toUpperCase());
    renderLines();
    const nl = chips(s).length;
    $("lineCount").textContent = nl > 1 ? `${nl}路線` : "";
    $("melName").textContent = melLabel(s);
    $("annName").textContent = s.ann === false ? "—" : s.en;
    if (animate && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      $("sign").animate([{ opacity: 0.2, transform: "translateX(14px)" }, { opacity: 1, transform: "none" }],
        { duration: 320, easing: "cubic-bezier(.2,.8,.2,1)" });
    }
  }

  function renderState() {
    for (let i = 0; i < N; i++) {
      const v = visited.has(i), c = i === cur;
      dots[i].classList.toggle("v", v);
      labels[i].classList.toggle("v", v);
      labels[i].classList.toggle("cur", c);
      if (segs[i]) segs[i].classList.toggle("v", BR ? visited.has(trk(i + 1)) && visited.has(i + 1) : v && visited.has(nextOf(i)));
      rows[i].li.classList.toggle("v", v);
      rows[i].li.classList.toggle("cur", c);
      rows[i].st.setAttribute("aria-label", `${S[i].ja}${v ? "（訪問済み）" : ""}`);
      cells[i].className = (v ? "v " : "") + (c ? "cur" : "");
    }
    marker.style.transform = `translate(${P[cur][0]}px, ${P[cur][1]}px)`;
    const n = visited.size, pct = Math.round(n / N * 100);
    $("count").textContent = n;
    $("meter").style.width = pct + "%";
    $("pct").textContent = n === N ? `${LINE.ja} ${LINE.done || "全駅！"} 🎉` : `${LINE.ja} ${pct}%`;
    store.set(K_("visited"), [...visited]);
    store.set(K_("cur"), cur);
  }

  // Arriving at a station (by tap, arrow or auto ride) marks it visited.
  // Loops wrap around; lines stop at the two ends.
  const fix = (i) => LOOP ? (i + N) % N : Math.min(N - 1, Math.max(0, i));
  function select(i, play) {
    cur = fix(i);
    visited.add(cur);
    renderSign(true);
    renderState();
    if (play) playSeq(); else stopAudio();
  }

  // ── audio: departure melody, then the train announcement ──
  const player = new Audio();
  let tok = 0, part = null, chain = false, onDone = null, audioLocked = false;
  // Browsers block sound until the first tap: end this station quietly after a pause instead.
  function blocked(my) {
    if (my !== tok) return;
    const d = onDone;
    onDone = null; chain = false; tok++; setPart(null);
    if (d) autoTimer = setTimeout(d, 3200);
  }
  const unlock = () => { audioLocked = false; };
  document.addEventListener("pointerdown", unlock, true);
  document.addEventListener("keydown", unlock, true);
  // Melodies are shared by every line (many stations use the same tune): ../shared/melodies/<mel>.mp3
  const melUrl = (s) => melOf(s) ? withV(encodeURI(`../shared/melodies/${melOf(s)}.mp3`)) : "";
  // Announcement file: "train announcement/NN - <en>.mp3"; LINE.annNo can renumber (Yamanote's Tokyo is 31).
  const annUrl = (s) => s.ann === false ? "" : withV(encodeURI(`train announcement/${String(LINE.annNo ? LINE.annNo(s) : s.n).padStart(2, "0")} - ${s.en}.mp3`));

  // Each audio button fills from left to right as its clip plays.
  let progRaf = 0;
  const setProg = (id, v) => $(id).style.setProperty("--p", v);
  function updateProg() {
    if (!part) return;
    const d = player.duration;
    if (d && isFinite(d)) setProg(part === "mel" ? "pMel" : "pAnn", Math.min(1, player.currentTime / d));
  }
  // Smooth updates every frame, plus the audio's own timeupdate as a fallback when frames are throttled.
  player.addEventListener("timeupdate", updateProg);
  function trackProgress() {
    cancelAnimationFrame(progRaf);
    const step = () => { if (!part) return; updateProg(); progRaf = requestAnimationFrame(step); };
    progRaf = requestAnimationFrame(step);
  }
  function setPart(p) {
    // Moving from melody to announcement leaves the melody bar full; anything else resets both.
    if (p === "ann" && part === "mel") setProg("pMel", 1);
    else { setProg("pMel", 0); setProg("pAnn", 0); }
    part = p;
    $("pMel").classList.toggle("playing", p === "mel");
    $("pAnn").classList.toggle("playing", p === "ann");
    if (p) trackProgress(); else cancelAnimationFrame(progRaf);
  }
  function startPart(p) {
    const my = ++tok, s = S[cur];
    setPart(p);
    const src = p === "mel" ? melUrl(s) : annUrl(s);
    if (!src) { setTimeout(() => finishPart(my), 0); return; } // no recording for this station
    player.src = src;
    applyRate();
    const pr = player.play();
    if (pr) pr.catch((e) => {
      if (e && e.name === "AbortError") return;
      if (e && e.name === "NotAllowedError") { audioLocked = true; blocked(my); return; }
      finishPart(my);
    });
  }
  function finishPart(my) {
    if (my !== tok || !part) return;
    if (part === "mel" && chain) { chain = false; startPart("ann"); return; }
    const d = onDone;
    onDone = null; tok++; setPart(null);
    if (d) d();
  }
  player.addEventListener("ended", () => finishPart(tok));
  player.addEventListener("error", () => finishPart(tok));

  function stopAudio() {
    tok++; onDone = null; chain = false;
    player.pause();
    setPart(null);
  }
  // Plays this station's audio as the sound mode says. `melFirst` (the melody button) always starts
  // with the melody, and goes on to the announcement only in "both" mode.
  function playSeq(done, melFirst) {
    stopAudio();
    if (!soundOn) return;
    onDone = done || null;
    if (sndMode === "ann" && !melFirst) { startPart("ann"); return; }
    chain = sndMode === "both";
    startPart("mel");
  }
  function playAnnOnly() {
    stopAudio();
    if (!soundOn) return;
    startPart("ann");
  }

  // ── auto ride: rides station to station, waiting for each station's audio ──
  // Only the auto play (mode) button starts it; tapping a station, ◀ / ▶, a play button or any other
  // control never does. It stops by itself at the end of the line (a terminus in the riding direction;
  // the tour's end at station 0 on branched lines; back at the starting station after one lap on a loop).
  let autoOn = false, started = false;
  // 2x: audio plays at double speed and the pauses between stations are halved (auto mode only).
  const speed = () => (fast && autoOn ? 2 : 1);
  function applyRate() { player.defaultPlaybackRate = player.playbackRate = speed(); }
  function renderFast() {
    const b = $("fast");
    b.classList.toggle("on", fast);
    b.setAttribute("aria-pressed", fast);
  }
  function renderMode() {
    applyRate();
    const b = $("mode");
    b.classList.toggle("on", autoOn);
    b.setAttribute("aria-pressed", autoOn);
    if (!started) {
      b.classList.add("on");
      $("modeText").textContent = "▶ 出発進行";
      $("modeSub").textContent = "START · タップで自動運転";
      return;
    }
    $("modeText").textContent = autoOn ? "● 自動運転中" : "▶ 自動運転";
    $("modeSub").textContent = autoOn ? "AUTO · タップで手動" : "MANUAL · タップで自動";
  }
  function autoWait() {
    clearTimeout(autoTimer);
    if (soundOn && !audioLocked) playSeq(() => { autoTimer = setTimeout(autoStep, 700 / speed()); });
    else { stopAudio(); autoTimer = setTimeout(autoStep, 3200 / speed()); }
  }
  // Branched lines ride along the track: ▶ goes on toward the end of the current leg, ◀ goes back
  // (from a branch's first station to its junction). Auto mode follows TOUR: out along the main line,
  // back to the junction, out along the branch, back to the junction and home again.
  const stepTo = (i, d) => d > 0 ? (i + 1 < N && !isBr(i + 1) ? i + 1 : i) : (i > 0 ? trk(i) : i);
  let TOUR = null, tourAt = 0;
  if (BR) {
    const legs = [];
    let start = 0;
    for (let i = 0; i < N; i++) if (i === N - 1 || isBr(i + 1)) { legs.push([start, i]); start = i + 1; }
    TOUR = [];
    for (let k = 0; k <= legs[0][1]; k++) TOUR.push(k); // main line out
    for (let k = legs[0][1] - 1; k >= 0; k--) TOUR.push(k); // and back, branching off at each junction on the way
    // A branch can start on another branch (北陸 from 高崎 on the 上越 branch of the Shinkansen page): it waits
    // until the branch holding its junction is in the tour, then goes in at that junction's last visit.
    let todo = legs.slice(1).reverse();
    while (todo.length) {
      const later = [];
      for (const [a, b] of todo) {
        const j = S[a].from, at = TOUR.lastIndexOf(j);
        if (at < 0) { later.push([a, b]); continue; }
        const side = [];
        for (let k = a; k <= b; k++) side.push(k);
        for (let k = b - 1; k >= a; k--) side.push(k);
        side.push(j);
        TOUR.splice(at + 1, 0, ...side);
      }
      if (later.length === todo.length) break; // junction never reached (bad data): leave those legs out
      todo = later;
    }
    TOUR.pop(); // the tour ends at station 0 and starts again from it
  }
  let autoFrom = 0, autoMoves = 0; // where this ride started, and how many stations it has moved
  function endRide() { stopAuto(); stopAudio(); }
  function autoStep() {
    if (!autoOn) return;
    if (TOUR) {
      if (TOUR[tourAt] !== cur) tourAt = Math.max(0, TOUR.indexOf(cur));
      if (autoMoves > 0 && tourAt === 0) { endRide(); return; } // back at station 0: the tour is done
      autoMoves++;
      tourAt = (tourAt + 1) % TOUR.length;
      const to = TOUR[tourAt];
      dir = to === trk(cur) ? -1 : 1;
      select(to, false);
      autoWait();
      return;
    }
    if (LOOP ? autoMoves > 0 && cur === autoFrom : cur + dir < 0 || cur + dir > N - 1) { endRide(); return; }
    autoMoves++;
    select(cur + dir, false);
    autoWait();
  }
  function startAuto() {
    started = true; audioLocked = false;
    autoFrom = cur; autoMoves = 0;
    // Starting at a terminus that faces off the end of the line: ride the other way.
    if (!LOOP && !TOUR && (cur + dir < 0 || cur + dir > N - 1)) dir = -dir;
    autoOn = true; renderMode();
    visited.add(cur); renderState();
    autoWait();
  }
  function stopAuto() {
    if (!autoOn) return;
    autoOn = false; clearTimeout(autoTimer); autoTimer = null; onDone = null;
    renderMode();
  }
  // Moving by hand (station tap, ◀ / ▶) plays that station and switches auto mode off.
  function goManual(i) {
    stopAuto(); select(i, true);
  }

  // ── wiring ────────────────────────────────
  function renderSound() {
    const b = $("sound");
    b.setAttribute("aria-pressed", soundOn);
    b.textContent = soundOn ? "♪ 音 ON" : "♪ 音 OFF";
  }
  function setSound(on) {
    soundOn = on; store.set(K_("sound"), soundOn); renderSound();
    if (!on) stopAudio();
    if (autoOn) autoWait();
  }
  $("sound").addEventListener("click", () => setSound(!soundOn));
  // Sound mode button, built here so every line page gets it next to ♪ 音.
  const SND_LABEL = { both: "♫ メロ+放送", mel: "♪ メロのみ", ann: "◉ 放送のみ" };
  const SND_TITLE = {
    both: "発車メロディと車内放送を両方再生  Plays melody + announcement (tap to change)",
    mel: "発車メロディのみ再生  Plays melody only (tap to change)",
    ann: "車内放送のみ再生  Plays announcement only (tap to change)"
  };
  const sndBtn = document.createElement("button");
  sndBtn.id = "sndMode"; sndBtn.className = "pill"; sndBtn.type = "button";
  {
    const sb = $("sound");
    let box = sb.parentElement;
    if (!box.classList.contains("pills")) {
      box = document.createElement("div"); box.className = "pills";
      sb.replaceWith(box); box.appendChild(sb);
    }
    box.insertBefore(sndBtn, sb);
  }
  function renderSndMode() {
    sndBtn.textContent = SND_LABEL[sndMode];
    sndBtn.title = SND_TITLE[sndMode];
    sndBtn.setAttribute("aria-label", SND_TITLE[sndMode]);
  }
  renderSndMode();
  sndBtn.addEventListener("click", () => {
    sndMode = SND_MODES[(SND_MODES.indexOf(sndMode) + 1) % SND_MODES.length];
    store.set("sndMode", sndMode); renderSndMode();
    // A melody still playing goes on to the announcement only in "both" mode.
    if (part === "mel") chain = sndMode === "both";
  });
  const era = $("era");
  if (era && S.some((s) => s.old)) {
    era.hidden = false;
    const renderEra = () => { era.setAttribute("aria-pressed", swap); era.textContent = swap ? "⇄ 別メロ ON" : "⇄ 別メロ"; };
    renderEra();
    era.addEventListener("click", () => {
      swap = !swap; store.set(K_("swap"), swap); renderEra();
      $("melName").textContent = melLabel(S[cur]);
      if (part === "mel") { stopAudio(); }
    });
  }
  $("pMel").addEventListener("click", () => {
    if (part === "mel") { stopAuto(); stopAudio(); return; }
    stopAuto(); if (!soundOn) setSound(true); playSeq(null, true);
  });
  $("pAnn").addEventListener("click", () => {
    if (part === "ann") { stopAuto(); stopAudio(); return; }
    stopAuto(); if (!soundOn) setSound(true); playAnnOnly();
  });
  const go = (d) => { dir = d; goManual(BR ? stepTo(cur, d) : cur + d); };
  $("prev").addEventListener("click", () => go(-1));
  $("next").addEventListener("click", () => go(1));
  $("mode").addEventListener("click", () => {
    if (autoOn) { stopAuto(); stopAudio(); } else startAuto();
  });
  $("fast").addEventListener("click", () => {
    fast = !fast; store.set(K_("fast"), fast);
    renderFast(); applyRate();
  });
  $("reset").addEventListener("click", () => {
    if (visited.size && !confirm("訪問の記録をリセットしますか？\nReset all visited stations?")) return;
    visited.clear(); visited.add(cur); renderState();
  });
  document.addEventListener("keydown", (e) => {
    if (e.target.closest && e.target.closest("button") && (e.key === " " || e.key === "Enter")) return;
    if (e.key === "ArrowRight") go(1);
    else if (e.key === "ArrowLeft") go(-1);
    else if (e.key === " ") { e.preventDefault(); $("mode").click(); }
  });

  // "fit" maps pick their orientation from the shape of the box they sit in.
  const wrap = map.parentElement;
  const wantOrient = () => MC.type !== "fit" ? "geo" : SNAKE_OK && phoneMQ.matches ? "s"
    : (wrap.clientWidth > wrap.clientHeight * 1.05 ? "h" : "v");
  buildMap(wantOrient());
  if (MC.type === "fit") {
    // the snake is drawn in real pixels, so it is redrawn when its box changes size (small height changes,
    // such as the transfer strip growing at a busy station, just scale it so the marker keeps gliding)
    let sized = [wrap.clientWidth, wrap.clientHeight];
    const refit = () => {
      const o = wantOrient(), sz = [wrap.clientWidth, wrap.clientHeight];
      const moved = o === "s" && (Math.abs(sz[0] - sized[0]) > 2 || Math.abs(sz[1] - sized[1]) > 24);
      if (o !== ORIENT || moved) { sized = sz; buildMap(o); renderState(); }
    };
    new ResizeObserver(refit).observe(wrap);
    deskMQ.addEventListener("change", refit);
  }
  buildList();
  renderSound();
  renderSign(false);
  let linesW = $("lines").clientWidth;
  new ResizeObserver(() => {
    const w = $("lines").clientWidth;
    if (w !== linesW) { linesW = w; lastLinesW = 0; renderLines(); }
  }).observe($("lines"));
  phoneMQ.addEventListener("change", renderLines);
  calmMQ.addEventListener("change", renderLines);
  if (document.fonts) document.fonts.ready.then(() => { lastLinesW = 0; renderLines(); });
  renderState();

  // Phone pages: the swipe between the two pages drives --t (0 = page 1, 1 = page 2) on every scroll frame,
  // and each page's pieces carry their order in --i so they move one after another.
  document.querySelectorAll(".page").forEach((pg) => {
    [...pg.children].forEach((el, k) => el.style.setProperty("--i", k));
  });
  const p1 = document.querySelector(".p1"), root = document.documentElement, scroller = document.querySelector(".app");
  let tFrame = 0;
  const setT = () => {
    tFrame = 0;
    const h = p1 && p1.offsetHeight;
    root.style.setProperty("--t", h ? Math.min(1, Math.max(0, (scroller.scrollTop || scrollY) / h)).toFixed(3) : 0);
  };
  const onScroll = () => { if (!tFrame) tFrame = requestAnimationFrame(setT); };
  addEventListener("scroll", onScroll, { passive: true });
  scroller.addEventListener("scroll", onScroll, { passive: true }); // phones: the pages scroll inside .app
  addEventListener("resize", setT);
  setT();

  renderFast();
  renderMode();
})();
