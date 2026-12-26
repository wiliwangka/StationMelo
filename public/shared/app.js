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
  // The rules that don't touch the page (the track, auto mode, chips, numbers, file names) are in core.js.
  const Core = window.TrainCore;
  // The track: loops (LOOP), "6"-shaped lines (TO, the station the last one joins back to, as 大江戸線's 都庁前) and
  // branches (BR, used by 丸ノ内線: a station with `from: <index>` starts one). trk(i) is the station the track
  // reaches i from; see route() in core.js.
  const R = Core.route(S, LINE);
  const { LOOP, LB, M, TO, BR, nextOf, isBr, trk } = R;
  // this page, named the way transfer links name pages ("../chuo-line/"), so no link leads back to it
  const HERE = Core.pageOf(location.pathname);
  // the station number sign takes this line's own shape: a ring for the subways (Tokyo Metro, Toei and the other
  // cities' subways), a rounded square for JR and the private railways. `LINE.badge: "ring" | "jr" | "fill"` overrides it.
  {
    const own = Object.values(window.LINES).find((l) => l.page === HERE);
    const b = document.querySelector(".badge");
    if (b) b.classList.add("b-" + (LINE.badge || (own && own.kind) || "jr"));
  }
  // `thru: [keys]` (opt-in, on an end station): lines in window.LINES that the trains run on onto past this end
  // (直通 / shared track). The map draws a dotted line past the end for each, labelled with that line's name and
  // linked to its page (opening at this station). nb is the station the line reaches the end from.
  const THRU = Core.thru(S, R, window.LINES);
  const textW = (t, f) => [...t].reduce((w, ch) => w + (ch.charCodeAt(0) > 0x2e7f ? 1 : 0.6), 0) * f;
  // Map drawing size (William, 2026-12-16: "it's hard to see, make it thicker"): MAP_MS scales the track, dots,
  // marker and tap targets, MAP_LS the station names, MAP_IS the landmark pictograms and their names, from the
  // sizes they were tuned at (track 7, dot r 5.5, name 17, pictogram 28 / name 11 map units). styles.css reads them
  // as --ms / --ls / --is; mapSizes() sets them so the layout's spacing follows. Add ?debug to a line page's address
  // for sliders that change them live (debugSizes below); the values picked there are kept in this browser only.
  // Each view has its own sizes, picked by William with those sliders (2026-12-16): desktop or phone, whole line or
  // zoomed in. buildMap() applies the set for the view it draws.
  const MAP_SIZE_DEFAULT = {
    "desk-whole": { ms: 1, ls: 1, is: 1 },
    "desk-zoom": { ms: 1.4, ls: 1.1, is: 1.35 },
    "phone-whole": { ms: 1.5, ls: 1.3, is: 1.3 },
    "phone-zoom": { ms: 1.15, ls: 1.3, is: 1.3 }
  };
  const DEBUG_SIZES = new URLSearchParams(location.search).has("debug");
  let dbgSizes = {};
  if (DEBUG_SIZES) try { dbgSizes = JSON.parse(localStorage.getItem("debugMapSizes2") || "{}") || {}; } catch (e) { /* ignore */ }
  const sizeView = (zoomed) => `${deskMQ.matches ? "desk" : "phone"}-${zoomed ? "zoom" : "whole"}`;
  const sizesFor = (view) => ({ ...MAP_SIZE_DEFAULT[view], ...dbgSizes[view] });
  let MAP_MS = 1, MAP_LS = 1, MAP_IS = 1, DOT_R, LB_GAP, LB_DROP, MAP_VIEW = "";
  function mapSizes(v) {
    ({ ms: MAP_MS, ls: MAP_LS, is: MAP_IS } = v);
    DOT_R = 5.5 * MAP_MS; LB_GAP = 15 * MAP_MS; LB_DROP = 6 * MAP_LS;
    for (const k of ["ms", "ls", "is"]) document.documentElement.style.setProperty("--" + k, v[k]);
  }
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
    const h = Core.parseHere(location.hash);
    if (!h) return null;
    try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { /* ignore */ }
    const i = window.findStation ? window.findStation(S, h.at, h.lat, h.lon) : -1;
    if (i < 0) return null;
    cur = i; visited.add(i);
    return true;
  })();
  // A #at= link to this same page (a shared link, or one typed into the address bar) only changes the hash, so the
  // page doesn't load again: go to that station the same way.
  addEventListener("hashchange", () => {
    const h = Core.parseHere(location.hash);
    if (!h) return;
    try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { /* ignore */ }
    const i = window.findStation ? window.findStation(S, h.at, h.lat, h.lon) : -1;
    if (i >= 0 && i !== cur) { stopAuto(); select(i, false); }
  });
  // Share links (?st=<station>): the address always names the station on screen, so copying or sharing it
  // opens the same station for whoever follows it. The station is its English name as a slug ("ueno",
  // "nishi-nippori"); a Japanese name works too. A link beats the station saved for this tab.
  const slug = (t) => String(t || "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const shared = (() => {
    const q = new URLSearchParams(location.search).get("st");
    if (!q) return null;
    let i = S.findIndex((s) => slug(s.en) === slug(q));
    if (i < 0 && window.findStation) i = window.findStation(S, q, NaN, NaN);
    if (i < 0) return null;
    cur = i; visited.add(i);
    return true;
  })();
  // A ride planned with the home page's route finder (乗換案内). sessionStorage "trip" holds its legs, one per line
  // page: { d: page folder, s: station indexes on that page in riding order, at: { ja, lat, lon } of its first
  // station }, and `back`, the route's address on the home page. A page opened with ?trip=<k> rides leg k by itself,
  // from its first station to its last, then walks through the transfer gate to the next leg's page, and says 到着 at
  // the end. The ?trip in the address is used once (a reload or a shared link doesn't start the ride again).
  const TRIP_KEY = "trip";
  let trip = (() => {
    const q = new URLSearchParams(location.search).get("trip");
    if (q == null) return null;
    try { const u = new URL(location.href); u.searchParams.delete("trip"); history.replaceState(null, "", u.pathname + u.search + u.hash); } catch (e) { /* ignore */ }
    let t = null;
    try { t = JSON.parse(sessionStorage.getItem(TRIP_KEY)); } catch (e) { /* none */ }
    const leg = t && Array.isArray(t.legs) && t.legs[+q];
    if (!leg || `../${leg.d}/` !== HERE || !Array.isArray(leg.s) || leg.s.length < 2 ||
      !leg.s.every((i) => Number.isInteger(i) && i >= 0 && i < N)) return null;
    t.k = +q; t.pos = 0;
    return t;
  })();
  if (trip) { cur = trip.legs[trip.k].s[0]; visited.add(cur); }
  // The station the page opens at counts as visited, like every station the dot has been to, whether or not its
  // sound was played (William, 2026-12-18).
  visited.add(cur);
  // the way (◀ -1 / ▶ 1) from station a to the next station b, the way the arrows and the ride view count it
  const dirTo = (a, b) => BR ? (b === trk(a) ? -1 : 1)
    : LOOP ? (b === (a + 1) % N ? 1 : -1)
    : TO != null && a === N - 1 && b === TO ? 1
    : TO != null && a === TO && b === N - 1 ? -1
    : b > a ? 1 : -1;
  const stationUrl = (i) => {
    const u = new URL(location.href);
    u.hash = "";
    u.searchParams.set("st", slug(S[i].en));
    return u.href;
  };
  let urlAt = -1;
  function syncUrl() {
    if (urlAt === cur) return;
    urlAt = cur;
    try { history.replaceState(history.state, "", stationUrl(cur)); } catch (e) { /* ignore */ }
  }
  // Sound is on unless the sound-mode pill is at 音 OFF (sndMode "off", set further down). The transfer gate's ピッ
  // plays whatever the mode: William, 2026-12-15.
  let soundOn = true;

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
  // The ピッ's audio context. Starting one can take a few frames, so it is made when a finger or the mouse goes
  // down on a transfer link, ahead of the click that starts the walk.
  const xfAC = () => {
    const AC = window.AudioContext || window.webkitAudioContext;
    return xfAC.ac || (xfAC.ac = new AC());
  };
  // The same ピッ as a tiny WAV, for when the audio context can't start: a walk nobody tapped for (a route-finder trip
  // walks through the gate by itself, William, 2026-12-14) has no tap to wake the context with, so the beep plays on
  // the page's audio player instead, which the browser already lets play (it has been playing the melodies).
  const xfWav = () => xfWav.url || (xfWav.url = (() => {
    const rate = 22050, n = Math.round(rate * 0.13), buf = new DataView(new ArrayBuffer(44 + n * 2));
    const str = (o, t) => { for (let i = 0; i < t.length; i++) buf.setUint8(o + i, t.charCodeAt(i)); };
    str(0, "RIFF"); buf.setUint32(4, 36 + n * 2, true); str(8, "WAVEfmt "); buf.setUint32(16, 16, true);
    buf.setUint16(20, 1, true); buf.setUint16(22, 1, true); buf.setUint32(24, rate, true); buf.setUint32(28, rate * 2, true);
    buf.setUint16(32, 2, true); buf.setUint16(34, 16, true); str(36, "data"); buf.setUint32(40, n * 2, true);
    for (let i = 0; i < n; i++) {
      const t = i / rate, env = t < 0.008 ? t / 0.008 : t < 0.085 ? 1 : t < 0.11 ? 1 - (t - 0.085) / 0.025 : 0;
      buf.setInt16(44 + i * 2, Math.round(Math.sin(2 * Math.PI * 2350 * t) * env * 0.12 * 32767), true);
    }
    let bin = "";
    const u8 = new Uint8Array(buf.buffer);
    for (let i = 0; i < u8.length; i++) bin += String.fromCharCode(u8[i]);
    return "data:audio/wav;base64," + btoa(bin);
  })());
  // a soft IC-card ピッ, made on the spot (no file to load)
  function xfBeep(when) {
    try {
      const ac = xfAC();
      if (ac.state === "suspended") ac.resume();
      if (ac.state !== "running") throw new Error("audio context asleep");
      const t = ac.currentTime + when / 1000, o = ac.createOscillator(), g = ac.createGain();
      o.type = "sine"; o.frequency.value = 2350;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.12, t + 0.008);
      g.gain.setValueAtTime(0.12, t + 0.085);
      g.gain.linearRampToValueAtTime(0, t + 0.11);
      o.connect(g).connect(ac.destination);
      o.start(t); o.stop(t + 0.13);
    } catch (e) {
      // no running audio context: the audio player plays it (stopAudio has already stopped the station's sound)
      setTimeout(() => {
        try { tok++; player.src = xfWav(); player.playbackRate = 1; const pr = player.play(); if (pr) pr.catch(() => { /* silent */ }); } catch (err) { /* silent */ }
      }, when);
    }
  }
  // The gate (see .xf-gate in styles.css): a flat, top-down close-up of the tap panel on top of the ticket gate's
  // cabinet, as you see it when you tap: the IC専用 plate, the little display, the ✕ / ↑ lamp and the IC reader. A generic
  // transit IC card (not any real card's design) comes in from your hand and taps, ピッ: the reader goes green and
  // rings, the display shows the fare and balance and the lamp turns to ↑; the card goes back to your hand and
  // you're through. The card is a layer of its own (.xf-card), so moving it never redraws the gate.
  const XF_SCENE = (() => {
    const W = 232; // the cabinet
    const RD = { x: 72, y: 140, w: 132, h: 108 }, rcx = RD.x + RD.w / 2, rcy = RD.y + RD.h / 2; // the reader (the card's boxes in styles.css use these numbers)
    const VB = 'viewBox="-12 0 256 292"';
        // the cabinet's top (steel rim, yellow edge lines, dark panel) fades out above and below the tap panel
    const mark = `<g class="mark" transform="translate(${rcx} ${rcy}) scale(1.7)"><rect x="-13" y="-6.5" width="15" height="13" rx="3"/><text x="-5.5" y="3.6" text-anchor="middle">IC</text>
      <path d="M5 -4 q3 4 0 8 M9 -6.5 q5 6.5 0 13"/></g>`;
    const face = (c) => `<rect class="${c}" x="${RD.x + 10}" y="${RD.y + 10}" width="${RD.w - 20}" height="${RD.h - 20}" rx="15"/>`;
    // Three layers: the cabinet, which never changes, then the panel before the tap and after it. At the ピッ the
    // after layer replaces the before one in a single step of opacity, which the compositor does on its own:
    // nothing in the SVGs is restyled or painted again while the tap plays.
    const scene = `<svg class="scene" ${VB}>
    <defs><linearGradient id="xfFadeG" gradientUnits="userSpaceOnUse" x1="0" y1="-30" x2="0" y2="300">
      <stop offset="0" stop-color="#000"/><stop offset=".1" stop-color="#fff"/><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
      <mask id="xfFade" maskUnits="userSpaceOnUse" x="-100" y="-200" width="500" height="700"><rect x="-100" y="-200" width="500" height="700" fill="url(#xfFadeG)"/></mask></defs>
    <g mask="url(#xfFade)"><rect class="crim" x="0" y="-200" width="${W}" height="700"/>
      <rect class="cstripe" x="4" y="-200" width="5" height="700"/><rect class="cstripe" x="${W - 9}" y="-200" width="5" height="700"/>
      <rect class="cpanel" x="20" y="-200" width="${W - 40}" height="700"/></g>
    <text class="lbl" x="${rcx}" y="26">IC専用</text>
    <rect class="bez" x="64" y="44" width="148" height="66" rx="9"/>
    <rect class="lw" x="28" y="179" width="32" height="32" rx="7"/>
  </svg><svg class="xf-pn b" ${VB}>
    <rect class="scr" x="70" y="50" width="136" height="54" rx="5"/>
    <g class="before"><text x="138" y="73">ICカードを</text><text x="138" y="92">タッチしてください</text></g>
    <path class="no" d="M37 188 l14 14 m0 -14 l-14 14"/>
    <rect class="bez" x="${RD.x}" y="${RD.y}" width="${RD.w}" height="${RD.h}" rx="22"/>
    ${face("rd")}${mark}
  </svg><svg class="xf-pn a" ${VB}>
    <rect class="scr" x="70" y="50" width="136" height="54" rx="5"/>
    <g class="after"><text class="k" x="80" y="74">IC運賃</text><text class="v" x="196" y="74">178円</text>
      <text class="k" x="80" y="95">残額</text><text class="v" x="196" y="95">1,842円</text></g>
    <path class="ok" d="M44 184 l11 12 h-6.5 v10 h-9 v-10 h-6.5Z"/>
    ${face("rd")}${mark}
  </svg>`;
    // The card, its shadow, the flash and the ring are HTML boxes over the panel, placed in its units (--u, see
    // .xf-stage), so they only ever move by transform and fade by opacity: the compositor runs them on its own and
    // nothing is laid out or painted again while they move, which keeps the tap smooth on slow phones. (Moving
    // them inside the SVG laid the SVG, its text included, out again every frame.)
    const card = `<div class="xf-card"><i class="flash"></i><i class="csh"></i><i class="rings"><i class="ring"></i></i>
    <i class="fly"><svg viewBox="-56 -35 112 70">
      <rect class="cbody" x="-56" y="-35" width="112" height="70" rx="8"/>
      <path class="cband" d="M-56 12 L56 -16 V0 L-56 28Z"/>
      <rect class="cchip" x="-45" y="-26" width="24" height="17" rx="4"/><text class="ct" x="-33" y="-13" text-anchor="middle">IC</text>
      <path class="cw" d="M-15 -23 q5 5 0 11 M-9 -27 q9 9 0 19"/>
      <text class="cn" x="47" y="27" text-anchor="end">TRANSIT IC</text>
      <rect class="cline" x="-56" y="-35" width="112" height="70" rx="8"/>
    </svg></i></div>`;
    return `<div class="xf-stage">${scene}${card}</div>`;
  })();
  function xfGo(a, e) {
    const href = a.getAttribute("href"), l = window.LINES[a.getAttribute("data-k")];
    if (!href || !l || xfCalm() || document.querySelector(".xfer")) return;
    e.preventDefault();
    xfWalk(href, a.getAttribute("data-k"));
  }
  // the walk itself, to `href` on line `key` of window.LINES (a transfer chip, or the next leg of a trip)
  function xfWalk(href, key) {
    const l = window.LINES[key];
    const s = S[cur], light = xfLight(l.color);
    const sk = l.kind === "sk";
    const name = sk ? "新幹線" : l.ja, en = sk ? l.en.replace(/ Shinkansen$/, "") : l.en;
    try { sessionStorage.setItem(XF_KEY, JSON.stringify({ k: key, ja: name, en, at: s.ja, t: Date.now() })); } catch (err) { /* private mode */ }
    // fetch the next page while the walk plays
    const pf = document.createElement("link"); pf.rel = "prefetch"; pf.href = href.split("#")[0]; document.head.appendChild(pf);
    stopAuto(); stopAudio();
    const ov = document.createElement("div");
    ov.className = "xfer out" + (light ? " light" : "");
    ov.style.setProperty("--c", l.color);
    ov.style.setProperty("--cl", xfLift(l.color));
    ov.setAttribute("role", "status");
    ov.innerHTML = `
      <div class="xf-walk">
        <div class="xf-sign"><i class="xf-wire l"></i><i class="xf-wire r"></i>
          <div class="xf-board">
            <div class="xf-top"><span>のりかえ</span><span>Transfer</span></div>
            <div class="xf-row">${icHTML(l, l.color)}<span class="tx"><b>${xfEsc(name)}</b><small>${xfEsc(en)}</small></span><span class="xf-arrow" aria-hidden="true">→</span></div>
          </div>
        </div>
        <div class="xf-gate" aria-hidden="true">${XF_SCENE}</div>
      </div>
      <div class="xf-wipe"><i class="xf-col"></i><div class="xf-name">${icHTML(l, l.color)}<b>${xfEsc(name)}</b><small>${xfEsc(en)} · ${xfEsc(s.ja)}駅</small></div></div>
      <div class="xf-skip" aria-hidden="true">タップでスキップ · tap to skip</div>`;
    document.body.appendChild(ov);
    // The walk covers the whole page, so the page stops drawing underneath it: the transfer strip stops sliding
    // and, once the walk has faded in, the page is hidden (its map would otherwise keep redrawing unseen).
    mqOff();
    ov.addEventListener("animationend", (e) => { if (e.target === ov) document.body.classList.add("xf-cover"); });
    xfBeep(500); // always, even at 音 OFF
    let gone = false;
    const go = () => {
      if (gone) return; gone = true;
      clearTimeout(timer); removeEventListener("keydown", go, true);
      location.href = href;
    };
    const timer = setTimeout(go, 1450);
    ov.addEventListener("pointerdown", go);
    addEventListener("keydown", go, true);
  }
  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest && e.target.closest("a.line.link, a.thru-t.link");
    if (a) xfGo(a, e);
  });
  document.addEventListener("pointerdown", (e) => {
    if (!xfCalm() && e.target.closest && e.target.closest("a.line.link, a.thru-t.link")) try { xfAC(); } catch (err) { /* no Web Audio */ }
  }, { passive: true });
  // Back / forward can bring this page back from the browser's cache with the walk still on it.
  addEventListener("pageshow", (e) => {
    const left = e.persisted && document.querySelectorAll(".xfer.out");
    if (!left || !left.length) return;
    left.forEach((n) => n.remove());
    document.body.classList.remove("xf-cover");
    renderLines(); // starts the transfer strip sliding again
  });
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
  // What each station plays: "mel" (melody only), "both" (melody, then announcement) or "ann"
  // (announcement only), or "off" (no melody and no announcement: the sound is off). A listening preference, so it
  // is shared by every line page. William, 2026-12-20: the site starts at メロ+放送 (both buttons), and the buttons
  // follow the mode: melody only shows 発車メロディ alone across the row, announcement only shows 車内放送 alone,
  // and 音 OFF hides the row so the transfer panel moves up into its space. There is no separate 音 ON/OFF button:
  // 音 OFF is the pill's last step.
  const SND_MODES = ["both", "mel", "ann", "off"]; // the pill steps through them in this order (William, 2026-12-21)
  let sndMode = store.get("sndMode", "both");
  if (!SND_MODES.includes(sndMode)) sndMode = "both";
  soundOn = sndMode !== "off";
  let fast = store.get(K_("fast"), false); // 2x speed in auto mode
  // A station with both `mel` (current) and `old` (former) plays the current one; the #era button (⇄ 現行メロ / 旧メロ)
  // swaps every such station to the former one.
  let swap = store.get(K_("swap"), false);
  // What a station plays comes from its platform, the station, the line or the operator, whichever says first
  // (Core.melodies explains the lookup and the eight systems it covers).
  const MEL = Core.melodies(S, LINE, window.OPERATORS || {});
  // `back` (opt-in): the melody played when riding in the ◀ direction (lines with one tune per direction).
  let dir = 1;
  // The platform picked at each station that has several for this direction (s.plats); else the first.
  const platPick = new Map();
  const platNo = (s) => platPick.get(s);
  const isOld = (s) => MEL.isOld(s, swap, dir, platNo(s));
  const melOf = (s) => MEL.melOf(s, dir, swap, platNo(s));
  // LINE.melTags (opt-in): labels for `mel` / `old` when they are two directions rather than current / former.
  // No file: メロディなし where the station has none (`mel: false`), — where it isn't recorded yet.
  const melLabel = (s) => {
    const m = melOf(s); const t = LINE.melTags || ["現行 ", "旧 "];
    if (!m) return MEL.stateOf(s, dir, swap, platNo(s)) === "none" ? "メロディなし" : "—";
    return (MEL.hasOld(s) ? t[isOld(s) ? 1 : 0] : "") + (window.MELODIES[m] || m);
  };
  // The melody button names the kind of sound (発車メロディ, 接近メロディ, 発車ベル …). Which way the train is going
  // comes from ◀ / ▶ and auto mode (William, 2026-12-20): ◀ 前の駅 heads the train that way, so its station plays
  // the ◀ melody. At a station with several platforms for that way, the title bar's ⇄ button (the 現行 / 旧 one, which
  // such stations don't need) picks the platform: "⇄ 2番線", each tap the next one (renderEra below).
  const platList = (s) => [...MEL.platsOf(s, dir)].sort((a, b) => parseInt(a.no, 10) - parseInt(b.no, 10));
  const anyPlats = S.some((s) => s.plats && s.plats.length);
  let renderEra = () => {};
  function renderMel() {
    const s = S[cur];
    const ps = platList(s), on = ps.length > 1 ? MEL.platOf(s, dir, platNo(s)) : null;
    $("melName").textContent = (on ? `${on.ja || on.no + "番線"} · ` : "") + melLabel(s);
    const kind = $("pMel").querySelector("b");
    if (kind) kind.textContent = Core.SOUNDS[MEL.soundOf(s, dir, swap, platNo(s))] || Core.SOUNDS.dep;
    renderEra();
  }
  let autoTimer = null;

  // ── map ───────────────────────────────────
  // Two map styles:
  //  "geo" (default): north up, fixed scale and offsets given in LINE.map (the Yamanote loop).
  //  "fit": for long lines. When the map box is taller than wide (desktop) the line is turned to run
  //         from the first station (top) to the last (bottom) with labels beside it; when the box is
  //         wider than tall (phones) it stays north-up, fills the width, and labels slant above/below.
  const MC = LINE.map;
  const KX = Math.cos(35.68 * Math.PI / 180);
  let K, W, H, ROT = 0, proj, projF, P, KM, ORIENT = "geo";
  let ZK = 0, ZROT = 0; // zoomed in (zoomSet): the scale K and the turn, both fixed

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
    // zoomed in, every map (the north-up "geo" loops too, on phones) is laid out this way: turned and at scale ZK
    if (MC.type === "fit" || ZK) {
      const F = flatPts(), tall = orient !== "h";
      ROT = ZK ? ZROT : orient === "v" ? VROT : 0;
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
      if (tall) { H = MC.H || 826; padT = MC.padT || 40; padL = MC.padX || 150; }
      else { W = MC.hW || 600; padL = MC.hPadX || 26; padT = lab; }
      const fitK = () => ZK || (tall ? (H - padT - (MC.padB || 56)) / (maxY - minY) : (W - padL * 2) / (maxX - minX));
      bounds(T); K = fitK();
      // through-running lines: keep room for their dotted lines and labels past the ends (the reach is in
      // map units, so it depends on the scale; a few rounds settle it)
      for (let it = 0; it < 4 && THRU.length; it++) {
        const tips = THRU.flatMap((t) => t.keys.map((k, j) => {
          const u = turnBy(unit(T[t.i], T[t.nb]), fanOf(t.keys.length, j)), d = thruReach(u, t, tall ? "v" : "h") / K;
          return [T[t.i][0] + u[0] * d, T[t.i][1] + u[1] * d];
        }));
        bounds([...T, ...tips]); K = fitK();
      }
      if (tall) {
        W = Math.round((maxX - minX) * K + padL * 2);
        // a wide shape (a U or a loop) in the tall box: the map would be scaled down to fit the box's width and the
        // names with it, to unreadable sizes. Draw the line smaller instead, so the map is at most 0.75 as wide as
        // tall at the usual height, and let the map get shorter.
        const maxW = Math.round(H * 0.75);
        if (ZK) H = Math.round((maxY - minY) * K + padT + (MC.padB || 56)); // zoomed in: as big as it comes out
        else if (W > maxW) {
          K *= (maxW - padL * 2) / (W - padL * 2);
          W = maxW;
          H = Math.round((maxY - minY) * K + padT + (MC.padB || 56));
        }
      }
      else H = Math.round((maxY - minY) * K + lab * 2 + 26);
      projF = (f) => { const [x, y] = turn(f); return [padL + (x - minX) * K, padT + (y - minY) * K]; };
      proj = (lat, lon) => projF(flat(lat, lon));
      P = T.map(([x, y]) => [padL + (x - minX) * K, padT + (y - minY) * K]);
    } else {
      K = MC.K || 6000; W = MC.W || 600; H = MC.H || 826;
      const LON0 = MC.lon0, LAT1 = MC.lat1, PADL = MC.padL || 0, PADT = MC.padT || 0;
      projF = ([x, y]) => [PADL + (x - LON0 * KX) * K, PADT + (LAT1 + y) * K];
      proj = (lat, lon) => [PADL + (lon - LON0) * KX * K, PADT + (LAT1 - lat) * K];
      P = S.map((s) => proj(s.lat, s.lon));
    }
    KM = K / 111.19;
  }

  const map = $("map");
  let dots = [], labels = [], segs = [];
  let marker;
  // The marker (pulsing ring + glowing square) is plain HTML in a box laid exactly over the map (styles.css .mk),
  // placed by turning map units into px. Its glide and pulse then run on the compositor alone. Drawn inside the
  // SVG map, the pulse made the browser redraw the whole map on every frame whenever anything else was moving
  // (audio progress, the transfer strip …), and on Safari all the time.
  const mk = document.createElement("div");
  mk.className = "mk";
  mk.setAttribute("aria-hidden", "true");
  map.after(mk);
  // The map's box in px [w, h], from the ResizeObserver below (so placing the marker never forces a layout), and
  // the map's scale (px per map unit) the marker was last placed with.
  let mkBox = null, mkS = 0;
  // map units → px in the map's box (viewBox 0 0 W H, centred and fitted, as the SVG does by default)
  function placeMarker(p, jump) {
    if (!mkBox) return; // not laid out yet: the first ResizeObserver call places it
    const s = Math.min(mkBox[0] / W, mkBox[1] / H) || 1, x0 = (mkBox[0] - W * s) / 2, y0 = (mkBox[1] - H * s) / 2;
    const [x, y] = p || [0, 0];
    mkS = s;
    if (jump) marker.style.transition = "none";
    marker.style.transform = `translate(${(x0 + x * s).toFixed(2)}px, ${(y0 + y * s).toFixed(2)}px) scale(${(s * MAP_MS).toFixed(4)})`;
    if (jump) { getComputedStyle(marker).transform; marker.style.transition = ""; }
  }
  const newMarker = () => {
    marker = document.createElement("div");
    marker.className = "marker";
    marker.innerHTML = "<i></i><b></b>";
    mk.replaceChildren(marker);
    placeMarker(null); // starts at the map's origin, as the SVG one did
  };
  // The map's box got its size (first layout: the marker glides in from the map's origin, as it always has) or
  // changed size (window, phone turned, the transfer strip growing …): follow it. Small changes keep the glide
  // going toward the corrected spot; big ones jump there.
  new ResizeObserver(() => {
    const b = [mk.clientWidth, mk.clientHeight];
    if (!marker || (mkBox && b[0] === mkBox[0] && b[1] === mkBox[1])) return;
    const first = !mkBox, was = mkS;
    mkBox = b;
    if (first) { placeMarker(null, true); placeMarker(P[cur]); return; }
    const s = Math.min(b[0] / W, b[1] / H) || 1;
    placeMarker(P[cur], !was || Math.abs(s / was - 1) > 0.08);
    zoomFollow(true);
  }).observe(mk);

  // ── zoom and follow, long lines on desktop ─
  // (William, 2026-12-14; every line of ZOOM_MIN_N+ stations, loops included, since 2026-12-15) A desktop map opens
  // showing the whole line. The first move (▶ / ◀, a station
  // tap, the keyboard or auto start) zooms in to about ZOOM_SPAN stations, and from then on the view follows the
  // current station, always centred on it (William, 2026-12-15), at the ends of the line too, where the view then
  // shows past the map's own edge; it slides one station per move.
  // Zoomed in, the map is really drawn bigger (layout() with a fixed, larger K: names, dots and lines keep their
  // size), so it stays sharp and every name fits. It keeps the whole map's angle (William, 2026-12-15: no angle
  // change), so it only slides. (Turning the line to run down at the station is still here behind ZOOM_TURN, off.)
  // Nothing outside the map's box moves. ⤢ 全体 shows the whole line again.
  // Phones (William, 2026-12-14): the 路線図 / MAP tab shows this same map for every line of ZOOM_MIN_N_PHONE+
  // stations, loops included (山手線, 大阪環状線, 名城線, 大江戸線), already zoomed in when the page opens (about
  // ZOOM_SPAN_PHONE stations in view), and following the station the same way. On phones the zoomed map keeps the
  // whole map's angle (north up on the loops, the tall layout's turn on the others): it slides, never turns.
  // (William, 2026-12-21) Short lines too (ZOOM_MIN_N_PHONE was 12): りんかい線, 東京モノレール, 堺筋線 … opened showing
  // the whole line, some laid out sideways; every phone map now opens zoomed and runs top to bottom.
  const ZOOM_TURN = false, ZOOM_MIN_N = 12, ZOOM_SPAN = 15, ZOOM_SPAN_PHONE = 6, ZOOM_MIN_N_PHONE = 2, ZOOM_FONT_PX = 15, ZOOM_IN_MS = 800, ZOOM_SLIDE_MS = 550, ZOOM_TURN_DEG = 2;
  const ZOOM_EASE = "cubic-bezier(.3, .8, .3, 1)";
  const zm = { on: false, want: false, live: null, plan: null, key: "", btn: null, t: "", busy: false, rt: 0 };
  const PHONE_ZOOM = N >= ZOOM_MIN_N_PHONE;
  const zoomOK = () => (deskMQ.matches ? N >= ZOOM_MIN_N : PHONE_ZOOM) && (MC.type === "fit" ? ORIENT === "v" : true);
  const zoomBox = () => [map.parentElement.clientWidth, map.parentElement.clientHeight];
  const zoomCenter = (p, v, L) => (v >= L ? L / 2 : Math.min(Math.max(p, v / 2), L - v / 2));
  // How far to zoom in this box, worked out on the whole-line drawing: `m` is how much closer the track gets, the
  // closest at which a view centred on a station (kept inside the map, as the view is) typically (median over the
  // stations) still shows ZOOM_SPAN stations; `s` is the zoomed drawing's px per map unit, so names are about
  // ZOOM_FONT_PX tall (never smaller than on the whole map); `K` the zoomed layout's scale.
  function zoomPlan() {
    const [bw, bh] = zoomBox(), desk = deskMQ.matches, key = `${ORIENT}|${bw}|${bh}|${desk}`, span = desk ? ZOOM_SPAN : ZOOM_SPAN_PHONE;
    if (zm.key === key) return zm.plan;
    if (ZK) { ZK = 0; layout(ORIENT); }
    const s0 = Math.min(bw / W, bh / H) || 1;
    const seen = (z) => {
      const vw = bw / (s0 * z), vh = bh / (s0 * z), n = [];
      for (let i = 0; i < N; i++) {
        const cx = zoomCenter(P[i][0], vw, W), cy = zoomCenter(P[i][1], vh, H);
        let c = 0;
        for (const [x, y] of P) if (Math.abs(x - cx) <= vw / 2 && Math.abs(y - cy) <= vh / 2) c++;
        n.push(c);
      }
      return n.sort((a, b) => a - b)[N >> 1];
    };
    let m = 1;
    while (m < 8 && seen(m * 1.06) >= span) m *= 1.06;
    // (names in the zoomed view are 17 × its own ls map units, and about ZOOM_FONT_PX × ls px on screen)
    const s = Math.max(s0, ZOOM_FONT_PX / 17);
    zm.key = key;
    zm.plan = m >= 1.35 && bw > 0 && bh > 0 ? { s, K: K * m * s0 / s, bw, bh } : null; // barely closer: no zoom
    return zm.plan;
  }
  // The turn that points the line straight down at station i (as the whole map points first → last down, or up
  // on a flipped map): the direction from two stations back to two ahead, on the flat (unturned) map. Phones keep
  // the whole map's turn.
  let flatF = null;
  const PLAIN_LOOP = LOOP && !BR;
  function zoomRot(i) {
    // (William, 2026-12-15: no angle change, desktop too) the zoomed map keeps the whole map's angle; turning the
    // line to run down at the station is behind ZOOM_TURN, off
    if (!ZOOM_TURN) return MC.type === "fit" ? VROT : 0;
    flatF = flatF || flatPts();
    const back = (j) => (PLAIN_LOOP ? (j + N - 1) % N : j > 0 || LB ? trk(j) : j);
    const ahead = (j) => {
      if (PLAIN_LOOP) return (j + 1) % N;
      if (TO != null && j === N - 1) return TO;
      const k = R.nbrs(j).filter((x) => j === 0 || x !== trk(j)); return k.length ? (k.includes(j + 1) ? j + 1 : k[0]) : j;
    };
    const a = flatF[back(back(i))], b = flatF[ahead(ahead(i))];
    let r = Math.atan2(b[1] - a[1], b[0] - a[0]) - Math.PI / 2;
    if (FLIP) r += Math.PI;
    return Math.atan2(Math.sin(r), Math.cos(r));
  }
  const turnDiff = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b))) * 180 / Math.PI;
  // where the drawing sits (translate, px) to show the current station: in the middle of the box, always (William,
  // 2026-12-15), also near the ends, where it used to stop at the map's edge with the station off-centre
  function zoomAt(p) {
    return [p.bw / 2 - P[cur][0] * p.s, p.bh / 2 - P[cur][1] * p.s];
  }
  const tf = ([x, y]) => `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`;
  // set a transform, gliding there from wherever it is on screen now (also mid-glide or mid-turn)
  function glideTo(e, t, ms) {
    const now = getComputedStyle(e).transform;
    for (const a of e.getAnimations()) if (a.transitionProperty !== "transform") a.cancel();
    e.style.transition = "none";
    e.style.transform = now;
    if (ms) { e.getBoundingClientRect(); e.style.transition = `transform ${ms}ms ${ZOOM_EASE}`; }
    e.style.transform = t;
  }
  // after each move (renderState) and resize: keep the station in view, and turn the map where the line bends
  function zoomFollow(instant) {
    if (!zm.live || zm.busy) return;
    // under the RIDE view the map only slides: the turn waits until the map shows again (applyView), as drawing
    // the map again there would redraw the ride view mid-slide
    const turn = turnDiff(zoomRot(cur), ZROT) > ZOOM_TURN_DEG && !map.parentElement.classList.contains("riding");
    clearTimeout(zm.rt);
    if (turn && !quick) { zoomSet(zm.live, !instant); return; }
    if (turn) zm.rt = setTimeout(() => { if (zm.live && !map.parentElement.classList.contains("riding")) zoomSet(zm.live, true); }, SETTLE_MS + 60);
    const t = tf(zoomAt(zm.live));
    if (t === zm.t) return;
    zm.t = t;
    const ms = instant || calmMQ.matches ? 0 : ZOOM_SLIDE_MS;
    for (const e of [map, mk]) glideTo(e, t, ms);
  }
  function zoomBtn() {
    const b = zm.btn;
    if (!b) return;
    b.hidden = !(zm.on && zoomOK() && zm.plan);
    b.textContent = zm.live ? "⤢ 全体" : "⤡ 拡大";
    b.setAttribute("aria-pressed", String(!zm.live));
  }
  // map px (inside the drawing's own box) of station i, in the current layout
  function localPx(i, p) {
    if (p) return [P[i][0] * p.s, P[i][1] * p.s];
    const [bw, bh] = zoomBox(), s = Math.min(bw / W, bh / H) || 1;
    return [(bw - W * s) / 2 + P[i][0] * s, (bh - H * s) / 2 + P[i][1] * s];
  }
  // Draw the map zoomed in (plan, turned for the current station) or whole (null). With `animate`, the drawing on
  // screen now is copied, and the copy moves, turns and scales onto the new drawing as it fades out, while the new
  // drawing comes from where the copy was: both follow the same move, fixed by two stations (the current one and
  // one a few away) so it is exact whatever changed (zoom, turn or slide).
  function zoomSet(plan, animate) {
    zm.busy = true;
    const was = zm.live, j = cur + 3 < N ? cur + 3 : cur - 3;
    const M0 = new DOMMatrix(getComputedStyle(map).transform === "none" ? undefined : getComputedStyle(map).transform);
    const A = [cur, j].map((i) => M0.transformPoint(new DOMPoint(...localPx(i, was))));
    let ghost = null;
    // the ride view covers the map: no fading copy then (nothing would see it move)
    if (animate && !calmMQ.matches && !map.parentElement.classList.contains("riding")) {
      for (const g of map.parentElement.querySelectorAll(".zm-ghost")) if (g.dataset.old) g.remove(); // at most two
      for (const g of map.parentElement.querySelectorAll(".zm-ghost")) g.dataset.old = "1";
      ghost = map.cloneNode(true);
      ghost.removeAttribute("id"); ghost.removeAttribute("role"); ghost.setAttribute("aria-hidden", "true");
      ghost.classList.add("zm-ghost");
      ghost.style.cssText = `position:absolute;left:0;top:0;margin:0;max-width:none;max-height:none;pointer-events:none;overflow:${map.style.overflow || "hidden"};` +
        `width:${map.clientWidth}px;height:${map.clientHeight}px;transform-origin:0 0;transform:${M0.toString()}`;
      map.before(ghost);
    }
    ZK = plan ? plan.K : 0;
    ZROT = plan ? zoomRot(cur) : 0;
    zm.live = plan;
    buildMap(ORIENT);
    for (const e of [map, mk]) {
      for (const an of e.getAnimations()) an.cancel();
      e.style.transition = "none";
      e.style.transformOrigin = "0 0";
      e.style.position = plan ? "absolute" : "";
      e.style.inset = plan ? "0 auto auto 0" : "";
      e.style.maxWidth = e.style.maxHeight = plan ? "none" : "";
      // centred on an end station, the view reaches past the drawing's box: the grid and the sea are drawn well past
      // it already, so let them show there (the map box itself still clips) instead of stopping in a straight edge
      e.style.overflow = plan ? "visible" : "";
      e.style.width = plan ? `${(W * plan.s).toFixed(1)}px` : "";
      e.style.height = plan ? `${(H * plan.s).toFixed(1)}px` : "";
    }
    zm.t = plan ? tf(zoomAt(plan)) : "none";
    for (const e of [map, mk]) e.style.transform = zm.t;
    mkBox = plan ? [W * plan.s, H * plan.s] : zoomBox();
    map.parentElement.classList.toggle("zm", !!(zm.on && zoomOK()));
    renderState();
    placeMarker(P[cur], true);
    zoomBtn();
    zm.busy = false;
    if (!ghost) return;
    const M1 = zm.t === "none" ? new DOMMatrix() : new DOMMatrix(zm.t);
    const B = [cur, j].map((i) => M1.transformPoint(new DOMPoint(...localPx(i, plan))));
    // the similarity F with F(A0) = B0 and F(A1) = B1, as complex numbers: F(q) = B0 + z (q - A0)
    const ax = A[1].x - A[0].x, ay = A[1].y - A[0].y, bx = B[1].x - B[0].x, by = B[1].y - B[0].y, d = ax * ax + ay * ay || 1;
    const zr = (bx * ax + by * ay) / d, zi = (by * ax - bx * ay) / d;
    const F = new DOMMatrix([zr, zi, -zi, zr, B[0].x - (zr * A[0].x - zi * A[0].y), B[0].y - (zi * A[0].x + zr * A[0].y)]);
    const opt = { duration: was && plan ? ZOOM_SLIDE_MS : ZOOM_IN_MS, easing: ZOOM_EASE };
    ghost.animate([{ transform: M0.toString(), opacity: 1 }, { transform: F.multiply(M0).toString(), opacity: 0 }], opt).finished
      .then(() => ghost.remove(), () => ghost.remove());
    const from = F.inverse().multiply(M1).toString(), zoomChange = !was !== !plan;
    for (const e of [map, mk]) {
      e.animate([{ transform: from, opacity: zoomChange && e === map ? 0.15 : 1 }, { transform: M1.toString(), opacity: 1 }], opt);
    }
  }
  // ?debug: sliders over the map for MAP_MS / MAP_LS / MAP_IS (William, 2026-12-16). 全体 sets all three to one
  // value, so they keep the original sizes' proportions; the other three tune one kind each. The map is drawn again
  // (zoomed or whole, as it is) a moment after a slider stops moving.
  function debugSizes() {
    const KEYS = [["all", "全体 All"], ["ms", "線・駅 Line + dots"], ["ls", "駅名 Names"], ["is", "ランドマーク Landmarks"]];
    const box = document.createElement("div");
    box.className = "dbg-sz";
    box.innerHTML = `<b role="button" tabindex="0" title="たたむ / ひらく  Fold / unfold">サイズ調整 DEBUG ▾</b><i></i>` + KEYS.map(([k, t]) => `<label><span>${t}</span><input type="range" min="0.5" max="3" step="0.05" data-k="${k}"><output></output></label>`).join("") +
      `<div class="dbg-row"><button type="button" data-a="reset">元に戻す Reset</button><code></code></div>`;
    document.body.appendChild(box);
    const inp = (k) => box.querySelector(`input[data-k=${k}]`);
    const VIEW_NAME = { "desk-whole": "PC 全体 whole", "desk-zoom": "PC 拡大 zoomed", "phone-whole": "スマホ 全体 whole", "phone-zoom": "スマホ 拡大 zoomed" };
    const show = debugSizes.show = () => {
      const v = { ms: MAP_MS, ls: MAP_LS, is: MAP_IS };
      box.querySelector("i").textContent = "この表示 This view: " + VIEW_NAME[MAP_VIEW];
      for (const k of ["ms", "ls", "is"]) { inp(k).value = v[k]; inp(k).nextElementSibling.textContent = (+v[k]).toFixed(2) + "×"; }
      const same = MAP_MS === MAP_LS && MAP_LS === MAP_IS;
      inp("all").value = same ? MAP_MS : (MAP_MS + MAP_LS + MAP_IS) / 3;
      inp("all").nextElementSibling.textContent = same ? (+MAP_MS).toFixed(2) + "×" : "—";
      box.querySelector("code").textContent = `ms ${(+MAP_MS).toFixed(2)} · ls ${(+MAP_LS).toFixed(2)} · is ${(+MAP_IS).toFixed(2)}`;
    };
    let t = 0;
    const redraw = () => {
      clearTimeout(t);
      t = setTimeout(() => {
        zm.key = ""; // the zoom plan depends on the name size
        if (zm.live) zoomSet(zoomPlan(), false); else { buildMap(ORIENT); renderState(); }
        placeMarker(P[cur], true);
      }, 180);
    };
    const set = (v) => { // the view on screen now keeps these sizes
      dbgSizes[MAP_VIEW] = v;
      mapSizes(v);
      try { localStorage.setItem("debugMapSizes2", JSON.stringify(dbgSizes)); } catch (e) { /* ignore */ }
      show(); redraw();
    };
    box.addEventListener("input", (e) => {
      const k = e.target.dataset.k, x = +e.target.value;
      if (!k) return;
      set(k === "all" ? { ms: x, ls: x, is: x } : { ms: MAP_MS, ls: MAP_LS, is: MAP_IS, [k]: x });
    });
    box.querySelector("b").addEventListener("click", () => box.classList.toggle("fold"));
    box.querySelector("[data-a=reset]").addEventListener("click", () => set({ ...MAP_SIZE_DEFAULT[MAP_VIEW] }));
    // the page's ← → and space keys stay off the sliders
    box.addEventListener("keydown", (e) => e.stopPropagation());
    show();
  }
  // the first move zooms in (called before the move is drawn)
  function zoomStart() {
    if (zm.on || !zoomOK()) return;
    zm.on = true;
    if (!zm.btn) {
      const b = zm.btn = document.createElement("button");
      b.type = "button"; b.className = "zm-btn"; b.title = "路線全体を表示 / 拡大  Whole line / zoom in"; b.hidden = true;
      b.addEventListener("click", () => { zm.want = !zm.live; zoomSet(zm.want ? zoomPlan() : null, true); });
      map.parentElement.appendChild(b);
    }
    zm.want = true;
    const p = zoomPlan();
    if (p) zoomSet(p, deskMQ.matches); else zoomBtn();
  }
  // phones open zoomed in, with no move needed (desktop waits for the first move)
  function zoomPhone() {
    if (zm.on || deskMQ.matches || !zoomOK()) return;
    zoomStart();
  }
  // the box changed size (window, transfer strip …) or the page left the desktop layout: zoom for the new box
  // (under the RIDE view it waits until the map shows again: drawing the map there redraws the ride view and cuts
  // its slide off)
  let zoomRT = 0;
  function zoomRefit() {
    zoomPhone();
    if (!zm.on) return;
    if (!zoomOK()) { if (zm.live) zoomSet(null, false); zoomBtn(); return; }
    if (`${ORIENT}|${zoomBox().join("|")}|${deskMQ.matches}` === zm.key && (!zm.want || zm.live)) return;
    const p = zm.want ? zoomPlan() : null;
    if (p || zm.live) zoomSet(p, false);
  }
  new ResizeObserver(() => {
    clearTimeout(zoomRT);
    zoomRT = setTimeout(() => { if (!map.parentElement.classList.contains("riding")) zoomRefit(); }, 120);
  }).observe(map.parentElement);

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
    // linked to the line's page, unless that is this page (みなとみらい線, past 横浜 on the 東横線 page)
    const g = l.page && l.page !== HERE ? el("a", { class: "thru-t link", "data-k": k, href: `${l.page}#${hereHash(s)}` }, parent) : el("g", { class: "thru-t" }, parent);
    el("title", {}, g).textContent = `${s.ja}から${l.ja}へ直通 · through service onto the ${l.en}` + (l.page ? "" : "（ページなし / no page yet）");
    const hex = l.color.replace("#", ""), [r, gg, b] = [0, 2, 4].map((o) => parseInt(hex.slice(o, o + 2), 16) / 255);
    const light = 0.2126 * r + 0.7152 * gg + 0.0722 * b > 0.55;
    el("rect", { x: x0.toFixed(1), y: (y - h / 2).toFixed(1), width: w.toFixed(1), height: h, rx: h / 2, style: `fill:${l.color}` }, g);
    const t = el("text", { x: (x0 + w / 2).toFixed(1), y: (y + f * 0.36).toFixed(1), "text-anchor": "middle", style: `font-size:${f}px;fill:${light ? "#10140c" : "#fff"}` }, g);
    t.textContent = l.ja;
  }

  // ── scenery (shared/scenery.js, plus LINE.map.scene for a line's own extras) ──
  // Coasts, lakes and rivers are drawn under the 1 km grid; landmark pictograms and the names go just under
  // the track. All of it is static: drawn once per buildMap and never touched while the marker moves. A pictogram or
  // name that would cover a station, its name, the track or another pictogram is left out, and smaller places only
  // show on maps zoomed in far enough (rank). On maps with schematic spacing (LINE.map.even) each point moves with
  // the stations near it, so a landmark stays between the same stations.
  // Pictograms on a 24-unit grid: [outline, soft fill] (the fill gives each its shape at a glance: a roof, a deck, a
  // hull), in the page once each (<symbol>) and drawn with <use>. Each one is the place's own silhouette where it has
  // one (Tokyo Tower's two decks, the Skytree's spire, Nijūbashi under a yagura for 皇居, a pagoda for temples).
  const ICONS = {
    tower: ["M12 1v3M11 4h2l1.6 7h-5.2zM9.4 11h5.2l1 2.2H8.4zM8.9 13.2 6 22.5M15.1 13.2 18 22.5M7.2 18.4h9.6M4.5 22.5h15M8.6 13.2l7.2 9.3M15.4 13.2 8.2 22.5M10.5 7.5h3",
      "M11 4h2l1.6 7h-5.2zM9.4 11h5.2l1 2.2H8.4z"],
    skytree: ["M12 1v4M11.2 5h1.6l.4 6h-2.4zM10 11h4v2h-4zM10.3 16h3.4v1.8h-3.4zM10.8 13 9.4 22.5M13.2 13l1.4 9.5M7.5 22.5h9",
      "M10 11h4v2h-4zM10.3 16h3.4v1.8h-3.4z"],
    torii: ["M2 4.5q10 2.2 20 0l-.7 2.4q-9.3 1.8-18.6 0zM4.5 10h15M6.5 6.9v15.6M17.5 6.9v15.6M12 7.5V10M5 22.5h3M16 22.5h3",
      "M2 4.5q10 2.2 20 0l-.7 2.4q-9.3 1.8-18.6 0zM4.5 9.3h15v1.4h-15z"],
    shrine: ["M1.5 11.5 12 4l10.5 7.5M4.5 10v11.5M19.5 10v11.5M3 21.5h18M9.5 21.5V15h5v6.5M8 4.8 12 2l4 2.8",
      "M1.5 11.5 12 4l10.5 7.5-2 .5L12 6 3.5 12z"],
    temple: ["M12 1v3.5M7.5 6.5q4.5-2.5 9 0M9 6.5v2.5M15 6.5v2.5M6.5 11q5.5-3 11 0M8.5 11v2.5M15.5 11v2.5M5.5 15.5q6.5-3.5 13 0M8 15.5v3M16 15.5v3M4 21q8-4 16 0M7 21v1.5M17 21v1.5M3 22.5h18",
      "M7.5 6.5q4.5-2.5 9 0zM6.5 11q5.5-3 11 0zM5.5 15.5q6.5-3.5 13 0zM4 21q8-4 16 0z"],
    castle: ["M9 3.5h6l1.5 3h-9zM10 2v1.5M14 2v1.5M8.5 6.5h7v3h-7zM6 9.5h12l1.5 3h-15zM7 12.5h10V16H7zM3 22.5 5 16h14l2 6.5zM10.5 13.3h3V16h-3",
      "M9 3.5h6l1.5 3h-9zM6 9.5h12l1.5 3h-15zM3 22.5 5 16h14l2 6.5z"],
    palace: ["M9 3.5h6M8 5.5q4-2.6 8 0M9 5.5v3h6v-3M6.5 8.5h11M7.5 8.5v3M16.5 8.5v3M5 11.5h14V14H5zM2 16.5h20M3 16.5v5M21 16.5v5M3 21.5q4.5-6.5 9 0q4.5-6.5 9 0",
      "M9 5.5h6v3H9zM5 11.5h14V14H5z"],
    park: ["M8.5 2.5a5.5 5.5 0 0 1 4.3 9H4.2a5.5 5.5 0 0 1 4.3-9zM8.5 11.5v10M16.5 8a4 4 0 0 1 3.2 6.6h-6.4A4 4 0 0 1 16.5 8zM16.5 14.6v6.9M3 21.5h18",
      "M8.5 2.5a5.5 5.5 0 0 1 4.3 9H4.2a5.5 5.5 0 0 1 4.3-9zM16.5 8a4 4 0 0 1 3.2 6.6h-6.4A4 4 0 0 1 16.5 8z"],
    city: ["M3.5 22.5V10h5v12.5M8.5 22.5V3.5h7v19M15.5 22.5V12h5v10.5M2 22.5h20M10.5 7h3M10.5 10.5h3M10.5 14h3M10.5 17.5h3M5.5 13.5h1M17.5 15h1",
      "M8.5 3.5h7v19h-7z"],
    dome: ["M2.5 18.5a9.5 8 0 0 1 19 0zM2 18.5h20M7 18.5v3M17 18.5v3M12 10.5v8M5.2 14.5h13.6", "M2.5 18.5a9.5 8 0 0 1 19 0z"],
    bridge: ["M1.5 15h21M5 15V5M19 15V5M5 6q7 9 14 0M1.5 9q2 4 3.5 6M22.5 9q-2 4-3.5 6M8.5 11v4M12 12.2V15M15.5 11v4M5 15v4.5M19 15v4.5",
      "M4 5h2v10H4zM18 5h2v10h-2z"],
    mountain: ["M1.5 21.5 9 7.5l4 6.5 2.5-3.5 7 11zM6.3 12.5 9 14l2.2-1.6", "M9 7.5l2.2 4.9L9 14l-2.7-1.5z"],
    wheel: ["M12 3.5a7.5 7.5 0 1 1 0 15 7.5 7.5 0 0 1 0-15zM12 3.5v15M4.5 11h15M6.7 5.7l10.6 10.6M17.3 5.7 6.7 16.3M12 18.5 8 22.5M12 18.5l4 4M6.5 22.5h11",
      "M12 9.3a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4z"],
    plane: ["M12 2.5c1 0 1.5 1 1.5 2.5v4.5l8 4.5v2l-8-2.5v5l2.5 2v1.5l-4-1-4 1V21l2.5-2v-5l-8 2.5v-2l8-4.5V5c0-1.5.5-2.5 1.5-2.5z",
      "M12 2.5c1 0 1.5 1 1.5 2.5v4.5l8 4.5v2l-8-2.5v5l2.5 2v1.5l-4-1-4 1V21l2.5-2v-5l-8 2.5v-2l8-4.5V5c0-1.5.5-2.5 1.5-2.5z"],
    ship: ["M2 16.5h20l-3 5H5zM6 16.5V12h12v4.5M9 12V8h6v4M12 8V3.5M12 3.5l4 1.5-4 1.5M8 14.2h1M11.5 14.2h1M15 14.2h1", "M2 16.5h20l-3 5H5z"],
    beach: ["M3 21.5q9-3 18 0M12 21V6M12 6q-5 0-8 4h16q-3-4-8-4zM12 6V4", "M12 6q-5 0-8 4h16q-3-4-8-4z"],
    stadium: ["M2.5 10.5a9.5 4 0 1 0 19 0 9.5 4 0 1 0-19 0zM2.5 10.5v6a9.5 4 0 0 0 19 0v-6M7 14v4.2M12 14.5v5M17 14v4.2M6.5 10.5a5.5 2 0 1 0 11 0 5.5 2 0 1 0-11 0z",
      "M2.5 10.5a9.5 4 0 1 0 19 0 9.5 4 0 1 0-19 0zM6.5 10.5a5.5 2 0 1 0 11 0 5.5 2 0 1 0-11 0z"],
    onsen: ["M4 14.5a8 5 0 0 0 16 0zM3 14.5h18M8.5 11c-1.5-2 1.5-3.5 0-6M12 11c-1.5-2 1.5-3.5 0-6M15.5 11c-1.5-2 1.5-3.5 0-6", "M4 14.5a8 5 0 0 0 16 0z"],
    diet: ["M2.5 21.5h19M4 21.5v-8h16v8M10 13.5V9h4v4.5M11 9l1-5 1 5M7 16.5v3M17 16.5v3M12 16.5v3M4 13.5h16", "M10 9h4v4.5h-4zM11 9l1-5 1 5z"],
    train: ["M6 3.5h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2zM4 11h16M8.5 15h.01M15.5 15h.01M7 18.5 5 21.5M17 18.5l2 3M9 6.5h6",
      "M6 3.5h12a2 2 0 0 1 2 2V11H4V5.5a2 2 0 0 1 2-2z"],
    lighthouse: ["M9.5 6.5h5l1.5 15h-8zM10 6.5v-2l2-2 2 2v2M8.8 12h6.4M8.3 16.5h7.4M7 21.5h10M4.5 3.5l3 1.5M19.5 3.5l-3 1.5", "M10 6.5v-2l2-2 2 2v2zM8.8 12h6.4l.45 4.5h-7.3z"],
    kofun: ["M12 2.5a5 5 0 0 1 3.2 8.8l3.3 10.2h-13l3.3-10.2A5 5 0 0 1 12 2.5z", "M12 2.5a5 5 0 0 1 3.2 8.8l3.3 10.2h-13l3.3-10.2A5 5 0 0 1 12 2.5z"],
    rocket: ["M12 2c3 2.5 4 6 4 10v5H8v-5c0-4 1-7.5 4-10zM8 13l-3 3v4l3-2M16 13l3 3v4l-3-2M10.5 20h3M12 8.5h.01", "M12 2c3 2.5 4 6 4 10v5H8v-5c0-4 1-7.5 4-10z"]
  };
  const SC_ICON = 28, SC_F = 11; // pictogram size and name size, map units
  const SC = window.SCENERY || {};
  // LINE.map.zoomScene { max, gap, icons?, areas? } (William, 2026-12-14, first on 中央線快速): the zoomed map shows up to
  // `max` landmarks along the whole line, rank 4 (zoomed phone only) included, at least `gap` map units apart, so the
  // view stays calm: a few famous places, never a crowd. Since 2026-12-20 (William: "the landmarks don't appear on the
  // phone map, make them appear for other lines too") every line's zoomed PHONE map does this with ZS_DEFAULT (all of
  // scenery.js near the line, no ward names); a line's own zoomScene also covers its zoomed desktop map, as before;
  // zoomScene: false switches it off
  // (rank: scenery ranks 1–3 and 4; gap: no two pictograms closer, in map units; total: see placeScene)
  // near: only places within this many km (really, not as drawn) of one of the line's stations, so a squeezed schematic
  // map never shows a place by the wrong station; nudge: how far (km) a pictogram may step off its real spot
  const ZS_DEFAULT = { max: 200, gap: 60, rank: 3, near: 2.5, nudge: 1.5, total: 10 };
  const ZS = MC.zoomScene === false ? null : MC.zoomScene || ZS_DEFAULT;
  const deskQ = matchMedia("(min-width: 900px) and (orientation: landscape) and (min-height: 540px)"); // (= deskMQ)
  const zoomPh = () => !!(ZS && ZK && (MC.zoomScene || !deskQ.matches));
  const scRank = () => (zoomPh() ? 4 : KM >= 12 ? 3 : KM >= 4 ? 2 : 1);
  // lat/lon → map units, moved with the stations nearby on schematic maps (inverse-distance weights, 4 nearest)
  function scProj() {
    // (LINE.map.sceneWarp: 0 keeps the scenery where it really is, for maps with few, far-apart stations)
    if (MC.type !== "fit" || !MC.even || MC.sceneWarp === 0) return (la, lo) => projF(flat(la, lo));
    const F0 = S.map((s) => flat(s.lat, s.lon)), F = flatPts(), D = F.map((f, i) => [f[0] - F0[i][0], f[1] - F0[i][1]]);
    const FAR = 3 * F0.slice(1).reduce((t, f, i) => t + Math.hypot(f[0] - F0[i][0], f[1] - F0[i][1]), 0) / Math.max(1, N - 1);
    return (la, lo) => {
      const [x, y] = flat(la, lo), near = [];
      for (let i = 0; i < N; i++) {
        const d = (F0[i][0] - x) ** 2 + (F0[i][1] - y) ** 2;
        if (near.length < 4 || d < near[3][0]) { near.push([d, i]); near.sort((a, b) => a[0] - b[0]); if (near.length > 4) near.pop(); }
      }
      let wx = 0, wy = 0, ws = 0;
      for (const [d, i] of near) { const w = 1 / (d + 1e-9); wx += w * D[i][0]; wy += w * D[i][1]; ws += w; }
      // far from the line the pull fades, so distant coasts don't fold over the near ones
      const k = 1 / (1 + near[0][0] / (FAR * FAR));
      return projF([x + wx / ws * k, y + wy / ws * k]);
    };
  }
  // rivers: a smooth Catmull-Rom curve through the points, as cubic Béziers
  const f1 = (v) => v.toFixed(1);
  function scPath(pts, close) {
    const n = pts.length, at = (i) => close ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))];
    let d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`;
    for (let i = 0; i < (close ? n : n - 1); i++) {
      const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
      d += `C${f1(p1[0] + (p2[0] - p0[0]) / 6)} ${f1(p1[1] + (p2[1] - p0[1]) / 6)} ${f1(p2[0] - (p3[0] - p1[0]) / 6)} ${f1(p2[1] - (p3[1] - p1[1]) / 6)} ${f1(p2[0])} ${f1(p2[1])}`;
    }
    return d + (close ? "Z" : "");
  }
  // lakes: their real outline, straight edges with the corners only just softened (r map units), like a
  // city map, not a blob
  function areaPath(pts, r = 1.6) {
    const n = pts.length;
    let d = "";
    for (let i = 0; i < n; i++) {
      const a = pts[(i + n - 1) % n], b = pts[i], c = pts[(i + 1) % n];
      const la = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, lc = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1;
      const k = Math.min(r, la / 3, lc / 3);
      const p = [b[0] + (a[0] - b[0]) * k / la, b[1] + (a[1] - b[1]) * k / la], q = [b[0] + (c[0] - b[0]) * k / lc, b[1] + (c[1] - b[1]) * k / lc];
      d += `${i ? "L" : "M"}${f1(p[0])} ${f1(p[1])}Q${f1(b[0])} ${f1(b[1])} ${f1(q[0])} ${f1(q[1])}`;
    }
    return d + "Z";
  }
  // the sea (scenery.js `sea`, the real coast from tools/coast.py): rings of steps in 1e-4°, decoded once
  let seaRings = null;
  const seaLL = () => seaRings || (seaRings = (SC.sea || []).map((r) => {
    let a = 0, o = 0;
    return r.split(" ").map((s) => { const i = s.indexOf(","); a += +s.slice(0, i); o += +s.slice(i + 1); return [a / 1e4, o / 1e4]; });
  }));
  // a projected ring cut to the box [-m, W + m] × [-m, H + m] (Sutherland–Hodgman; the box is convex, so with the
  // even-odd fill every ring can be cut on its own) and thinned to points at least `gap` units apart
  function clipRing(pts, m, gap) {
    const edges = [[(p) => p[0] >= -m, (p, q) => { const t = (-m - p[0]) / (q[0] - p[0]); return [-m, p[1] + t * (q[1] - p[1])]; }],
      [(p) => p[0] <= W + m, (p, q) => { const t = (W + m - p[0]) / (q[0] - p[0]); return [W + m, p[1] + t * (q[1] - p[1])]; }],
      [(p) => p[1] >= -m, (p, q) => { const t = (-m - p[1]) / (q[1] - p[1]); return [p[0] + t * (q[0] - p[0]), -m]; }],
      [(p) => p[1] <= H + m, (p, q) => { const t = (H + m - p[1]) / (q[1] - p[1]); return [p[0] + t * (q[0] - p[0]), H + m]; }]];
    let out = pts;
    for (const [inside, cut] of edges) {
      const src = out;
      out = [];
      for (let i = 0; i < src.length; i++) {
        const p = src[i], q = src[(i + 1) % src.length], pi = inside(p), qi = inside(q);
        if (pi) out.push(p);
        if (pi !== qi) out.push(cut(p, q));
      }
      if (!out.length) return out;
    }
    const thin = [out[0]];
    for (const p of out) { const l = thin[thin.length - 1]; if (Math.abs(p[0] - l[0]) + Math.abs(p[1] - l[1]) >= gap) thin.push(p); }
    return thin.length >= 3 ? thin : [];
  }
  const ringPath = (c) => "M" + c.map((p) => `${f1(p[0])} ${f1(p[1])}`).join("L") + "Z";
  const inView = (p, m = 0) => p[0] >= -m && p[0] <= W + m && p[1] >= -m && p[1] <= H + m;
  const bbOf = (pts) => {
    let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity;
    for (const [x, y] of pts) { if (x < a) a = x; if (y < b) b = y; if (x > c) c = x; if (y > d) d = y; }
    return [a, b, c, d];
  };
  let scPick = null; // what buildSceneAreas chose for placeScene: { icons, spare, names, budget }
  const SC_MAX = 5; // at most this many scenery items per map (the sea counts as one)
  // Chooses the map's scenery (at most SC_MAX items: the sea, then the most famous places nearest the line),
  // draws its coasts, lakes and rivers (under the grid) and returns the (still detached) group that the
  // pictograms and names go in.
  function buildSceneAreas() {
    const top = document.createElementNS(SVG, "g");
    top.setAttribute("class", "scene top");
    top.setAttribute("aria-hidden", "true");
    const pj = scProj(), R = scRank(), own = MC.scene || [];
    const g = el("g", { class: "scene area", "aria-hidden": "true" }, map);
    const centre = [W / 2, H / 2], byCentre = (a, b) => Math.hypot(a[0] - centre[0], a[1] - centre[1]) - Math.hypot(b[0] - centre[0], b[1] - centre[1]);
    const near = (p) => { let m = Infinity; for (const q of P) m = Math.min(m, Math.hypot(q[0] - p[0], q[1] - p[1])); return m; };
    // only near the line: famous places up to ~25 km away (or 45 units), others closer
    // (zoomed phone map with zoomScene: only places by the line, within ~3.5 km, even the famous ones)
    // (every other line: at least ~90 units too, since evenly spaced schematic maps squeeze the km)
    const reach = (r) => zoomPh() ? (MC.zoomScene ? 3.5 * KM : Math.max(3.5 * KM, 90)) : Math.max([0, 45, 40, 30, 30][r], [0, 25, 5, 2.5, 2][r] * KM);
    const visible = (bb) => !(bb[2] < -20 || bb[0] > W + 20 || bb[3] < -20 || bb[1] > H + 20);
    const nameSpots = (x, pts, bb) => { // where a lake's name can go
      const at = (x.at || []).map((q) => pj(q[0], q[1])).filter((p) => inView(p, -14));
      if (x.at) return at;
      if (bb[2] - bb[0] < textW(x.n, SC_F) * 0.7 && bb[3] - bb[1] < 30) return [];
      return [[(Math.max(bb[0], 0) + Math.min(bb[2], W)) / 2, (Math.max(bb[1], 0) + Math.min(bb[3], H)) / 2]];
    };
    const cand = [];
    // the sea: every big water outline on the map, as one item, named by the first free name spot
    const water = [...(SC.water || []), ...own.filter((x) => x.t === "water").map((x) => ({ c: x.coords, h: x.holes, n: x.label, at: x.at && [x.at] }))];
    const sea = { kind: "sea", shapes: [], names: [] };
    for (const x of water) {
      if (x.c.length) continue; // lakes and ponds come below; seas are names only (the coast is SC.sea)
      const at = (x.at || []).map((q) => pj(q[0], q[1])).filter((p) => inView(p, -14));
      if (x.n && at.length) sea.names.push({ text: x.n, cls: "water", spots: at });
    }
    let coast = false;
    // cut far outside the view box (as far as the 1 km grid reaches): the map's box is often wider or taller than
    // the view box, and a cut edge any closer showed there as a straight line down / across the map
    const seaM = Math.hypot(W, H) * 1.5;
    for (const r of seaLL()) {
      const c = clipRing(r.map((q) => pj(q[0], q[1])), seaM, 0.7);
      if (!c.length) continue;
      sea.shapes.push(c);
      coast = coast || c.some((p) => inView(p));
    }
    // no coast in view (an inland map): the cut rings would only cancel out, so there is no sea to draw
    if (!coast) sea.shapes.length = 0;
    if (sea.shapes.length) cand.push({ ...sea, r: 0, o: 0, d: 0 });
    const icons = [...own.filter((x) => x.t === "icon").map((x) => [x.lat, x.lon, x.i, x.label, x.rank || 1]), ...(SC.icons || [])]
      .filter((x) => x[4] <= R && ICONS[x[2]] && (!zoomPh() || (ZS.icons ? ZS.icons.includes(x[3]) : !ZS.rank || x[4] <= ZS.rank || x[4] === 4))).map((x) => ({ x, p: pj(x[0], x[1]) })).filter((o) => inView(o.p, -8))
      .map((o) => ({ kind: "icon", x: o.x, p: o.p, r: o.x[4], o: 0, d: near(o.p) })).filter((o) => o.d <= reach(o.r));
    // (ZS.near: within that many real km of a station on the line)
    const kmTo = (la, lo) => Math.min(...S.map((st) => Math.hypot((st.lat - la) * 111, (st.lon - lo) * 111 * Math.cos(la * Math.PI / 180))));
    cand.push(...(zoomPh() && ZS.near ? icons.filter((o) => kmTo(o.x[0], o.x[1]) <= ZS.near) : icons));
    // named lakes are items (parks and landmarks are just their pictogram: no area drawn round them)
    const areas = water.filter((x) => x.c.length && x.n).map((x) => ({ ...x, t: "water", r: 1 }));
    for (const x of areas) {
      if ((x.r || 1) > R) continue;
      const pts = x.c.map((q) => pj(q[0], q[1])), bb = bbOf(pts);
      if (!visible(bb) || Math.max(bb[2] - bb[0], bb[3] - bb[1]) < 7) continue;
      if (!x.n) continue;
      const d = Math.min(...pts.filter((p) => inView(p, 20)).map(near), Infinity);
      if (d > reach(x.r || 1)) continue;
      cand.push({ kind: "area", t: x.t, pts, r: x.r || 1, o: 1, d, names: [{ text: x.n, cls: x.t, spots: nameSpots(x, pts, bb) }] });
    }
    for (const x of [...(SC.rivers || []), ...own.filter((x) => x.t === "river").map((x) => ({ ...x, c: x.coords, n: x.label }))]) {
      // zoomed far out (rank 1 only), just the big rivers, thinner and without names
      if ((x.r || 1) > R || (R === 1 && (x.w || 4) < 6)) continue;
      const pts = x.c.map((q) => pj(q[0], q[1])), vis = pts.filter((p) => inView(p, 10));
      if (!vis.length) continue;
      const mids = pts.slice(1).map((p, i) => [(p[0] + pts[i][0]) / 2, (p[1] + pts[i][1]) / 2]).filter((p) => inView(p, -20)).sort(byCentre);
      const d = Math.min(...[...vis, ...mids].map(near));
      if (d > reach(x.r || 1)) continue;
      cand.push({ kind: "river", pts, w: x.w || 4, r: x.r || 1, o: 2, d, names: x.n && R > 1 && mids.length ? [{ text: x.n, cls: "water", spots: mids, river: x.w || 4 }] : [] });
    }
    cand.sort((a, b) => a.r - b.r || a.o - b.o || a.d - b.d);
    // zoomed in on a phone the view shows ~6 stations of a drawing of the whole line: every landmark near the line is
    // tried (the ones that would cover the track, a name or another landmark still drop out)
    const max = zoomPh() ? ZS.max : SC_MAX;
    const pick = cand.slice(0, max);
    scPick = { icons: pick.filter((c) => c.kind === "icon"), spare: cand.slice(max).filter((c) => c.kind === "icon"), names: [],
      rivers: pick.filter((c) => c.kind === "river") };
    for (const c of pick) {
      if (c.kind === "sea") {
        // one path, filled even-odd: islands and lakes of land are just more rings
        el("path", { class: "sc-water", "fill-rule": "evenodd", d: c.shapes.map(ringPath).join("") }, g);
        if (c.names.length) scPick.names.push({ alt: c.names }); // one sea name: the first that fits
      } else if (c.kind === "area") {
        el("path", { class: "sc-" + c.t, d: areaPath(c.pts) }, g);
        scPick.names.push({ alt: c.names });
      } else if (c.kind === "river") {
        el("path", { class: "sc-river", d: scPath(c.pts), style: `stroke-width:${f1(c.w * Math.min(1, Math.max(0.45, KM / 10)))}` }, g);
        scPick.names.push({ alt: c.names });
      }
    }
    scPick.areaG = g;
    return top;
  }
  // Pictograms and names, placed after the stations' names exist so nothing lands on them.
  function placeScene(top, thruTags) {
    // obstacles in a coarse grid: [x0, y0, x1, y1] boxes
    const CELL = 40, cells = new Map();
    const keys = (b) => { const r = []; for (let i = Math.floor(b[0] / CELL); i <= Math.floor(b[2] / CELL); i++) for (let j = Math.floor(b[1] / CELL); j <= Math.floor(b[3] / CELL); j++) r.push(i + "," + j); return r; };
    const add = (b) => { for (const k of keys(b)) (cells.get(k) || cells.set(k, []).get(k)).push(b); };
    const hit = (b) => b[0] < 2 || b[1] < 2 || b[2] > W - 2 || b[3] > H - 2 ||
      keys(b).some((k) => (cells.get(k) || []).some((o) => b[0] < o[2] && o[0] < b[2] && b[1] < o[3] && o[1] < b[3]));
    const line = (x1, y1, x2, y2, r) => { // a stroke as a row of small boxes
      const n = Math.max(1, Math.ceil(Math.hypot(x2 - x1, y2 - y1) / 6));
      for (let k = 0; k <= n; k++) { const x = x1 + (x2 - x1) * k / n, y = y1 + (y2 - y1) * k / n; add([x - r, y - r, x + r, y + r]); }
    };
    // (zoomed phone map with zoomScene: more room round the track, dots, names and rivers, so the few landmarks sit
    // clear of everything)
    const zp = zoomPh(), mg = zp ? 3 : 0;
    for (const s of segs) line(+s.getAttribute("x1"), +s.getAttribute("y1"), +s.getAttribute("x2"), +s.getAttribute("y2"), 7 + mg);
    if (zp) for (const r of scPick.rivers || []) for (let k = 1; k < r.pts.length; k++) line(...r.pts[k - 1], ...r.pts[k], r.w / 2);
    for (const s of map.querySelectorAll("line.thru")) line(+s.getAttribute("x1"), +s.getAttribute("y1"), +s.getAttribute("x2"), +s.getAttribute("y2"), 5 + mg);
    for (const [x, y] of P) add([x - 9 - mg, y - 9 - mg, x + 9 + mg, y + 9 + mg]);
    const boxes = labels.map((t) => t.classList.contains("minor") ? null : t.getBBox()); // one layout for all
    labels.forEach((t, i) => {
      const b = boxes[i];
      if (!b || !b.width) return;
      const tr = t.getAttribute("transform");
      if (!tr) { add([b.x - 3 - mg * 1.5, b.y - 1 - mg, b.x + b.width + 3 + mg * 1.5, b.y + b.height + 1 + mg]); return; }
      // slanted (phone-width) names: a row of boxes along the turned text
      const m = /rotate\(([-\d.]+) ([-\d.]+) ([-\d.]+)\)/.exec(tr), a = +m[1] * Math.PI / 180, ox = +m[2], oy = +m[3];
      const turn = (x, y) => [ox + (x - ox) * Math.cos(a) - (y - oy) * Math.sin(a), oy + (x - ox) * Math.sin(a) + (y - oy) * Math.cos(a)];
      const cy = b.y + b.height / 2, n = Math.ceil(b.width / 10);
      for (let k = 0; k <= n; k++) { const [x, y] = turn(b.x + b.width * k / n, cy); add([x - 10, y - 10, x + 10, y + 10]); }
    });
    for (const [k, , x, y, anchor] of thruTags) {
      const w = textW(window.LINES[k].ja, THRU_F) + 10, x0 = anchor === "start" ? x : anchor === "end" ? x - w : x - w / 2;
      add([x0 - 3 - mg * 2, y - THRU_H / 2 - 3 - mg * 2, x0 + w + 3 + mg * 2, y + THRU_H / 2 + 3 + mg * 2]);
    }
    for (const sel of [".scale", ".north"]) {
      const g = map.querySelector(sel);
      if (!g || g.style.display === "none") continue;
      const b = g.getBBox(), m = /translate\(([-\d.]+) ([-\d.]+)\)/.exec(g.getAttribute("transform") || ""), dx = m ? +m[1] : 0;
      add([b.x + dx - 6, b.y - 6, b.x + b.width + dx + 6, b.y + b.height + 6]);
    }
    for (const t of map.querySelectorAll("text.palace-t, text.chuo-t")) { const b = t.getBBox(); add([b.x - 2, b.y - 1, b.x + b.width + 2, b.y + b.height + 1]); }

    const nameBox = (x, y, text, anchor) => { // y is the baseline
      const w = textW(text, SC_F), x0 = anchor === "start" ? x : anchor === "end" ? x - w : x - w / 2;
      return [x0 - 2, y - SC_F + 1, x0 + w + 2, y + 3];
    };
    const name = (cls, x, y, text, anchor) => {
      el("text", { class: "sc-t " + cls, x: f1(x), y: f1(y), "text-anchor": anchor }, top).textContent = text;
    };
    // the chosen pictograms; one that can't be placed gives its slot to the next one in line
    const used = new Set(), placed = new Set(), s = (zp ? 22 : SC_ICON) * MAP_IS, h = s / 2, IF = SC_F * MAP_IS;
    const icBox = (x, y, text, anchor) => { // a pictogram's name (MAP_IS), as nameBox; y is the baseline
      const w = textW(text, IF), x0 = anchor === "start" ? x : anchor === "end" ? x - w : x - w / 2;
      return [x0 - 2, y - IF + 1, x0 + w + 2, y + 3];
    };
    const defs = el("defs", {}, top);
    // (zoomed phone map: a famous place right by a station is often just under the track or a name there, so its
    // pictogram may sit a step off its real spot, at most about two and a half kilometres, and never across the track)
    const nudge = zoomPh() ? Array.from({ length: (ZS.nudge || 2.5) * 8 + 1 }, (_, i) => i / 8 * KM).flatMap((d) => d ? Array.from({ length: 16 }, (_, k) => [Math.cos(k * Math.PI / 8) * d, Math.sin(k * Math.PI / 8) * d]) : [[0, 0]]) : [[0, 0]];
    const spots = []; // pictograms placed so far (zoomed phone map: kept ZS.gap apart)
    const tryIcon = ({ x, p }) => {
      if (placed.has(x[3])) return false;
      if (zoomPh() && spots.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < ZS.gap)) return false;
      let px, py, ib, ok;
      // which side of the track the place really is (the nearest station and the way the line runs there)
      let si = 0;
      P.forEach((q, i) => { if (Math.hypot(q[0] - p[0], q[1] - p[1]) < Math.hypot(P[si][0] - p[0], P[si][1] - p[1])) si = i; });
      const A = P[Math.max(0, si - 1)], B = P[Math.min(N - 1, si + 1)];
      const side = (q) => Math.sign((B[0] - A[0]) * (q[1] - P[si][1]) - (B[1] - A[1]) * (q[0] - P[si][0]));
      // (a place that the drawn line passes right by may go either side)
      const s0 = Math.abs((B[0] - A[0]) * (p[1] - P[si][1]) - (B[1] - A[1]) * (p[0] - P[si][0])) / (Math.hypot(B[0] - A[0], B[1] - A[1]) || 1) < KM / 8 ? 0 : side(p);
      for (const [dx, dy] of nudge) {
        [px, py] = [p[0] + dx, p[1] + dy];
        if (zp && s0 && side([px, py]) !== s0) continue;
        ib = [px - h + 2, py - h + 2, px + h - 2, py + h - 2];
        if (hit(ib)) continue;
        const tries = [[px, py + h + IF + 1, "middle"], [px, py - h - 4, "middle"], [px + h + 3, py + 4 * MAP_IS, "start"], [px - h - 3, py + 4 * MAP_IS, "end"]];
        ok = tries.find(([lx, ly, an]) => !hit(icBox(lx, ly, x[3], an)));
        if (ok) break;
      }
      if (!ok) return false;
      if (!used.has(x[2])) {
        used.add(x[2]);
        const sym = el("symbol", { id: "sym-" + x[2], viewBox: "0 0 24 24" }, defs), [line, fill] = ICONS[x[2]];
        if (fill) el("path", { class: "f", d: fill }, sym);
        el("path", { d: line }, sym);
      }
      el("use", { class: "sc-ic", href: "#sym-" + x[2], x: f1(px - h), y: f1(py - h), width: s, height: s }, top);
      name("ic", ok[0], ok[1], x[3], ok[2]);
      add(ib); add(icBox(...ok.slice(0, 2), x[3], ok[2]));
      placed.add(x[3]); spots.push(p);
      return true;
    };
    const spare = [...scPick.spare];
    if (zp && ZS.total) {
      // (ZS.total, William 2026-12-20: "10 landmark" for the whole line, spread out, never more than 2 in any 3 stations
      // in a row) the line is cut into `total` even stretches by station; each stretch gets its most famous place that
      // fits, then any slots left go to the next best places where the 3-station rule still allows one
      const all = [...scPick.icons, ...scPick.spare], at = new Map(), took = [];
      const stn = (p) => { let k = 0; P.forEach((q, i) => { if (Math.hypot(q[0] - p[0], q[1] - p[1]) < Math.hypot(P[k][0] - p[0], P[k][1] - p[1])) k = i; }); return k; };
      for (const c of all) at.set(c, stn(c.p));
      const win = (i) => { // the busiest run of 3 stations that a place by station i would join
        let m = 0;
        for (let a = i - 2; a <= i; a++) {
          const lo = LINE.loop ? a : Math.max(0, a), n = took.filter((j) => { const d = LINE.loop ? ((j - lo) % N + N) % N : j - lo; return d >= 0 && d <= 2; }).length;
          m = Math.max(m, n);
        }
        return m;
      };
      const best = (a, b) => a.r - b.r || a.d - b.d;
      const tryAt = (c) => { const i = at.get(c); if (win(i) >= 2 || !tryIcon(c)) return false; took.push(i); return true; };
      const T = Math.min(ZS.total, N);
      for (let k = 0; k < T && took.length < ZS.total; k++) {
        const lo = Math.floor(k * N / T), hi = Math.floor((k + 1) * N / T);
        all.filter((c) => at.get(c) >= lo && at.get(c) < hi && !placed.has(c.x[3])).sort(best).find(tryAt);
      }
      for (const c of all.filter((c) => !placed.has(c.x[3])).sort(best)) { if (took.length >= ZS.total) break; tryAt(c); }
    } else for (const ic of scPick.icons) if (!tryIcon(ic)) while (spare.length && !tryIcon(spare.shift()));
    // names of the sea, lakes and rivers
    // zoomed phone map with zoomScene.areas: faint ward and city names where they fit (quiet context, no icon)
    const pjA = zp && ZS.areas ? scProj() : null;
    const wards = []; // (kept well apart from each other and from the landmarks, so they never stack)
    if (pjA) for (const [la, lo, text] of ZS.areas) {
      const [x0, y0] = pjA(la, lo), w = textW(text, SC_F) * 1.6; // (.ward: wider letter spacing)
      // (a ward's middle is often under the track, so its name may sit up to ~2 km off it, on either side)
      const far = (x, y) => wards.every((q) => Math.hypot(q[0] - x, q[1] - y) >= 110) && spots.every((q) => Math.hypot(q[0] - x, q[1] - y) >= 60);
      for (const [dx, dy] of [0, .5, 1, 1.5, 2].flatMap((d) => d ? Array.from({ length: 8 }, (_, k) => [Math.cos(k * Math.PI / 4) * d * KM, Math.sin(k * Math.PI / 4) * d * KM]) : [[0, 0]])) {
        if (!far(x0 + dx, y0 + dy)) continue;
        const x = x0 + dx, y = y0 + dy, b = [x - w / 2 - 6, y - SC_F - 5, x + w / 2 + 6, y + 9];
        if (hit(b)) continue;
        el("text", { class: "sc-t ward", x: f1(x), y: f1(y), "text-anchor": "middle" }, top).textContent = text;
        add(b); wards.push([x, y]);
        break;
      }
    }
    for (const nm of scPick.names) {
      done: for (const alt of nm.alt) for (const [x, y] of alt.spots) {
        const tries = alt.river ? [[x, y - alt.river / 2 - 4], [x, y + alt.river / 2 + SC_F + 1]] : [[x, y + 4], [x, y - 8], [x, y + 16]];
        const ok = tries.find(([lx, ly]) => !hit(nameBox(lx, ly, alt.text, "middle")));
        if (!ok) continue;
        name(alt.cls, ok[0], ok[1], alt.text, "middle");
        add(nameBox(ok[0], ok[1], alt.text, "middle"));
        break done;
      }
    }
  }

  function buildMap(orient) {
    MAP_VIEW = sizeView(!!ZK);
    mapSizes(sizesFor(MAP_VIEW));
    map.replaceChildren();
    dots = []; labels = []; segs = [];
    layout(orient);
    map.setAttribute("viewBox", `0 0 ${W} ${H}`);
    const scTop = buildSceneAreas();
    // 1 km grid (turned with the map): one path per direction, not a <line> per km (that was up to 7,000
    // elements on the longest lines, all redrawn whenever the map was). Where the lines are under 2 units apart
    // (the long Shinkansen maps) they only add up to an even tint, so that tint is drawn as one rectangle
    // instead, about as strong as the lines were (0.9 × 1 - 0.93^(2/KM), measured at 1x–3x).
    const grid = el("g", { class: "grid" }, map);
    const [ox, oy] = MC.type === "fit" || ZK ? P[0] : [MC.padL || 0, MC.padT || 0], R2 = Math.hypot(W, H) * 1.5;
    if (ROT) grid.setAttribute("transform", `rotate(${(-ROT * 180 / Math.PI).toFixed(2)} ${ox} ${oy})`);
    const gx = ox - Math.ceil(R2 / KM) * KM, gy = oy - Math.ceil(R2 / KM) * KM, f1 = (v) => v.toFixed(1);
    if (KM < 2) {
      el("rect", { x: f1(gx), y: f1(gy), width: f1(ox + R2 - gx), height: f1(oy + R2 - gy), "fill-opacity": (0.9 * (1 - Math.pow(0.93, 2 / KM))).toFixed(3) }, grid);
    } else {
      let dv = "", dh = "";
      for (let x = gx; x < ox + R2; x += KM) dv += `M${f1(x)} ${f1(oy - R2)}V${f1(oy + R2)}`;
      for (let y = gy; y < oy + R2; y += KM) dh += `M${f1(ox - R2)} ${f1(y)}H${f1(ox + R2)}`;
      el("path", { d: dv }, grid);
      el("path", { d: dh }, grid);
    }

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

    map.appendChild(scTop); // pictograms and names: under the track, filled in at the end (placeScene)

    // track
    const xy = (p) => p.map((v) => v.toFixed(1)).join(",");
    if (BR) { // one polyline per run; a branch run starts at its junction
      let run = [P[0]];
      const flush = () => { if (run.length > 1) el("polyline", { class: "track", points: run.map(xy).join(" ") }, map); };
      for (let i = 1; i < N; i++) { if (isBr(i)) { if (LB && i === M) run.push(P[0]); flush(); run = [P[S[i].from]]; } run.push(P[i]); }
      flush();
    } else el(LOOP ? "polygon" : "polyline", { class: "track", points: (TO != null ? [...P, P[TO]] : P).map(xy).join(" ") }, map);
    for (let i = 0; i < (LOOP || TO != null ? N : N - 1); i++) {
      const close = LB && i === N - 1; // a loop with branches: the last segment closes the loop
      const a = close ? P[M - 1] : P[BR ? trk(i + 1) : i], b = close ? P[0] : P[nextOf(i)];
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
    const LP = TO != null ? P.slice(TO) : LB ? P.slice(0, M) : P;
    const cx = LP.reduce((t, p) => t + p[0], 0) / LP.length, cy = LP.reduce((t, p) => t + p[1], 0) / LP.length;
    const defSide = LOOP ? null : (MC.side || "r");
    const gl = el("g", {}, map), gd = el("g", {}, map), lbDir = [];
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
        const m = MAP_MS, l = MAP_LS, lx = x + (dn ? (up ? -7 * m : 7 * m) : (up ? 6 * m : -6 * m)), ly = y + (dn ? (up ? -7 * m : 7 * m + 6 * l) : (up ? -6 * m - 6 * l : 9 * m + 13 * l));
        const t = el("text", {
          class: "lb" + (shown && !shown.has(i) ? " minor" : ""), x: lx, y: ly, "text-anchor": up === !dn ? "start" : "end",
          transform: `rotate(${dn ? 45 : -45} ${lx} ${ly})`
        }, gl);
        t.textContent = S[i].ja; labels.push(t);
        dots.push(el("circle", { class: "dot", cx: x, cy: y, r: DOT_R }, gd));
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
      lbDir[i] = [ux, uy];
      const t = el("text", {
        class: "lb" + (shown && !shown.has(i) ? " minor" : ""), x: x + ux * LB_GAP, y: y + uy * LB_GAP + LB_DROP + uy * LB_DROP,
        "text-anchor": ux > 0.3 ? "start" : ux < -0.3 ? "end" : "middle"
      }, gl);
      t.textContent = S[i].ja;
      labels.push(t);
      dots.push(el("circle", { class: "dot", cx: x, cy: y, r: DOT_R }, gd));
    });

    // Station names keep clear of the track: each tries its usual side first, then the other sides round its dot
    // (nearest first), and takes the first spot that touches no track, no other dot, no through-running line or
    // tag, no map edge and no name placed before it. Ends and busy stations choose first. (Not the slanted phone names.)
    if (!(ORIENT === "h" && TO == null)) {
      const CELL = 40, cells = new Map();
      const keys = (b) => { const r = []; for (let i = Math.floor(b[0] / CELL); i <= Math.floor(b[2] / CELL); i++) for (let j = Math.floor(b[1] / CELL); j <= Math.floor(b[3] / CELL); j++) r.push(i + "," + j); return r; };
      const add = (b, who) => { b.who = who; for (const k of keys(b)) (cells.get(k) || cells.set(k, []).get(k)).push(b); };
      const cost = (b, i) => {
        let c = b[0] < 2 || b[1] < 2 || b[2] > W - 2 || b[3] > H - 2 ? 8 : 0;
        const seen = new Set();
        for (const k of keys(b)) for (const o of cells.get(k) || []) {
          if (seen.has(o) || o.who === i || !(b[0] < o[2] && o[0] < b[2] && b[1] < o[3] && o[1] < b[3])) continue;
          seen.add(o); c += o.w || 1;
        }
        return c;
      };
      const stroke = (x1, y1, x2, y2, r, who) => {
        const n = Math.max(1, Math.ceil(Math.hypot(x2 - x1, y2 - y1) / 5));
        for (let k = 0; k <= n; k++) { const x = x1 + (x2 - x1) * k / n, y = y1 + (y2 - y1) * k / n; add([x - r, y - r, x + r, y + r], who); }
      };
      // a station's own dot and the track right at it don't count against its name
      for (const s of segs) {
        const x1 = +s.getAttribute("x1"), y1 = +s.getAttribute("y1"), x2 = +s.getAttribute("x2"), y2 = +s.getAttribute("y2");
        stroke(x1, y1, x2, y2, 4 * MAP_MS, -1);
      }
      for (const s of map.querySelectorAll("line.thru")) stroke(+s.getAttribute("x1"), +s.getAttribute("y1"), +s.getAttribute("x2"), +s.getAttribute("y2"), 4 * MAP_MS, -1);
      P.forEach(([x, y], i) => add([x - DOT_R - 1.5, y - DOT_R - 1.5, x + DOT_R + 1.5, y + DOT_R + 1.5], i));
      for (const [k, , x, y, anchor] of thruTags) {
        const w = textW(window.LINES[k].ja, THRU_F) + 10, x0 = anchor === "start" ? x : anchor === "end" ? x - w : x - w / 2;
        add([x0 - 2, y - THRU_H / 2 - 2, x0 + w + 2, y + THRU_H / 2 + 2], -1);
      }
      add([14, H - 44, 130, H - 6], -1); // scale bar
      add([W - 48, 4, W - 12, 54], -1); // north arrow
      const bb = labels.map((t) => t.classList.contains("minor") ? null : t.getBBox()); // one layout for all
      const rank = S.map((s, i) => i).sort((a, b) => (b === 0 || b === N - 1) - (a === 0 || a === N - 1) || S[b].tr.length - S[a].tr.length || a - b);
      for (const i of rank) {
        const b = bb[i], d0 = lbDir[i];
        if (!b || !b.width || !d0) continue;
        const [px, py] = P[i], t = labels[i], asc = +t.getAttribute("y") - b.y, a0 = Math.atan2(d0[1], d0[0]);
        const at = (a) => {
          const ux = Math.cos(a), uy = Math.sin(a), x = px + ux * LB_GAP, y = py + uy * LB_GAP + LB_DROP + uy * LB_DROP;
          const an = ux > 0.3 ? "start" : ux < -0.3 ? "end" : "middle", x0 = an === "start" ? x : an === "end" ? x - b.width : x - b.width / 2;
          return { x, y, an, box: [x0 - 1, y - asc + 3, x0 + b.width + 1, y - asc + b.height - 3] };
        };
        let best = null;
        // (very long lines, vThin: names stay on their side; one that doesn't fit is hidden below instead)
        for (const k of MC.vThin && ORIENT === "v" ? [0] : [0, 1, -1, 2, -2, 3, -3, 4]) {
          const o = at(a0 + k * Math.PI / 4), c = cost(o.box, i) + Math.abs(k) * 0.01;
          if (!best || c < best.c) best = { ...o, c };
          if (c < 1) break;
        }
        t.setAttribute("x", f1(best.x)); t.setAttribute("y", f1(best.y)); t.setAttribute("text-anchor", best.an);
        best.box.w = 3; add(best.box, i); // names weigh more than the track: two names never share a spot
      }
    }

    // LINE.map.vThin (opt-in, for very long lines): on the tall (desktop) layout, a label that would touch
    // another label (or, for a station with less than two transfers, another station's dot) shows only while
    // it's current. The ends and the stations with most transfers are placed first; `side` moves a label.
    if (ORIENT === "v" && MC.vThin && !LOOP) {
      const box = (t) => { const b = t.getBBox(); return b.width ? [b.x - 2, b.y + 2, b.x + b.width + 2, b.y + b.height - 2] : null; };
      const hit = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
      const rank = S.map((s, i) => i).sort((a, b) => (b === 0 || b === N - 1) - (a === 0 || a === N - 1) || S[b].tr.length - S[a].tr.length || a - b);
      const kept = [], bb = labels.map((t) => box(t)); // all measured first: one measurement after each change lays the map out again
      for (const i of rank) {
        const b = bb[i];
        if (!b) continue;
        const free = i === 0 || i === N - 1 || S[i].tr.length > 1; // ends and junctions may cross the track
        const clash = kept.some((k) => hit(b, k)) || (!free && P.some(([x, y], j) => j !== i && hit(b, [x - DOT_R, y - DOT_R, x + DOT_R, y + DOT_R])));
        if (clash) labels[i].classList.add("minor"); else kept.push(b);
      }
    }

    // crowded lines (dots closer than they are wide): a station whose name is hidden hides its dot too; the marker
    // still shows where you are
    if (P.some((p, i) => i && Math.hypot(p[0] - P[i - 1][0], p[1] - P[i - 1][1]) < 15 * MAP_MS))
      labels.forEach((t, i) => { if (t.classList.contains("minor") && i && i !== N - 1) dots[i].classList.add("mi"); });

    for (const [k, i, x, y, anchor] of thruTags) thruTag(map, k, i, x, y, anchor, THRU_F);

    newMarker();

    // scale + north (the bar is a round distance long enough to read: 1 km is a few pixels on the long lines)
    const sc = el("g", { class: "scale" }, map);
    if (MC.even) sc.style.display = "none"; // distances are schematic
    const scKm = Core.scaleKm(KM);
    el("line", { x1: 24, y1: H - 22, x2: 24 + KM * scKm, y2: H - 22 }, sc);
    el("text", { x: 32 + KM * scKm, y: H - 18 }, sc).textContent = `${scKm}km`;
    const no = el("g", { class: "north" }, map);
    if (ORIENT === "h" && TO == null) no.setAttribute("transform", `translate(${60 - W} 0)`); // top-left, away from the first station
    if (ROT) no.setAttribute("transform", `rotate(${(-ROT * 180 / Math.PI).toFixed(2)} ${W - 30} 36)`);
    el("path", { d: `M${W - 30},30 l7,18 l-7,-5 l-7,5 z` }, no);
    el("text", { x: W - 30, y: 22, "text-anchor": "middle" }, no).textContent = "N";

    placeScene(scTop, thruTags);
    if (debugSizes.show) debugSizes.show(); // ?debug: the panel names the view just drawn
    // the coast and lakes are OpenStreetMap's (ODbL asks for the credit where the map is shown)
    if (scPick.areaG.querySelector(".sc-water")) el("text", { class: "osm", x: W - 4, y: H - 4, "text-anchor": "end" }, map).textContent = "© OpenStreetMap";

    // tap targets on top
    P.forEach(([x, y], i) => {
      const h = el("circle", { class: "hit", cx: x, cy: y, r: 14 * MAP_MS }, map);
      el("title", {}, h).textContent = `${S[i].ja} ${S[i].en}`;
      h.addEventListener("click", () => goManual(i));
    });
    // through-running tags above the tap targets: a tag next to the end station was under its circle, so a tap
    // on the tag picked the station instead of opening the other line's page
    for (const t of map.querySelectorAll(".thru-t")) map.appendChild(t);
  }

  // ── list + segment bar ────────────────────
  const listEl = $("list"), segBar = $("segs");
  const rows = [], cells = [];
  function buildList() {
    segBar.style.gridTemplateColumns = `repeat(${N}, 1fr)`;
    // (William, 2026-12-20) every station that has a melody shows its name after the station's own; a station
    // with none (メロディなし) or not recorded yet stays blank (the station name never shrinks for it; a long melody
    // name is cut with …, and on phones the station number steps aside for it)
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
    renderMelTags();
  }
  // The melody names in the list follow what each station plays now: ⇄ 現行 / 旧メロ and the ride direction.
  let melTagKey = "";
  function renderMelTags() {
    const key = `${swap}|${dir}`;
    if (key === melTagKey) return;
    melTagKey = key;
    S.forEach((s, i) => {
      const st = rows[i].st, m = melOf(s);
      let t = st.querySelector(".mel");
      if (m) {
        if (!t) { t = document.createElement("span"); t.className = "mel"; st.append(t); }
        t.textContent = window.MELODIES[m] || m;
      } else if (t) t.remove();
    });
  }

  // ── rendering ─────────────────────────────
  const spans = (text) => [...text].map((c) => c === " " || c === "-" ? '<span class="gap"></span>' : `<span>${c}</span>`).join("");

  // Station names always stay on one line, however long (京都市役所前 → KYOTO SHIYAKUSHO MAE): when the text is wider
  // than its box, first the gaps between letters close up (down to `gapTo` em, for the spaced-out romaji), then
  // the font shrinks just enough. The text is measured on a canvas and the box width comes from a ResizeObserver,
  // so a station change never forces a layout; the CSS sizes are the starting point, refitted when the box resizes
  // or the web font arrives.
  const measure = document.createElement("canvas").getContext("2d");
  const box = new Map(); // element → { w, f, font }: content width, CSS font size and font, read when its box resizes
  function fitLine(el, gapFrom = 0, gapTo = gapFrom) {
    el.style.fontSize = ""; el.style.removeProperty("--gap");
    const b = box.get(el);
    if (!b || !b.w) return; // not shown yet: fitted when it appears
    measure.font = b.font;
    // width at 1px font size: the letters, the .4em word gaps, and `n - 1` flex gaps of g em
    const kids = el.children.length ? [...el.children] : null;
    const a = kids ? kids.reduce((t, c) => t + (c.classList.contains("gap") ? 0.4 : measure.measureText(c.textContent).width / 100), 0)
      : measure.measureText(el.textContent).width / 100;
    const n = kids ? Math.max(0, kids.length - 1) : 0, room = b.w * 0.98;
    if (b.f * (a + n * gapFrom) <= room) return;
    const g = n ? (room / b.f - a) / n : -1;
    if (g >= gapTo) { el.style.setProperty("--gap", g.toFixed(3) + "em"); return; }
    if (n) el.style.setProperty("--gap", gapTo + "em");
    el.style.fontSize = (room / (a + n * gapTo)).toFixed(2) + "px";
  }
  const signEls = () => [$("ja"), $("en"), $("annName")];
  const fitSign = () => { fitLine($("ja"), 0.12, 0); fitLine($("en"), 0.45, 0.12); fitLine($("annName")); };
  // the sizes the CSS gives (they follow the screen: cqw, vh, media queries), read with the fitting taken off
  function readSign() {
    const els = signEls();
    for (const el of els) { el.style.fontSize = ""; el.style.removeProperty("--gap"); }
    for (const el of els) {
      const cs = getComputedStyle(el), w = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      box.set(el, { w, f: parseFloat(cs.fontSize), font: `${cs.fontWeight} 100px ${cs.fontFamily}` });
    }
    fitSign();
  }
  let signWs = "";
  const fitRO = new ResizeObserver(() => {
    const ws = signEls().map((el) => el.clientWidth).join(); // the observer runs after layout: no extra layout here
    if (ws !== signWs) { signWs = ws; readSign(); }
  });
  // The station list: fitted when its box resizes (not on a station change), so it can read the layout directly.
  function fitList() {
    const nms = rows.map((r) => r.st.querySelector(".nm"));
    for (const nm of nms) nm.style.fontSize = "";
    // read all, then write all (one layout per pass); a second pass catches text that doesn't scale evenly
    let left = nms;
    for (let pass = 0; pass < 3 && left.length; pass++) {
      const m = left.map((nm) => [nm.clientWidth, nm.scrollWidth, parseFloat(getComputedStyle(nm).fontSize)]);
      left = left.filter((nm, i) => {
        const [cw, sw, f] = m[i];
        if (!cw || sw <= cw) return false;
        nm.style.fontSize = (f * cw / sw * 0.97).toFixed(2) + "px";
        return true;
      });
    }
  }

  const hereHash = Core.hereHash;
  // Shinkansen: the panel names them just 新幹線 (the line goes underneath). Only the Shinkansen with a page here,
  // 東海道 (SKT), 山陽 (SKS), 東北 (SKH) and 北海道 (SKHK), get a chip, one each, linking to their page; the Shinkansen lines taken off
  // the site (SKY SKA SKJ SKR SKK SKN) are left off the panel. Lines with their own page come first, and lines whose
  // page is this one are left off (see core.js).
  const chips = (s) => Core.chips(s, window.LINES, HERE);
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
  // William (2026-12-23): the strip starts with its first card this much of a card in from the left edge, so it can
  // be read before it drifts off (0 = at the edge, 0.5 = half a card in, 1 = a whole card in)
  const LEAD = 0.5;
  // marquee state: three identical copies, the view stays inside the middle one, and moving by exactly one
  // copy's width (setW) shows the same pixels, so the jump back is invisible in both directions.
  // The auto slide is a transform animation on the track, which the GPU runs at the screen's own frame rate in
  // sub-pixel steps (a scrollLeft per frame moved in whole pixels, 0 or 1 a frame at this speed, and judders).
  // A touch turns the slide's offset back into scrollLeft, so the strip scrolls natively under the finger.
  const mq = { on: false, setW: 0, set: 0, held: false, anim: null, wait: 0 };
  function mqPut(box, x) { box.scrollLeft = x; mq.set = box.scrollLeft; }
  function mqWrap(box) {
    let x = box.scrollLeft;
    while (x >= 2 * mq.setW) x -= mq.setW;
    while (x < mq.setW) x += mq.setW;
    mqPut(box, x);
  }
  function mqRun(box) { // slide on from wherever the strip is now
    if (!mq.on || mq.held || mq.anim) return;
    mqWrap(box);
    const off = box.scrollLeft - mq.setW, ms = (mq.setW / SPEED) * 1000;
    mqPut(box, mq.setW);
    mq.anim = box.firstElementChild.animate([{ transform: "translateX(0)" }, { transform: `translateX(${-mq.setW}px)` }],
      { duration: ms, iterations: Infinity });
    mq.anim.currentTime = (off / SPEED) * 1000;
  }
  function mqStop(box) { // freeze the slide where it is on screen, as a scroll position
    clearTimeout(mq.wait); mq.wait = 0;
    if (!mq.anim) return;
    const off = ((mq.anim.currentTime || 0) * SPEED / 1000) % mq.setW;
    mq.anim.cancel(); mq.anim = null;
    if (mq.on) mqPut(box, mq.setW + off);
  }
  function mqLater(box) { // pick up again a few seconds after the last touch / swipe
    if (!mq.on) return;
    mqStop(box);
    mq.wait = setTimeout(() => { mq.wait = 0; mqRun(box); }, RESUME_MS);
  }
  function mqHold() { if (mq.on) { mq.held = true; mqStop($("lines")); } }
  function mqRelease() { if (mq.on) { mq.held = false; mqLater($("lines")); } }
  function mqOff() { // the walk to another line: stop sliding, leave the strip as it looks
    mq.on = false; clearTimeout(mq.wait); mq.wait = 0;
    if (mq.anim) mq.anim.pause();
  }
  function renderLines() {
    const box = $("lines"), s = S[cur];
    box.classList.remove("marquee");
    mq.on = false; mq.held = false; clearTimeout(mq.wait); mq.wait = 0;
    if (mq.anim) { mq.anim.cancel(); mq.anim = null; }
    // desktop: the box's height doesn't depend on the station (see fixLinesHeight), so a new station measures nothing
    if (!phoneMQ.matches) { box.innerHTML = linesHTML(s); if (!lastLinesW) fixLinesHeight(); return; }
    box.style.minHeight = ""; lastLinesW = 0;
    const one = linesHTML(s);
    box.innerHTML = `<div class="track">${one}</div>`;
    box.scrollLeft = 0;
    const setW = box.firstElementChild.scrollWidth;
    linesW = box.clientWidth; // the layout above already has it
    if (!chips(s).length || calmMQ.matches || setW <= linesW - 24) return;
    const dup = `<div class="dup" aria-hidden="true">${one.replace(/<a /g, '<a tabindex="-1" ')}</div>`;
    box.innerHTML = `<div class="track">${dup}${one}${dup}</div>`;
    box.classList.add("marquee");
    mq.setW = box.firstElementChild.scrollWidth / 3; // the copies lose the first one's left padding
    mq.on = true;
    const first = box.firstElementChild.querySelector(":scope > .line"); // the real copy's first card
    mqPut(box, mq.setW - LEAD * (first.offsetWidth + parseFloat(getComputedStyle(first).marginRight)));
    mqRun(box);
  }
  {
    const box = $("lines");
    // a scroll that isn't the one this code just made is the person swiping (or its momentum): wait for it
    box.addEventListener("scroll", () => {
      if (mq.on && Math.abs(box.scrollLeft - mq.set) > 1 && !mq.held) { mq.set = box.scrollLeft; mqLater(box); }
    }, { passive: true });
    box.addEventListener("touchstart", mqHold, { passive: true });
    box.addEventListener("touchend", mqRelease, { passive: true });
    box.addEventListener("touchcancel", mqRelease, { passive: true });
    box.addEventListener("wheel", () => mqLater(box), { passive: true });
    // mouse: drag the strip; a drag doesn't count as a click on the chip it started on
    let drag = null;
    box.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0 || !mq.on) return;
      mqHold(); // first, so the slide's offset is a scroll position to drag from
      drag = { x: e.clientX, left: box.scrollLeft, moved: false, id: e.pointerId };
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
  let linesW = 0; // the box width the lines were last drawn for (the ResizeObserver below redraws them when it changes)
  let lastLinesW = 0; // desktop: the box width its height was measured at (0: measure it at the next draw)
  function fixLinesHeight() {
    const box = $("lines");
    // every station's lines at once, in hidden copies of the box, so the page is laid out once rather than once
    // per station (on long lines that held up the page's start, and the door animation when arriving). Stations
    // with the same lines lay out the same, so each set is measured once. The copies sit in the page's flow right
    // below the box, so they get its width in the same layout that gives the box's own; with no height of their
    // own, and clipped, they move and scroll nothing, and they are gone again before anything is drawn.
    const sets = new Map();
    for (const s of S) { const h = linesHTML(s); sets.set(h.replace(/ (?:href|title|data-k)="[^"]*"/g, ""), h); }
    const probe = document.createElement("div");
    probe.setAttribute("aria-hidden", "true");
    probe.style.cssText = "height:0;overflow:hidden;visibility:hidden;pointer-events:none";
    probe.innerHTML = [...sets.values()].map((h) => `<div class="lines" style="min-height:0">${h}</div>`).join("");
    box.after(probe);
    const w = box.clientWidth;
    let max = 0;
    if (w) for (const d of probe.children) max = Math.max(max, d.offsetHeight);
    probe.remove();
    if (!w) return; // not shown: measured once it is (the ResizeObserver sees it appear)
    linesW = lastLinesW = w;
    box.style.minHeight = max + "px";
  }
  
  // Station number as [prefix, digits]: `pre` replaces the line code (`pre: ""` keeps a bare number, like 札幌 01 on the
  // 函館本線 page), and `n: null` marks a station without a
  // number (鹿児島本線 south of 荒尾), which shows "—" on the sign and nothing in the list.
  const numOf = (s) => Core.numOf(s, LINE);

  function renderSign(animate) {
    const s = S[cur];
    $("code").textContent = s.code;
    const [pre, no] = numOf(s);
    $("num").textContent = no || "—";
    $("num").previousElementSibling.textContent = pre; // e.g. "Mb" on 丸ノ内線's branch, "MM" past 横浜 on 東横線
    $("ja").innerHTML = spans(s.ja); // sized to fit its line by fitSign below
    $("en").innerHTML = spans(s.en.toUpperCase());
    if (!quick) renderLines(); // quick taps: once they stop (select)
    const nl = chips(s).length;
    $("lineCount").textContent = nl > 1 ? `${nl}路線` : "";
    renderMel(); renderMelTags();
    $("annName").textContent = s.ann === false ? "—" : s.en;
    fitSign();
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
      if (segs[i]) segs[i].classList.toggle("v", LB && i === N - 1 ? visited.has(M - 1) && visited.has(0)
        : BR ? visited.has(trk(i + 1)) && visited.has(i + 1) : v && visited.has(nextOf(i)));
      rows[i].li.classList.toggle("v", v);
      rows[i].li.classList.toggle("cur", c);
      rows[i].st.setAttribute("aria-label", `${S[i].ja}${v ? "（訪問済み）" : ""}`);
      cells[i].className = (v ? "v " : "") + (c ? "cur" : "");
    }
    placeMarker(P[cur]);
    zoomFollow();
    const n = visited.size, pct = Math.round(n / N * 100);
    $("count").textContent = n;
    $("meter").style.width = pct + "%";
    $("pct").textContent = n === N ? `${LINE.ja} ${LINE.done || "全駅！"} 🎉` : `${LINE.ja} ${pct}%`;
    store.set(K_("visited"), [...visited]);
    store.set(K_("cur"), cur);
    syncUrl();
    renderRide();
  }

  // Arriving at a station (by tap, arrow or auto ride) marks it visited.
  // Loops wrap around; lines stop at the two ends.
  // Taps in quick succession (William, 2026-12-14: tapping 次の駅 fast made the slide lag): the sign, the ride view
  // and the map follow every tap at once, but the heavier work, building and measuring the transfer strip (a
  // layout of the whole page while the rows slide) and loading the station's sound, waits until the taps stop.
  const QUICK_MS = 450, SETTLE_MS = 260;
  let lastPick = -Infinity, settleT = 0, quick = false;
  function select(i, play) {
    const was = cur, now = performance.now();
    quick = play && now - lastPick < QUICK_MS;
    if (play) lastPick = now;
    cur = R.fix(i);
    if (BR) came = cur !== was && R.nbrs(cur).includes(was) ? was : null;
    closePick();
    visited.add(cur);
    clearTimeout(settleT);
    renderSign(true);
    renderState();
    renderArrows();
    if (!quick) { if (play) playSeq(); else stopAudio(); return; }
    stopAudio();
    settleT = setTimeout(() => { quick = false; renderLines(); playSeq(); }, SETTLE_MS);
  }

  // ── audio: departure melody, then the train announcement ──
  const player = new Audio();
  let tok = 0, part = null, chain = false, onDone = null, audioLocked = false;
  // How long a station lasts when nothing plays (sound off, or the browser blocked it): about the time the train
  // takes to stop and go, not a whole melody (William, 2026-12-14: the old 3.2 s felt like a 5 s stall).
  const SILENT_MS = 1000;
  // Browsers block sound until the first tap: end this station quietly after a pause instead.
  function blocked(my) {
    if (my !== tok) return;
    const d = onDone;
    onDone = null; chain = false; tok++; setPart(null);
    if (d) autoTimer = setTimeout(d, SILENT_MS);
  }
  const unlock = () => { audioLocked = false; };
  document.addEventListener("pointerdown", unlock, true);
  document.addEventListener("keydown", unlock, true);
  // All the audio is in ../audio/: melodies (shared by every line, many stations use the same tune) in
  // audio/melodies/<mel>.mp3, announcements in audio/announcements/<this page's folder>/NN - <en>.mp3 (LINE.annNo
  // can renumber: Yamanote's Tokyo is 31).
  const url = (f) => f ? withV(encodeURI(f)) : "";
  const melUrl = (s) => url(Core.melFile(melOf(s)));
  const annUrl = (s) => url(Core.annFile(s, LINE, HERE));

  // Each audio button fills from left to right as its clip plays: a soft fill behind the text and a bright bar along
  // the bottom, two plain spans whose transform is set right here. (They used to be ::before / ::after reading a
  // custom property --p from the button; Safari doesn't always restyle a pseudo-element when that changes, so the
  // bars sat still or stuck part way. William, 2026-12-14.)
  let progRaf = 0;
  const progBars = {};
  for (const id of ["pMel", "pAnn"]) {
    progBars[id] = ["pfill", "pbar"].map((c) => {
      const el = document.createElement("span");
      el.className = c;
      el.setAttribute("aria-hidden", "true");
      $(id).prepend(el);
      return el;
    });
  }
  const setProg = (id, v) => {
    const t = `scaleX(${+v || 0})`;
    for (const el of progBars[id]) if (el.style.transform !== t) el.style.transform = t;
  };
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
      if (e && e.name === "NotAllowedError") { audioLocked = true; blocked(my); if (trip) renderMode(); return; }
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
  // Only the auto play (mode) button starts it; tapping a station, a play button or any other control
  // never does. ◀ / ▶ while it runs move one station and keep riding from there (goAuto). It stops by itself at the end of the line (a terminus in the riding direction;
  // once every station is visited on branched lines; back at the starting station after one lap on a loop).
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
    if (trip && !trip.done) {
      const leg = trip.legs[trip.k], left = leg.s.length - 1 - trip.pos, last = trip.k === trip.legs.length - 1;
      $("modeText").textContent = trip.changing ? "● 乗換中" : autoOn ? `● 乗車中 ${trip.k + 1}/${trip.legs.length}` : "▶ 乗車を再開";
      $("modeSub").textContent = trip.changing ? "のりかえ · TRANSFER" : !autoOn ? "TRIP · タップで再開"
        : audioLocked ? "音なし · 画面をタップ TAP FOR SOUND"
        : left ? `${S[leg.s[leg.s.length - 1]].ja}${last ? "まで" : "で乗換"} あと${left}駅` : last ? "まもなく到着" : "まもなく乗換";
      return;
    }
    $("modeText").textContent = autoOn ? "● 自動運転中" : "▶ 自動運転";
    $("modeSub").textContent = autoOn ? "AUTO · タップで手動" : "MANUAL · タップで自動";
  }
  function autoWait() {
    clearTimeout(autoTimer);
    if (soundOn && !audioLocked) playSeq(() => { autoTimer = setTimeout(autoStep, 700 / speed()); });
    else { stopAudio(); autoTimer = setTimeout(autoStep, SILENT_MS / speed()); }
  }
  // ── junctions: branched lines and the "6" ──
  // Where ◀ / ▶ lead from each station is R.ways in core.js. Branched lines: the track is a tree from station 0, ◀
  // goes toward station 0 (trk), ▶ away from it. At a junction (a station a branch starts from, or 都庁前 on the
  // 大江戸線's "6") the way on splits, so the arrow that has two or more ways on opens a picker (manual mode), and
  // auto mode picks the way by station number (R.waysOn, R.endOf, R.nextBy: see route() in core.js).
  // came: the station the ride last arrived from (null after a tap on a far station or a jump), so a junction
  // knows which way is "back" and which ways are on.
  let came = null;

  // Branch picker: a small panel over the controls listing the ways on from a junction.
  const pick = document.createElement("div");
  pick.className = "branchpick"; pick.hidden = true; pick.setAttribute("role", "dialog");
  pick.setAttribute("aria-label", "進路を選択 Choose a branch");
  $("next").parentElement.appendChild(pick);
  const numTxt = (s) => numOf(s).join("");
  // pickHeld: auto mode is paused while the picker is open (◀ / ▶ at a junction during a ride). Closing it without
  // a choice rides on from the junction.
  let pickHeld = false;
  function closePick() {
    pick.hidden = true; pick.innerHTML = "";
    if (pickHeld) { pickHeld = false; if (autoOn) autoWait(); }
  }
  function openPick(ways) {
    pick.innerHTML = `<div class="bp-head"><b>分岐</b><span>進路を選択 · CHOOSE A BRANCH</span><button type="button" class="bp-x" aria-label="閉じる Close">✕</button></div>`;
    for (const k of ways) {
      // a "6": at loopTo, down the tail (光が丘方面) or back round the loop to the last station (新宿方面)
      const end = BR ? R.endOf(cur, k) : k === N - 1 ? N - 1 : 0, n = S[k];
      // round a loop (no far end): LINE.loopWays names the two ways, [forward (the list order), back]
      const lw = LINE.loopWays || ["右回り", "左回り"];
      const name = end < 0 ? lw[k === (cur + 1) % M ? 0 : 1] : `${S[end].ja}方面`;
      const b = document.createElement("button");
      b.type = "button"; b.className = "bp-opt";
      b.innerHTML = `<b>${name}</b><small>次は ${numTxt(n)} ${n.ja}</small>`;
      b.addEventListener("click", () => { pickHeld = false; closePick(); dir = k === trk(cur) || (!BR && k === N - 1) ? -1 : 1; goMove(k, true); });
      pick.appendChild(b);
    }
    pick.querySelector(".bp-x").addEventListener("click", closePick);
    pick.hidden = false;
    pick.querySelector(".bp-opt").focus();
  }
  document.addEventListener("pointerdown", (e) => { if (!pick.hidden && !pick.contains(e.target) && !e.target.closest("#prev, #next")) closePick(); });
  // The arrows are plain 前の駅 / 次の駅. By hand (William, 2026-12-20) ◀ goes one station back along the list and turns
  // the train that way, ▶ one on; in auto mode (William, 2026-12-14) ▶ goes one station on the way the train is
  // heading (dir: the ride view's way, turned round with ⇄), ◀ one station back, and neither turns the train round.
  // 分岐 at a junction (and 分岐 · 選択 under it: it opens the picker), dimmed with nothing past the end of the line.
  // The page's own names for a loop's two ways (外回り / 内回り) are kept for the ride view's heading.
  const arrowTxt = {};
  for (const id of ["prev", "next"]) { const sp = $(id).querySelector("span"); arrowTxt[id] = sp ? sp.textContent : ""; }
  const loopName = (d) => arrowTxt[d > 0 ? "next" : "prev"].replace(/[◀▶]/g, "").trim();
  // At the end of a branched line, the dimmed 次の駅 turns into "<branch>へ" when a branch is still to ride (William,
  // 2026-12-14: at 小田原 with the 江ノ島線 unvisited it reads 江ノ島線へ and one tap goes to OE01 東林間). The
  // branch's name is `leg` on its first station (支線 without one). Same button, same size: only the words change.
  let brGo = -1;
  function renderArrows() {
    brGo = -1;
    for (const [id, d, word] of [["prev", -1, "PREV"], ["next", 1, "NEXT"]]) {
      const btn = $(id), sp = btn.querySelector("span"), sm = btn.querySelector("small");
      const w = R.ways(cur, autoOn ? d * dir : d, came); // by hand ◀ / ▶ go by the list (and turn the train)
      const bg = d > 0 && !w.length ? R.branchLeft(cur, visited) : -1;
      if (d > 0) brGo = bg;
      const txt = bg >= 0 ? `${S[bg].leg || "支線"}へ` : w.length > 1 ? "分岐" : d < 0 ? "前の駅" : "次の駅";
      if (sp) { sp.textContent = d < 0 ? `◀ ${txt}` : `${txt} ▶`; sp.classList.toggle("long", bg >= 0 && [...txt].length > 5); }
      if (sm) sm.textContent = bg >= 0 ? `${numTxt(S[bg])} ${S[bg].ja}` : w.length > 1 ? "分岐 · 選択" : word;
      const end = !w.length && bg < 0;
      btn.classList.toggle("end", end);
      btn.classList.toggle("brgo", bg >= 0);
      btn.setAttribute("aria-disabled", String(end));
      if (bg >= 0) btn.setAttribute("aria-label", `${txt} ${numTxt(S[bg])} ${S[bg].ja} · Go to the branch line`);
      else btn.removeAttribute("aria-label");
    }
  }

  // The ride itself (which way it goes, where it turns round or jumps, when it is over) is rideStart / rideNext in
  // core.js; this moves the page along it, waiting for each station's audio.
  let ride = null;
  function endRide() { stopAuto(); stopAudio(); }
  function autoStep() {
    if (!autoOn) return;
    if (trip) { tripStep(); return; }
    const step = Core.rideNext(R, ride, cur, visited);
    if (!step) { endRide(); return; }
    dir = step.dir;
    select(step.to, false);
    autoWait();
  }
  function startAuto() {
    if (trip) {
      if (cur === trip.legs[trip.k].s[trip.pos]) { tripStart(); return; }
      trip = null; // moved off the route by hand: an ordinary ride from here
    }
    started = true; audioLocked = false;
    closePick(); zoomStart();
    ride = Core.rideStart(R, cur, dir, came, visited); // before cur is marked visited (a full map rides on to the end)
    dir = ride.dir;
    autoOn = true; renderMode();
    visited.add(cur); renderState();
    autoWait();
  }
  function stopAuto() {
    if (!autoOn) return;
    autoOn = false; pickHeld = false; clearTimeout(autoTimer); autoTimer = null; onDone = null;
    renderMode();
  }
  // ── trip: riding a route from the home page's route finder (see TRIP_KEY above) ──
  function tripStart() {
    const leg = trip.legs[trip.k];
    started = true;
    closePick(); zoomStart();
    dir = dirTo(leg.s[trip.pos], leg.s[Math.min(trip.pos + 1, leg.s.length - 1)]);
    autoOn = true; renderMode();
    visited.add(cur); renderState(); renderArrows();
    autoWait();
  }
  function tripStep() {
    const leg = trip.legs[trip.k];
    if (trip.pos < leg.s.length - 1) {
      const nx = leg.s[++trip.pos];
      dir = dirTo(cur, nx);
      select(nx, false);
      renderMode();
      autoWait();
      return;
    }
    if (trip.k < trip.legs.length - 1) tripChange(); else tripArrive();
  }
  // end of a leg: through the transfer gate to the next leg's page, which rides on from its first station
  function tripChange() {
    const k = trip.k + 1, nx = trip.legs[k];
    try { sessionStorage.setItem(TRIP_KEY, JSON.stringify(Object.assign({}, trip, { k }))); } catch (e) { /* private mode */ }
    const href = `../${nx.d}/?trip=${k}#${Core.hereHash(nx.at)}`;
    const key = Object.keys(window.LINES).find((x) => window.LINES[x].page === `../${nx.d}/`);
    trip.changing = true;
    stopAuto();
    if (key && !xfCalm() && !document.querySelector(".xfer")) xfWalk(href, key); else location.href = href;
  }
  function tripArrive() {
    const back = trip.back;
    trip.done = true;
    try { sessionStorage.removeItem(TRIP_KEY); } catch (e) { /* private mode */ }
    stopAuto();
    const s = S[cur], box = document.createElement("div");
    box.className = "trip-done"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", `到着 ${s.ja} Arrived`);
    box.innerHTML = `<div class="td-box"><small>到着 · ARRIVED</small><b>${xfEsc(s.ja)}</b><span>${xfEsc(s.en)}</span>
      <div class="td-row">${back ? `<a class="td-back" href="../${xfEsc(back)}">経路に戻る · Route</a>` : ""}<button type="button" class="td-x">ここで降りる · Stay</button></div></div>`;
    document.body.appendChild(box);
    const close = () => { box.remove(); trip = null; renderMode(); };
    box.querySelector(".td-x").addEventListener("click", close);
    box.addEventListener("click", (e) => { if (e.target === box) close(); });
    box.querySelector(".td-x").focus();
  }
  // a page opened for a trip may not play sound until the first tap: that tap plays the station again, with sound
  addEventListener("pointerdown", () => {
    if (trip && autoOn && audioLocked) { audioLocked = false; renderMode(); autoWait(); }
  }, true);

  // Moving by hand (station tap) plays that station and switches auto mode off.
  function goManual(i) {
    zoomStart(); stopAuto(); select(i, true);
  }
  // ◀ / ▶ (and ← / →, the branch picker, 〇〇線へ) during auto mode keep it on (William, 2026-12-15): the ride moves
  // to that station, plays it and carries on from there the way it was going. `fwd`: the move went the way the
  // train is heading (▶), so on a branched line the ride follows the branch it just took.
  // Fast taps: the sound waits until the taps stop, like select's quick taps.
  let lastAutoTap = -Infinity;
  function goAuto(i, fwd) {
    clearTimeout(autoTimer); onDone = null;
    select(i, false);
    if (BR && fwd) ride.sg = Core.rideStart(R, cur, dir, came, visited).sg;
    if (R.LOOP && cur === ride.from) ride.moves = 0; // back at the start: the lap isn't over, it starts again here
    const now = performance.now(), q = now - lastAutoTap < QUICK_MS;
    lastAutoTap = now;
    renderMode();
    autoTimer = setTimeout(autoWait, q ? SETTLE_MS : 0);
  }
  // a trip (route finder): ▶ skips on along the route, ◀ goes back one station on it
  function tripMove(d) {
    clearTimeout(autoTimer); onDone = null;
    if (d > 0) { tripStep(); return; }
    if (trip.pos < 1) return;
    const leg = trip.legs[trip.k], nx = leg.s[--trip.pos];
    select(nx, false);
    dir = dirTo(nx, leg.s[trip.pos + 1]);
    renderMode(); renderArrows();
    autoWait();
  }
  const goMove = (i, fwd) => { if (autoOn && !trip) goAuto(i, fwd); else goManual(i); };

  // ── wiring ────────────────────────────────
  // Title-bar buttons are icon + words: <span class="pi">icon</span><span class="pl">words</span><span class="ps">tail</span>.
  // When the bar is too narrow for the words, fitPills() hides them and the buttons show their icons only.
  // An icon is a text glyph (♪) or one of the site's own line icons (ICON below, drawn as SVG in the line colour).
  function pillLabel(b, icon, words, tail = "") {
    if (!b.querySelector(".pi")) b.innerHTML = '<span class="pi"></span><span class="pl"></span><span class="ps"></span>';
    if (typeof icon === "string" && icon.startsWith("<svg")) b.querySelector(".pi").innerHTML = icon; else b.querySelector(".pi").textContent = icon;
    b.querySelector(".pl").textContent = words;
    b.querySelector(".ps").textContent = tail;
  }
  // The site's own icons (William, 2026-12-15: no emoji, which phones draw in their own colours): 24-unit line
  // drawings, stroked in currentColor, so they take the line's colour like the ♪ glyphs beside them.
  const svgIcon = (d) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const ICON = {
    ann: svgIcon('<path d="M3.5 9.5h3.2L12 5.2v13.6l-5.3-4.3H3.5z"/><path d="M15.5 9.2a4 4 0 0 1 0 5.6M18.3 6.6a7.8 7.8 0 0 1 0 10.8"/>'),
    mute: svgIcon('<path d="M3.5 9.5h3.2L12 5.2v13.6l-5.3-4.3H3.5z"/><path d="M15.5 9.5l5 5M20.5 9.5l-5 5"/>'),
    mail: svgIcon('<rect x="3" y="5.5" width="18" height="13" rx="2.2"/><path d="M3.8 7.2 12 13.3l8.2-6.1"/>'),
    coffee: svgIcon('<path d="M4.5 9.5h11v4.2a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M15.5 11h1.3a2.4 2.4 0 0 1 0 4.8h-1.6M8.2 3.6c-.9 1 .9 1.9 0 2.9M11.8 3.6c-.9 1 .9 1.9 0 2.9M4 21h12"/>')
  };
  { const i = $("pAnn") && $("pAnn").querySelector("i"); if (i) i.innerHTML = ICON.ann; } // was 🔊 in each page
  // Sound mode button, built here so every line page gets it in the title bar's .pills box.
  const SND_LABEL = { mel: ["♪", "メロのみ"], both: ["♫", "メロ+放送"], ann: ["◉", "放送のみ"], off: [ICON.mute, "音 OFF"] };
  const SND_TITLE = {
    both: "発車メロディと車内放送を両方再生  Plays melody + announcement (tap for melody only)",
    mel: "発車メロディのみ再生  Plays melody only (tap for announcement only)",
    ann: "車内放送のみ再生  Plays announcement only (tap to turn the sound off)",
    off: "音 OFF: メロディも放送も鳴らさない  Sound off (tap for melody + announcement)"
  };
  const sndBtn = document.createElement("button");
  sndBtn.id = "sndMode"; sndBtn.className = "pill"; sndBtn.type = "button";
  document.querySelector(".top .pills").appendChild(sndBtn);
  function renderSndMode() {
    // Only the buttons the mode plays are shown; one alone fills the row (.audio.solo), and at 音 OFF the whole row
    // goes and the transfer panel takes its place (.audio[hidden] ~ .transfer in styles.css).
    const row = $("pAnn").closest(".audio");
    $("pMel").hidden = sndMode === "ann";
    $("pAnn").hidden = sndMode === "mel" || sndMode === "off";
    row.classList.toggle("solo", sndMode !== "both");
    row.hidden = sndMode === "off";
    sndBtn.dataset.mode = sndMode;
    sndBtn.setAttribute("aria-pressed", soundOn);
    pillLabel(sndBtn, ...SND_LABEL[sndMode]);
    sndBtn.title = SND_TITLE[sndMode];
    sndBtn.setAttribute("aria-label", SND_TITLE[sndMode]);
  }
  renderSndMode();
  // 連絡 (contact) took the 共有 button's place (William, 2026-12-15): it opens a panel to report an issue or send a
  // message (shared/contact.js, loaded on the first tap). The bar reads sound mode, 連絡, then Buy Me a Coffee.
  const contactBtn = document.createElement("button");
  contactBtn.id = "contact"; contactBtn.className = "pill"; contactBtn.type = "button";
  const CONTACT_LABEL = [ICON.mail, "連絡"];
  pillLabel(contactBtn, ...CONTACT_LABEL);
  contactBtn.title = "不具合の報告・お問い合わせ  Report an issue or send a message";
  contactBtn.setAttribute("aria-label", contactBtn.title);
  contactBtn.setAttribute("aria-haspopup", "dialog");
  sndBtn.after(contactBtn);
  let contactJs = null;
  contactBtn.addEventListener("click", () => {
    if (!contactJs) contactJs = new Promise((ok, no) => {
      const sc = document.createElement("script");
      sc.src = new URL("../shared/contact.js?v=158", location.href).href;
      sc.onload = ok; sc.onerror = () => { contactJs = null; no(); };
      document.head.appendChild(sc);
    });
    const s = S[cur], [pre, no] = numOf(s);
    contactJs.then(() => window.TrainContact.open({
      line: `${LINE.ja} · ${document.querySelector(".sub")?.textContent.split("·")[0].trim() || ""}`,
      station: `${s.ja} ${s.en}${no ? ` (${pre}${no})` : ""}`,
      url: stationUrl(cur)
    })).catch(() => {});
  });
  // Buy Me a Coffee, right of 連絡 (and again in the phone footer). The address is set here and in the home page
  // (public/index.html); leave it empty to hide the links.
  const COFFEE_URL = "https://buymeacoffee.com/stationmelo";
  const COFFEE_LABEL = [ICON.coffee, "Buy me a coffee"];
  let coffeeBtn = null;
  if (COFFEE_URL) {
    coffeeBtn = document.createElement("a");
    coffeeBtn.id = "coffee"; coffeeBtn.className = "pill coffee-pill";
    coffeeBtn.href = COFFEE_URL; coffeeBtn.target = "_blank"; coffeeBtn.rel = "noopener";
    pillLabel(coffeeBtn, ...COFFEE_LABEL);
    coffeeBtn.title = "Buy me a coffee · このサイトを応援";
    coffeeBtn.setAttribute("aria-label", coffeeBtn.title);
    contactBtn.after(coffeeBtn);
    const foot = document.querySelector(".foot");
    if (foot) {
      const a = document.createElement("a");
      a.className = "coffee coffee-foot"; a.href = COFFEE_URL; a.target = "_blank"; a.rel = "noopener";
      a.title = coffeeBtn.title; a.innerHTML = `${ICON.coffee} Buy me a coffee`;
      foot.append(document.createElement("br"), a);
    }
  }

  // 鉄道モバイル link in the footer (William, 2026-12-26): beside the coffee link on phones, alone in the bottom margin
  // on the one-screen desktop layout. The home page has the same link in its own footer.
  const footEl = document.querySelector(".foot");
  if (footEl) footEl.insertAdjacentHTML("beforeend",
    ' <span class="credit">鉄道モバイル: <a href="https://www.te2do.jp/" target="_blank" rel="noopener">te2do.jp</a></span>');

  function setSndMode(m) {
    const was = soundOn;
    sndMode = m; soundOn = m !== "off";
    store.set("sndMode", sndMode); renderSndMode();
    if (!soundOn) stopAudio();
    else if (part === "mel" && sndMode === "ann") stopAudio(); // its button has just gone
    // A melody still playing goes on to the announcement only in "both" mode.
    else if (part === "mel") chain = sndMode === "both";
    else if (part === "ann" && sndMode === "mel") stopAudio(); // its button has just gone
    if (autoOn && was !== soundOn) autoWait();
  }
  sndBtn.addEventListener("click", () => setSndMode(SND_MODES[(SND_MODES.indexOf(sndMode) + 1) % SND_MODES.length]));
  const era = $("era");
  const anyOld = S.some(MEL.hasOld);
  if (era && (anyOld || anyPlats)) {
    era.hidden = false;
    // (William, 2026-12-20) the button says which generation is playing: 現行メロ (current) or 旧メロ (the one before);
    // at a station with several platforms the way the train is going, it shows the platform instead ("⇄ 2番線") and
    // each tap moves to the next one. On a line without former melodies it keeps its place but is blank elsewhere.
    renderEra = () => {
      const s = S[cur], ps = platList(s);
      era.classList.remove("idle"); era.removeAttribute("aria-hidden"); era.tabIndex = 0;
      if (ps.length > 1) {
        const on = MEL.platOf(s, dir, platNo(s));
        era.dataset.mode = "plat"; era.removeAttribute("aria-pressed");
        era.title = "番線を切替  Switch platform";
        pillLabel(era, "⇄", on.ja || `${on.no}番線`);
        return;
      }
      era.dataset.mode = "era"; era.setAttribute("aria-pressed", !swap); // lit at 現行メロ, grey at 旧メロ (William, 2026-12-21)
      era.title = "現行メロディ / 旧メロディ（ひとつ前の世代）を切替  Switch between the current and the former melodies";
      pillLabel(era, "⇄", swap ? "旧メロ" : "現行メロ");
      if (!anyOld) { era.classList.add("idle"); era.setAttribute("aria-hidden", "true"); era.tabIndex = -1; }
    };
    renderEra();
    era.addEventListener("click", () => {
      const s = S[cur];
      if (era.dataset.mode === "plat") {
        const ps = platList(s), on = MEL.platOf(s, dir, platNo(s));
        platPick.set(s, ps[(ps.indexOf(on) + 1) % ps.length].no);
      } else if (anyOld) { swap = !swap; store.set(K_("swap"), swap); }
      else return;
      renderMel(); renderMelTags();
      if (part === "mel") { stopAudio(); }
    });
  }
  // The title bar stays one row: メロのみ / 連絡 / coffee sit in it with their words when there is room, and drop to
  // icons only, one at a time, when the line's name would otherwise be cut: coffee, 連絡, 現行 / 旧メロ (kept in words as long as it fits, William 2026-12-20), then the sound mode.
  // The choice and each button's width are worked out from its longest wording, so tapping a button or
  // copying a link never resizes the bar.
  const pillBox = sndBtn.parentElement;
  const PILL_WORDS = new Map([
    ...($("era") && pillBox.contains($("era")) ? [[$("era"), [["⇄", "現行メロ", ""], ["⇄", "旧メロ", ""],
      ...[...new Set(S.flatMap((s) => (s.plats || []).map((p) => p.ja || `${p.no}番線`)))].map((w) => ["⇄", w, ""])]]] : []),
    [sndBtn, Object.values(SND_LABEL).map((l) => [l[0], l[1], ""])],
    [contactBtn, [[...CONTACT_LABEL, ""]]],
    ...(coffeeBtn ? [[coffeeBtn, [[...COFFEE_LABEL, ""]]]] : [])
  ]);
  function fitPills() {
    const top = pillBox.closest(".top"), h1 = top && top.querySelector("h1");
    if (!top || !h1) return;
    const now = [...PILL_WORDS.keys()].map((b) => [b, [...b.querySelectorAll("span")].map((x, k) => (k ? x.textContent : x.innerHTML))]);
    const set = (b, l) => pillLabel(b, ...l);
    const widest = () => { // each button at its longest wording; returns those widths
      const w = new Map();
      for (const [b, alts] of PILL_WORDS) {
        let best = 0, bestL = alts[0];
        for (const l of alts) { set(b, l); const bw = b.getBoundingClientRect().width; if (bw > best) { best = bw; bestL = l; } }
        set(b, bestL); w.set(b, best);
      }
      return w;
    };
    const cut = () => h1.scrollWidth > h1.clientWidth + 1 || top.scrollWidth > top.clientWidth + 1;
    const order = [coffeeBtn, contactBtn, $("era"), sndBtn].filter((b) => PILL_WORDS.has(b) && !b.hidden);
    for (const b of PILL_WORDS.keys()) { b.classList.remove("io"); b.style.minWidth = ""; }
    let w = widest();
    for (const b of order) { if (!cut()) break; b.classList.add("io"); w = widest(); }
    for (const [b, px] of w) b.style.minWidth = px + "px";
    for (const [b, t] of now) if (t.length) set(b, t); // (a hidden 現行 / 旧メロ may not have been labelled yet)
  }
  fitPills();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitPills);
  { let raf = 0; addEventListener("resize", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(fitPills); }); }
  $("pMel").addEventListener("click", () => {
    if (part === "mel") { stopAuto(); stopAudio(); return; }
    stopAuto(); if (!soundOn) setSndMode("mel"); playSeq(null, true);
  });
  $("pAnn").addEventListener("click", () => {
    if (part === "ann") { stopAuto(); stopAudio(); return; }
    stopAuto(); if (!soundOn) setSndMode("both"); playAnnOnly();
  });
  // ◀ / ▶ and ← / →: R.ways says where (a "6": ▶ at 新宿 carries on round to 都庁前, ◀ at 都庁前 asks which way).
  // In auto mode the buttons are taken the way the train is heading (rel); by hand they and the arrow keys keep to the
  // list order and turn the train that way.
  // During auto mode they move and keep riding (goAuto); the keys then go like the buttons, so the ride keeps its way.
  const go = (d, rel) => {
    if (autoOn && trip && !trip.changing) { closePick(); tripMove(d); return; }
    if (autoOn) rel = true;
    const pd = rel ? d * dir : d, w = R.ways(cur, pd, came);
    if (w.length > 1) { // a junction: choose the way on (auto mode waits for the choice)
      if (!pick.hidden) { closePick(); return; }
      if (autoOn) { clearTimeout(autoTimer); onDone = null; pickHeld = true; } else stopAuto();
      openPick(w); return;
    }
    if (!w.length) return;
    if (!rel) dir = BR ? (w[0] === trk(cur) ? -1 : 1) : d;
    goMove(w[0], d > 0);
  };
  // (William, 2026-12-20) out of auto mode ◀ / ▶ also turn the train that way (go with rel false sets dir), so ◀ plays
  // each station's ◀ melody; in auto mode they keep the ride's way (go makes them relative).
  $("prev").addEventListener("click", () => go(-1, false));
  $("next").addEventListener("click", () => {
    // at the end of the line with a branch still to ride: go to the branch's first station, riding out along it
    if (brGo >= 0 && !(autoOn && trip)) { const t = brGo; closePick(); dir = 1; goMove(t, true); return; }
    go(1, false);
  });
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
    // with Alt, Ctrl or ⌘ the keys are the browser's (Alt+← is back, ⌘+← too on a Mac): leave them alone
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.target.closest && e.target.closest("input, textarea, select, dialog")) return; // typing in a form
    if (e.target.closest && e.target.closest("button") && (e.key === " " || e.key === "Enter")) return;
    if (e.key === "ArrowRight") go(1);
    else if (e.key === "ArrowLeft") go(-1);
    else if (e.key === " ") { e.preventDefault(); $("mode").click(); }
    else if (e.key === "Escape" && !pick.hidden) closePick();
  });


  // ── ride view (phones) ────────────────────
  // A second way to show the route on a phone, after the screens above train doors: the stations still ahead stacked
  // up a curved band, the one you're at on the bottom, the next above it, and so on, each with its number, name, how
  // many stops and km away, and its transfers. A big row is easy to read and to tap on a small screen, where the
  // whole-line map has to shrink every name. A switch on the map's corner flips between it and the map (kept for
  // the tab); desktop has the switch too but opens on the map. ⇄ turns the direction round.
  // Only lines with LINE.ride (山手線, 大阪環状線: William, 2026-12-14) have it; every other line shows the map, with
  // no switch.
  const rideBox = document.createElement("div");
  rideBox.className = "ride"; rideBox.hidden = true;
  const viewTog = document.createElement("div");
  viewTog.className = "viewtog"; viewTog.setAttribute("role", "group"); viewTog.setAttribute("aria-label", "表示 View");
  viewTog.innerHTML = `<button type="button" data-v="ride"><b>車内</b><small>RIDE</small></button><button type="button" data-v="map"><b>路線図</b><small>MAP</small></button>`;
  map.parentElement.append(rideBox, viewTog);
  // Desktop has the switch too (William, 2026-12-21), but opens on the map: phones and desktop each keep their own
  // choice ("view" opens on RIDE, "viewDesk" on MAP), so picking RIDE on a phone doesn't change what a desktop opens on.
  const viewKey = () => phoneMQ.matches ? ["view", "ride"] : ["viewDesk", "map"];
  const readView = () => { const [k, d] = viewKey(), v = store.get(k, d); return v === "map" || v === "ride" ? v : d; };
  let view = readView();
  const RIDE = !!LINE.ride;
  const rideOn = () => RIDE && view === "ride";
  viewTog.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || b.dataset.v === view) return;
    view = b.dataset.v; store.set(viewKey()[0], view); applyView();
  });
  // On desktop the ride view is drawn on a phone-sized stage (William's phone, about 360 × 290: the station you're at
  // and 3 ahead) and scaled up to the map box's width, centred in it, so the band bends at the same angle as on a
  // phone (William, 2026-12-21). Drawn at the desktop box's own tall shape it showed 8 stations on a steep arc.
  const RIDE_STAGE = [360, 290];
  function fitRideStage() {
    const st = rideBox.style;
    if (phoneMQ.matches) { st.inset = st.width = st.height = st.transform = st.transformOrigin = ""; return; }
    const box = map.parentElement, Wm = box.clientWidth, Hm = box.clientHeight, [VW, VH] = RIDE_STAGE;
    if (!Wm || !Hm) return;
    const k = Math.min(Wm / VW, Hm / VH);
    Object.assign(st, { inset: "auto", left: "0px", top: "0px", width: `${VW}px`, height: `${VH}px`, transformOrigin: "0 0",
      transform: `translate(${((Wm - VW * k) / 2).toFixed(1)}px, ${((Hm - VH * k) / 2).toFixed(1)}px) scale(${k.toFixed(4)})` });
  }
  function applyView() {
    view = readView(); // the screen may have changed between phone and desktop layouts
    fitRideStage();
    const on = rideOn();
    map.parentElement.classList.toggle("riding", on);
    rideBox.hidden = !on;
    viewTog.hidden = !RIDE;
    for (const b of viewTog.children) b.setAttribute("aria-pressed", String(b.dataset.v === view));
    if (on) renderRide(); else { placeMarker(P[cur], true); zoomRefit(); zoomFollow(true); }
  }
  // km along the track between two neighbouring stations (straight line between them: a little under the real distance)
  const hasGeo = S.every((s) => Number.isFinite(s.lat) && Number.isFinite(s.lon));
  const kmBetween = (a, b) => {
    const r = Math.PI / 180, A = S[a], B = S[b];
    const x = (B.lon - A.lon) * r * Math.cos((A.lat + B.lat) / 2 * r), y = (B.lat - A.lat) * r;
    return Math.hypot(x, y) * 6371;
  };
  // The stations ahead of cur in the direction of travel, the way ◀ / ▶ would take them; stops at an end, or at a
  // junction (fork: the ways on from there).
  function aheadOf(n) {
    const out = [cur];
    let x = cur, p = came, fork = null;
    while (out.length < n) {
      let nx;
      if (BR) {
        const w = R.waysOn(x, dir, p);
        if (w.length > 1) { fork = w; break; }
        if (!w.length) break;
        nx = w[0];
      } else nx = R.fix(x + dir);
      if (nx === x || nx === cur) break;
      out.push(nx); p = x; x = nx;
    }
    return { list: out, fork };
  }
  const rideBadge = (s, big) => {
    const [pre, no] = numOf(s), kind = (window.LINES[LINE.code] || {}).kind;
    return `<span class="rd-no${kind === "ring" ? " ring" : ""}${big ? " big" : ""}">${no ? `<b>${pre}</b><strong>${no}</strong>` : "<strong>—</strong>"}</span>`;
  };
  const rideChips = (s, max) => {
    const cs = chips(s);
    const ics = cs.slice(0, max).map((l) => icHTML(l, l.page ? l.color : "var(--off)")).join("");
    return cs.length ? `<span class="rd-tr">${ics}${cs.length > max ? `<em>+${cs.length - max}</em>` : ""}</span>` : "";
  };
  let rideSize = null; // [w, h] in px
  let rideFont = ""; // the ride view's font, read once, for measuring names
  let rideSlideEnd = 0, rideRedo = 0; // when the station-change slide ends, and the redraw waiting for it
  let rideLast = null; // the station, size and row places the view was last drawn with, so a change can slide from them
  function renderRide() {
    if (rideBox.hidden) return;
    // its size comes from the ResizeObserver below, so a station change never forces a layout
    if (!rideSize) rideSize = [rideBox.clientWidth, rideBox.clientHeight];
    const [W, H] = rideSize;
    if (!W || !H) return;
    const head = 40, curH = Math.min(96, Math.max(70, H * 0.17)), minRow = 46;
    const k = Math.max(1, Math.min(8, Math.floor((H - head - curH - 8) / minRow)));
    const ah = aheadOf(k + 1), list = ah.list;
    // a junction is drawn as a fork when there's room above it for the two ways (two rows); further up, the band
    // just runs on off the top until the train gets closer
    const cut = ah.fork && list.length - 1 > Math.max(0, k - 2), fork = cut ? null : ah.fork;
    // the end of the line: the station sits in the middle, the band stops there
    const centred = !fork && !cut && list.length === 1;
    const rowH = (H - head - curH - 8) / k;
    // the band: a quarter ellipse from below the bottom edge (upright) to the top left (lying down)
    const cx = -0.06 * W, rx = 0.45 * W, cy = H * 1.04, ry = cy - head - 10;
    const xAt = (y) => cx + rx * Math.cos(Math.asin(Math.min(1, Math.max(0, (cy - y) / ry))));
    const yOf = (j) => j === 0 ? (centred ? head + (H - head) * 0.42 : H - 6 - curH / 2) : H - 6 - curH - rowH * (j - 0.5);
    const arc = (y1, y2) => {
      const a1 = Math.asin(Math.min(1, (cy - y1) / ry)), a2 = Math.asin(Math.min(1, (cy - y2) / ry)), pts = [];
      for (let t = 0; t <= 24; t++) { const a = a1 + (a2 - a1) * t / 24; pts.push(`${(cx + rx * Math.cos(a)).toFixed(1)},${(cy - ry * Math.sin(a)).toFixed(1)}`); }
      return `M${pts.join("L")}`;
    };
    const yCur = yOf(0), yEnd = list.length > 1 ? yOf(list.length - 1) : yCur;
    const lineEnds = !fork && !cut && list.length < k + 1;
    let svg = `<svg class="rd-svg" viewBox="0 0 ${W} ${H}" aria-hidden="true">`;
    svg += `<path class="rd-back" d="${arc(H + 40, yCur)}"/>`;
    const band = (d) => `<path class="rd-glow" d="${d}"/><path class="rd-band" d="${d}"/>`;
    if (centred) {
      // a buffer stop just past the station
      const yb = yCur - 30, xb = xAt(yb);
      svg += `<path class="rd-back" d="${arc(yCur, yb + 6)}"/><path class="rd-buffer" d="M${(xb - 19).toFixed(1)} ${yb}H${(xb + 19).toFixed(1)}M${(xb - 13).toFixed(1)} ${yb}v9M${(xb + 13).toFixed(1)} ${yb}v9"/>`;
    } else svg += band(arc(yCur, lineEnds ? yEnd : 0));
    // the stop counters go on after every band (the fork's too), so a band never paints over one
    let km = 0, rowsHTML = "", stops = "";
    // names and the romaji · km line are sized here to fit their row on one line (never "…"), measured with the
    // page's own font like fitLine does for the sign
    if (!rideFont) rideFont = getComputedStyle(rideBox).fontFamily;
    const fitPx = (text, weight, max, room, min = 7) => {
      measure.font = `${weight} 100px ${rideFont}`;
      const w = measure.measureText(text).width / 100;
      return w ? Math.max(min, Math.min(max, (room * 0.97) / w)) : max;
    };
    // station i's row at place j (0 = the station you're at); km: how far it is, null for a row that is only passing
    const rowHTML = (i, j, tags, km) => {
      const s = S[i], y = yOf(j), v = visited.has(i);
      const left = xAt(y) + (j ? 22 : 30), avail = W - left - 10;
      // the name gets what the badge and (on rows ahead) the transfer icons leave, shrinking to fit
      const nc = Math.min(j ? 3 : 0, chips(s).length), trW = nc ? nc * 21 + (chips(s).length > nc ? 22 : 0) + 8 : 0;
      const nameW = avail - (j ? 42 : 52) - trW;
      const nameF = fitPx(s.ja, 900, j ? 21 : 30, nameW / 1.02, 9);
      const sub = `${s.en}${j && hasGeo && km != null ? ` · ${km.toFixed(1)} km` : ""}`;
      const subF = fitPx(sub, 700, j ? 10 : 11, nameW);
      return `<button type="button" class="rd-row${j ? "" : " cur"}${v ? " v" : ""}" data-i="${i}" style="left:${left.toFixed(1)}px;top:${y.toFixed(1)}px;--f:${nameF.toFixed(1)}px;--sf:${subF.toFixed(1)}px" aria-label="${s.ja} ${s.en}${j ? `、${j}駅先` : "（停車中）"}">` +
        `${rideBadge(s, !j)}<span class="rd-nm"><span class="rd-tags">${tags}</span><b>${s.ja}</b><small>${sub}</small></span>${rideChips(s, j ? 3 : 4)}</button>`;
    };
    list.forEach((i, j) => {
      const y = yOf(j);
      if (j) km += hasGeo ? kmBetween(list[j - 1], i) : 0;
      // a plain dot on the band beside each station ahead (no number: William, 2026-12-14); placed with a CSS
      // transform so a station change can slide it along the band with its row
      if (j) stops += `<g class="rd-stop${visited.has(i) ? " v" : ""}" data-i="${i}" style="transform:translate(${xAt(y).toFixed(1)}px,${y.toFixed(1)}px)"><circle r="8"/></g>`;
      const tag = j === 0 ? "<i>停車中 NOW</i>" : j === 1 ? "<i>次は NEXT</i>" : "";
      const end = lineEnds && j === list.length - 1 && j > 0 ? "<i class=\"end\">終点</i>" : "";
      rowsHTML += rowHTML(i, j, tag + end, km);
    });
    if (fork) {
      // the band forks at the junction: the way that keeps to the line's main track runs on up the curve (top left),
      // the other bends off to the right. Each way is labelled with where it goes and its next station, and is a
      // button that heads that way.
      const jn = list[list.length - 1], yj = yOf(list.length - 1), xj = xAt(yj), top = head + 12, span = yj - top;
      const main = fork.find((w) => w === trk(jn)) ?? fork.find((w) => !isBr(w)) ?? fork[0];
      const other = fork.find((w) => w !== main);
      const c1 = [xj + 6, yj - span * 0.5], c2 = [xj + W * 0.22, top + span * 0.06], c3 = [W + 40, top + span * 0.02];
      const bz = (t) => [0, 1].map((d) => (1 - t) ** 3 * [xj, yj][d] + 3 * (1 - t) ** 2 * t * c1[d] + 3 * (1 - t) * t * t * c2[d] + t ** 3 * c3[d]);
      svg += band(`M${xj.toFixed(1)} ${yj.toFixed(1)}C${c1.map((v) => v.toFixed(1))} ${c2.map((v) => v.toFixed(1))} ${c3.map((v) => v.toFixed(1))}`);
      // the main way's label sits beside its circle in the fork; the other way's under its band, against the right edge
      // On a small screen (half) the two labels sit side by side and the stop counter moves into each label, so
      // a label never covers a counter on the band.
      const wayHTML = (w, x, y, cls, ly) => {
        const e = R.endOf(jn, w), n = S[w], label = e < 0 ? n.ja : `${S[e].ja}方面`;
        if (!half) stops += `<g class="rd-stop" data-w="${w}" style="transform:translate(${x.toFixed(1)}px,${y.toFixed(1)}px)"><circle r="8"/></g>`;
        const maxW = half ? W / 2 - 12 : ly == null ? W - x - 28 : W * 0.62;
        const lf = fitPx(label, 900, 14, maxW - (half ? 82 : 58), 9);
        return `<button type="button" class="rd-way ${cls}" data-w="${w}" style="${half ? `top:${(ly ?? y).toFixed(1)}px;` : ly == null ? `left:${(x + 20).toFixed(1)}px;top:${y.toFixed(1)}px;` : `right:8px;top:${ly.toFixed(1)}px;`}max-width:${maxW.toFixed(0)}px;--wf:${lf.toFixed(1)}px">` +
          `${half ? `<i class="rd-cnt"></i>` : ""}${rideBadge(n)}<span><b>${label}</b><small>次は ${n.ja}</small></span></button>`;
      };
      const pb = bz(0.62);
      let ly = pb[1] + 40, ym = Math.max(ly + 44, top + span * 0.64), half = false;
      // too little room for the two one above the other (a small phone): side by side, halfway up
      // (left one by the left way, right one by the right way, on one line just under where the band splits)
      if (ym > yj - 54) { ym = ly = Math.min(yj - 50, Math.max(top + 30, pb[1] + 30)); half = true; }
      rowsHTML += `<div class="rd-fork${half ? " half" : ""}" data-jn="${jn}">${wayHTML(main, xAt(ym), ym, "main")}${wayHTML(other, pb[0], pb[1], "side", ly)}</div>`;
    }
    else if (centred) {
      rowsHTML += `<div class="rd-end" style="left:${(xAt(yCur) + 30).toFixed(1)}px;top:${Math.min(yCur + 56, H - 36).toFixed(1)}px"><i>終点</i>End of the line<small>⇄ 反対方向 で折り返し</small></div>`;
    }
    svg += stops + "</svg>";
    // the current station: the map's glowing square, with its pulse
    const mkHTML = `<div class="rd-here" style="transform:translate(${xAt(yCur).toFixed(1)}px,${yCur.toFixed(1)}px)"><i></i><b></b></div>`;
    // which way: a loop names its direction (◀ / ▶ label), a line the end it heads for
    const ahead = list[1] ?? (fork ? fork[0] : null);
    let way = "";
    if (LOOP && !BR) way = loopName(dir);
    else if (ahead != null) { const e = R.endOf(cur, ahead); way = e < 0 ? S[ahead].ja + "方面" : `${S[e].ja}方面`; }
    if (fork && list.length === 1) way = "分岐 · 進路を選択";
    const headHTML = `<div class="rd-head"><span class="rd-dir">${ahead == null ? "終点 · TERMINUS" : `${dir > 0 ? "▶" : "◀"} ${way}`}</span>` +
      `<button type="button" class="rd-flip" aria-label="向きを変える Reverse direction">⇄<small>反対方向</small></button></div>`;
    clearTimeout(rideRedo);
    const oldRows = rideBox.querySelector(".rd-rows"), oldDots = [...rideBox.querySelectorAll(".rd-stop[data-i]")], was = rideLast;
    rideBox.innerHTML = headHTML + svg + mkHTML + `<div class="rd-rows">${rowsHTML}</div>`;
    // where each row sits (from what was just written, not read back from the page), for the next change to start from
    const pos = new Map();
    list.forEach((i, j) => { const y = yOf(j), left = xAt(y) + (j ? 22 : 30); pos.set(i, { y, off: left - xAt(y), f: +rideBox.querySelector(`.rd-row[data-i="${i}"]`).style.getPropertyValue("--f").replace("px", "") }); });
    if (was && was.W === W && (Math.abs(was.H - H) < 30 || scrolling()) && was.cur !== cur && !calmMQ.matches) {
      // a jump past every row on screen (or any move while such a jump is still scrolling) scrolls the whole way
      const far = PLAIN_LOOP && was.dir === dir && (scrolling() || !list.some((i) => was.pos.has(i)));
      if (far) scrollRows(oldRows, was, k, yOf, xAt, (i) => rowHTML(i, 1, "", null));
      // turned round (◀) in the middle of a long scroll: the rows run the other way now, so it fades
      else slideRows(oldRows, oldDots, scrolling() ? new Map() : rideNow(was.pos), pos, xAt);
    } else rideAnim = null;
    rideLast = { cur, W, H, pos, dir };
  }
  // A station change: every row still on screen glides along the band from where it was to its new place (and grows
  // or shrinks to its new size), the station left behind slides on off the band and fades, and a new one fades in.
  // Only transform and opacity move, so the phone's compositor runs it without redrawing the page on each frame.
  const RIDE_MS = 680, RIDE_EASE = [0.45, 0.05, 0.2, 1];
  // Quick taps (William, 2026-12-14): a tap while a slide is still going starts the next one from where every row
  // and dot is on screen at that moment, not from where the last slide would have ended, and with an ease-out (it
  // is already moving), a little quicker. So taps in a row keep the rows gliding instead of snapping back each time.
  const RIDE_MS_QUICK = 420, RIDE_EASE_QUICK = [0.2, 0.55, 0.3, 1];
  let rideAnim = null; // the slide under way: { start, to, t0, ms, ease } (start / to: station → { y, off, f, o })
  const bezier = ([x1, y1, x2, y2]) => (t) => {
    const at = (a, b, u) => 3 * a * u * (1 - u) ** 2 + 3 * b * u * u * (1 - u) + u ** 3;
    let lo = 0, hi = 1, u = t;
    for (let n = 0; n < 24; n++) { u = (lo + hi) / 2; if (at(x1, x2, u) < t) lo = u; else hi = u; }
    return at(y1, y2, u);
  };
  // where each row is on screen now: the places it was drawn at, or part way along the slide under way
  function rideNow(drawn) {
    const a = rideAnim, now = performance.now();
    if (!a || now >= a.t0 + a.ms) return drawn;
    // how far along it is: read from one of its own row animations (they start on the next frame), else worked out
    const pr = a.an && a.an.playState === "running" ? a.an.effect.getComputedTiming().progress : null;
    const e = pr != null ? pr : bezier(a.ease)(Math.min(1, (now - a.t0) / a.ms)), out = new Map();
    for (const [i, q] of a.to) {
      const p = a.start.get(i) || q;
      if (typeof p === "function") { out.set(i, p(e)); continue; } // a row coming in on its own curve
      const mix = (k, d) => (p[k] ?? d) + ((q[k] ?? d) - (p[k] ?? d)) * e;
      out.set(i, { y: mix("y"), off: mix("off"), f: mix("f"), o: mix("o", 1) });
    }
    return out;
  }
  // A long jump on a loop (William, 2026-12-23): no row is on screen both before and after, so the stations in between
  // are drawn too, for as long as it takes, and the whole band scrolls past them in one go, the short way round.
  // Every row and dot is placed by one number, its place on the band j (0 = the station you're at, 1 = the next …),
  // and they all share one duration and one curve, so it speeds up once and slows down once. The stations passed
  // are only pictures: never selected, marked visited or played.
  const SCROLL_EASE = [0.45, 0, 0.2, 1], SCROLL_MS_MAX = 1500;
  const scrollMs = (n, moving) => Math.min(SCROLL_MS_MAX, moving ? RIDE_MS_QUICK + 100 * Math.max(0, n - 1) : RIDE_MS + 120 * Math.max(0, n - 3));
  const scrolling = () => !!rideAnim && !!rideAnim.scroll && performance.now() < rideAnim.t0 + rideAnim.ms;
  // was: rideLast before the change; k: rows ahead of the current one; passRow(i): the HTML of a row passing by
  function scrollRows(oldRows, was, k, yOf, xAt, passRow) {
    const rows = rideBox.querySelector(".rd-rows"), svg = rideBox.querySelector(".rd-svg");
    const now = performance.now(), y0 = yOf(0), y1 = yOf(1), moving = !!rideAnim && now < rideAnim.t0 + rideAnim.ms;
    // Places along the loop, counted in stations from the last one chosen in the direction of travel. d0: where the
    // band is now (part way, if a slide or a scroll is still going); d1: where it has to get to.
    let d0 = 0;
    if (scrolling()) {
      const a = rideAnim, pr = a.an && a.an.playState === "running" ? a.an.effect.getComputedTiming().progress : null;
      d0 = -a.dist * (1 - (pr ?? bezier(a.ease)((now - a.t0) / a.ms)));
    } else if (moving) {
      const y = rideNow(was.pos).get(was.cur).y;
      d0 = -(y > y1 ? (y0 - y) / (y0 - y1) : 1 + (y1 - y) / (yOf(1) - yOf(2)));
    }
    const mod = (x) => ((x % N) + N) % N, fwd = mod((cur - was.cur) * dir - d0);
    const d1 = Math.round(d0 + (fwd > N / 2 ? fwd - N : fwd)), dist = d1 - d0;
    if (Math.abs(dist) < 0.01) { rideAnim = null; return; } // already there
    const ms = scrollMs(Math.abs(dist), moving), ease = moving ? RIDE_EASE_QUICK : SCROLL_EASE;
    const opt = { duration: ms, easing: `cubic-bezier(${ease.join(", ")})`, fill: "backwards" };
    rideSlideEnd = now + ms;
    rideAnim = { scroll: true, dist, t0: now, ms, ease };
    // the point on the band at place j, between the rows' own places and one step past either end
    const top = [k, k - 1, k - 2].map((j) => ({ x: xAt(yOf(j)), y: yOf(j) }));
    const point = (j) => {
      if (j > k && k >= 2) { // off the top: the curve through the top three rows, carried on (as in slideRows)
        const u = j - k, [A, B, C] = top, a = (u + 1) * (u + 2) / 2, b = -u * (u + 2), c = u * (u + 1) / 2;
        return { x: a * A.x + b * B.x + c * C.x, y: a * A.y + b * B.y + c * C.y };
      }
      const y = j < 1 ? y0 + (y1 - y0) * j : y1 - (y1 - yOf(2)) * (j - 1);
      return { x: xAt(y), y };
    };
    const off = (j) => 30 - 8 * Math.min(1, Math.max(0, j)); // from the band to the row's left edge
    const topFade = (j) => Math.min(1, Math.max(0, (k + 1 - j) * 1.6));
    const rowFade = (j) => j < 0 ? Math.max(0, 1 + j * 1.7) : topFade(j);
    const dotFade = (j) => Math.min(Math.max(0, j / 0.4), topFade(j)); // into the current-station square
    // keyframes for the station at place d along the loop: one for each quarter of a row while it is in view
    const frames = (d, draw) => {
      const js = [d - d0], end = d - d1, step = dist > 0 ? -0.25 : 0.25;
      for (let j = (dist > 0 ? Math.ceil(js[0] * 4) - 1 : Math.floor(js[0] * 4) + 1) / 4; (j - end) * step < 0; j += step) if (j >= -1 && j <= k + 1) js.push(j);
      js.push(end);
      return js.map((j) => ({ offset: Math.min(1, Math.max(0, (d - j - d0) / dist)), ...draw(Math.min(k + 1, Math.max(-1, j))) }));
    };
    const rowEls = new Map([...rows.querySelectorAll(".rd-row")].map((r) => [+r.dataset.i, r]));
    const dotEls = new Map([...svg.querySelectorAll(".rd-stop[data-i]")].map((g) => [+g.dataset.i, g]));
    const oldEls = new Map(oldRows ? [...oldRows.querySelectorAll(".rd-row")].map((r) => [+r.dataset.i, r]) : []);
    const firstDot = svg.querySelector(".rd-stop"), tpl = document.createElement("template");
    const passing = (el, an) => { an.onfinish = an.oncancel = () => el.remove(); };
    for (let d = Math.floor(Math.min(d0, d1)); d <= Math.ceil(Math.max(d0, d1)) + k; d++) {
      const i = R.fix(mod(was.cur + dir * d)), stays = d >= d1 && d <= d1 + k;
      let r = stays ? rowEls.get(i) : oldEls.get(i);
      if (!stays) {
        // the rows on screen until now go on as they were; the ones in between are new
        if (r) oldEls.delete(i); else { tpl.innerHTML = passRow(i); r = tpl.content.firstChild; }
        r.classList.add("gone"); r.tabIndex = -1; r.setAttribute("aria-hidden", "true");
        rows.appendChild(r);
      }
      const x0 = parseFloat(r.style.left), top0 = parseFloat(r.style.top);
      // a current station's row is drawn big: it is a normal row's size until its last step in (or after its first out)
      const small = r.classList.contains("cur") ? Math.min(1, 21 / parseFloat(r.style.getPropertyValue("--f"))) : 1;
      const an = r.animate(frames(d, (j) => {
        const p = point(j), sc = 1 + (small - 1) * Math.min(1, Math.max(0, j));
        return { transform: `translate(${(p.x + off(j) - x0).toFixed(1)}px, ${(p.y - top0).toFixed(1)}px) translateY(-50%) scale(${sc.toFixed(3)})`, opacity: rowFade(j) };
      }), opt);
      if (stays) rideAnim.an = an; else passing(r, an);
      let g = d > d1 && stays ? dotEls.get(i) : null;
      const own = !!g;
      if (!g) {
        g = document.createElementNS("http://www.w3.org/2000/svg", "g");
        g.setAttribute("class", `rd-stop${visited.has(i) ? " v" : ""}`);
        g.innerHTML = '<circle r="8"/>';
        svg.insertBefore(g, firstDot);
      }
      const dn = g.animate(frames(d, (j) => {
        const p = point(j);
        return { transform: `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px)`, opacity: dotFade(j) };
      }), opt);
      if (!own) passing(g, dn);
    }
  }
  function slideRows(oldRows, oldDots, from, to, xAt) {
    const rows = rideBox.querySelector(".rd-rows");
    // keyframes that follow the curve (a straight line between two rows would cut across the bend), as offsets from
    // `at`, the place the element itself is set at
    const at = (q) => ({ x: xAt(q.y) + q.off, y: q.y });
    const path = (a, b, ref, sa, sb, o0, o1) => {
      const ks = [];
      for (let t = 0; t <= 8; t++) {
        const u = t / 8, y = a.y + (b.y - a.y) * u, x = xAt(y) + a.off + (b.off - a.off) * u, sc = sa + (sb - sa) * u;
        ks.push({ transform: `translate(${(x - ref.x).toFixed(1)}px, ${(y - ref.y).toFixed(1)}px) translateY(-50%) scale(${sc.toFixed(3)})`, opacity: o1 < o0 ? Math.max(0, 1 - u * 1.7) : o0 + (o1 - o0) * u }); // a row going fades out early
      }
      return ks;
    };
    const quick = !!rideAnim && performance.now() < rideAnim.t0 + rideAnim.ms;
    const ms = quick ? RIDE_MS_QUICK : RIDE_MS, ease = quick ? RIDE_EASE_QUICK : RIDE_EASE;
    // fill "backwards": a new animation's start time is the next frame's, so for the frame it is made in it hasn't
    // started and the rows would show at their new places for one frame (a jump up the band on fast taps)
    const opt = { duration: ms, easing: `cubic-bezier(${ease.join(", ")})`, fill: "backwards" };
    const t0 = performance.now();
    rideSlideEnd = t0 + ms;
    const shared = [...to.keys()].filter((i) => from.has(i));
    const svg = rideBox.querySelector(".rd-svg");
    if (!shared.length) { rideAnim = null; rows.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260 }); svg.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260 }); return; }
    // how far the rows move (down when the train goes on), for the rows that come and go
    const k = shared[0], drop = to.get(k).y - from.get(k).y;
    // A row coming in at the top enters along the band from above, as if from one more row up: the band runs off the
    // top there, so its place is carried on from the top three rows (the curve through them, extended one step).
    const slots = [...to.values()].map(at).sort((a, b) => a.y - b.y); // top first
    const entryAt = slots.length >= 3 ? (q) => {
      const [P1, P2, P3] = slots;
      if (Math.abs(at(q).y - P1.y) > 1) return null;
      const P0 = { x: 3 * P1.x - 3 * P2.x + P3.x, y: 3 * P1.y - 3 * P2.y + P3.y };
      return (u) => { // the quadratic through P0 (u = 0), P1 (u = 1) and P2 (u = 2)
        const w0 = (u - 1) * (u - 2) / 2, w1 = -u * (u - 2), w2 = u * (u - 1) / 2;
        return { x: w0 * P0.x + w1 * P1.x + w2 * P2.x, y: w0 * P0.y + w1 * P1.y + w2 * P2.y, P1 };
      };
    } : null;
    const entry = entryAt ? (q) => {
      const f = entryAt(q), ks = [];
      if (!f) return null;
      for (let t = 0; t <= 8; t++) {
        const u = t / 8, { x, y, P1 } = f(u);
        ks.push({ transform: `translate(${(x - P1.x).toFixed(1)}px, ${(y - P1.y).toFixed(1)}px) translateY(-50%)`, opacity: Math.min(1, u * 1.6) });
      }
      return ks;
    } : null;
    // kept so a tap before this ends can start the next slide from where the rows are by then (rideNow)
    const start = new Map();
    for (const [i, q] of to) {
      const f = !from.has(i) && drop > 0 && entryAt ? entryAt(q) : null;
      start.set(i, from.get(i) || (f ? (e) => { const { x, y } = f(e); return { y, off: x - xAt(y), f: q.f, o: Math.min(1, e * 1.6) }; }
        : { y: q.y - drop, off: q.off, f: q.f, o: 0 }));
    }
    rideAnim = { start, to, t0, ms, ease };
    for (const r of rows.querySelectorAll(".rd-row")) {
      const i = +r.dataset.i, q = to.get(i), p = from.get(i);
      if (p) rideAnim.an = r.animate(path(p, q, at(q), p.f / q.f, 1, p.o ?? 1, 1), opt);
      else if (drop > 0 && entry && entry(q)) r.animate(entry(q), opt);
      else r.animate(path({ y: q.y - drop, off: q.off }, q, at(q), 1, 1, 0, 1), opt); // a new row comes in from one step back
    }
    // the rows that went: their old element (still set at its old place) carried on one more step and faded out
    if (oldRows) for (const r of oldRows.querySelectorAll(".rd-row")) {
      const i = +r.dataset.i, p = from.get(i);
      if (to.has(i) || !p) continue;
      r.classList.add("gone"); rows.appendChild(r);
      const an = r.animate(path(p, { y: p.y + drop, off: p.off }, at(p), 1, 1, 1, 0), opt);
      an.onfinish = an.oncancel = () => r.remove();
    }
    // The dots on the band ride with their rows: the same path at the same pace, set back from the row by its
    // offset (row places are the dot's place + off). A dot reaching the bottom slides into the current-station
    // square and fades there; a new one comes in at the top with the row it belongs to.
    const dotKs = (pts, fade) => pts.map((p, t) => ({ transform: `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px)`, opacity: fade ? fade(t / (pts.length - 1)) : 1 }));
    const walk = (a, b) => Array.from({ length: 9 }, (_, t) => { const y = a.y + (b.y - a.y) * t / 8; return { x: xAt(y), y }; });
    const stopsAt = svg.querySelector(".rd-stop") || null;
    for (const g of svg.querySelectorAll(".rd-stop[data-i]")) {
      const i = +g.dataset.i, q = to.get(i), p = from.get(i);
      if (p) { g.animate(dotKs(walk(p, q)), opt); continue; }
      const ks = drop > 0 && entry ? entry(q) : null;
      if (ks) {
        // the row's entry keyframes are offsets from its own place: the dot follows them from its place
        const q0 = { x: xAt(q.y), y: q.y };
        g.animate(ks.map((k) => {
          const m = /translate\((-?[\d.]+)px, (-?[\d.]+)px\)/.exec(k.transform);
          return { transform: `translate(${(q0.x + +m[1]).toFixed(1)}px, ${(q0.y + +m[2]).toFixed(1)}px)`, opacity: k.opacity };
        }), opt);
      } else g.animate(dotKs(walk({ y: q.y - drop }, q), (u) => u), opt);
    }
    // old dots whose station is now the current one (or has gone): carried on from their old place, fading out
    for (const g of oldDots) {
      const i = +g.dataset.i, p = from.get(i);
      if (!p) continue;
      const q = to.get(i) || { y: p.y + drop };
      if (to.has(i) && svg.querySelector(`.rd-stop[data-i="${i}"]`)) continue;
      svg.insertBefore(g, stopsAt);
      const an = g.animate(dotKs(walk(p, q), (u) => u < 0.6 ? 1 : Math.max(0, 1 - (u - 0.6) / 0.4)), opt);
      an.onfinish = an.oncancel = () => g.remove();
    }
  }
  rideBox.addEventListener("click", (e) => {
    if (e.target.closest(".rd-flip")) {
      // turn round (the next ◀ / ▶ and auto ride go this way too)
      dir = -dir; came = null; renderArrows(); renderRide(); renderMel(); renderMelTags(); return;
    }
    const w = e.target.closest(".rd-way");
    if (w) { const k = +w.dataset.w; dir = k === trk(+w.closest(".rd-fork").dataset.jn) ? -1 : 1; goManual(k); return; }
    const r = e.target.closest(".rd-row");
    if (r && +r.dataset.i !== cur) goManual(+r.dataset.i);
  });
  new ResizeObserver(([e]) => {
    const sz = [Math.round(e.contentRect.width), Math.round(e.contentRect.height)];
    if (rideSize && sz[0] === rideSize[0] && sz[1] === rideSize[1]) return;
    rideSize = sz.every(Boolean) ? sz : null;
    // a slide under way finishes first (the box often changes by a few px as the transfer strip changes with the
    // station): drawing again now would cut it off
    clearTimeout(rideRedo);
    const wait = rideSlideEnd - performance.now();
    if (wait > 0) rideRedo = setTimeout(() => { if (rideOn()) renderRide(); }, wait + 20);
    else if (rideOn()) renderRide();
  }).observe(rideBox);
  new ResizeObserver(fitRideStage).observe(map.parentElement);
  deskMQ.addEventListener("change", applyView);

  // "fit" maps pick their orientation from the shape of the box they sit in.
  const wrap = map.parentElement;
  // Lines that zoom in keep the tall layout, so the line runs down the box like it does zoomed.
  // The others (short lines, under ZOOM_MIN_N stations) take whichever of the two layouts comes out bigger in the
  // box, on phones (William, 2026-12-21). Going by the box's shape alone, a short north–south line in a phone's wide box got
  // the wide layout, which fills the width: the line came out several times taller than the box and the whole map
  // was shrunk to a sliver with unreadable names (四つ橋線, 堺筋線, 今里筋線, 東京モノレール …).
  const fitScale = (o) => {
    layout(o);
    return Math.min(wrap.clientWidth / W, wrap.clientHeight / H);
  };
  const wantOrient = () => {
    if (MC.type !== "fit") return "geo";
    if (N >= ZOOM_MIN_N || (PHONE_ZOOM && phoneMQ.matches)) return "v";
    const byShape = wrap.clientWidth > wrap.clientHeight * 1.05 ? "h" : "v";
    if (deskMQ.matches || !wrap.clientWidth || !wrap.clientHeight) return byShape;
    const was = ORIENT, zk = ZK;
    ZK = 0;
    const h = fitScale("h"), v = fitScale("v");
    ZK = zk;
    if (was === "h" || was === "v") layout(was); // only trying: put the drawing's numbers back
    // a little in favour of the layout already shown, so a box near the tie doesn't flip back and forth
    const cur = was === "h" ? h : was === "v" ? v : 0;
    if (cur && Math.max(h, v) < cur * 1.08) return was;
    return h > v ? "h" : "v";
  };
  buildMap(wantOrient());
  if (MC.type === "fit") {
    // the box changed shape (window, phone turned): draw the map again if it wants the other orientation
    const refit = () => {
      const o = wantOrient();
      if (o !== ORIENT) { buildMap(o); renderState(); }
    };
    new ResizeObserver(refit).observe(wrap);
    deskMQ.addEventListener("change", refit);
  }
  if (DEBUG_SIZES) debugSizes();
  buildList();
  renderSign(false);
  new ResizeObserver(() => {
    const w = $("lines").clientWidth;
    if (w !== linesW) { linesW = w; lastLinesW = 0; renderLines(); }
  }).observe($("lines"));
  phoneMQ.addEventListener("change", renderLines);
  calmMQ.addEventListener("change", renderLines);
  if (document.fonts) document.fonts.ready.then(() => { lastLinesW = 0; renderLines(); readSign(); fitList(); });
  addEventListener("resize", readSign); // a height-only resize can change the vh-based sizes too
  for (const id of ["ja", "en", "annName"]) fitRO.observe($(id));
  // every row's box: a row can change width without the list changing (columns settling, the number column)
  const rowW = new Map();
  const listRO = new ResizeObserver((es) => {
    let changed = false;
    for (const e of es) { const w = Math.round(e.contentRect.width); if (rowW.get(e.target) !== w) { rowW.set(e.target, w); changed = true; } }
    if (changed) fitList();
  });
  for (const r of rows) listRO.observe(r.st);
  renderState();
  renderArrows();
  applyView();
  zoomPhone();

  // Phones: a handle at the foot of page 1 says the station list and visited count are below, and takes you there
  {
    const p1el = document.querySelector(".p1"), app = document.querySelector(".app");
    if (p1el && app) {
      const hint = document.createElement("button");
      hint.type = "button"; hint.className = "p2hint";
      hint.innerHTML = `<span aria-hidden="true">▼</span> 全 ${N} 駅 · 訪問 <small>STATIONS</small>`;
      hint.setAttribute("aria-label", `全${N}駅の一覧と訪問記録へ  Go to all ${N} stations and visited`);
      hint.addEventListener("click", () => app.scrollTo({ top: p1el.offsetHeight, behavior: calmMQ.matches ? "auto" : "smooth" }));
      p1el.appendChild(hint);
    }
  }

  // Phone pages: the swipe between the two pages drives --t (0 = page 1, 1 = page 2) on every scroll frame,
  // and each page's pieces carry their order in --i so they move one after another. --t is set on those pieces
  // themselves and does not inherit (@property in styles.css): set on the page root it made the browser restyle
  // every element of the page on every frame of the swipe.
  const pieces = [...document.querySelectorAll(".page > *")];
  document.querySelectorAll(".page").forEach((pg) => {
    [...pg.children].forEach((el, k) => el.style.setProperty("--i", k));
  });
  const p1 = document.querySelector(".p1"), scroller = document.querySelector(".app");
  let tFrame = 0, tNow = "";
  const setT = () => {
    tFrame = 0;
    const h = p1 && p1.offsetHeight;
    const t = h ? Math.min(1, Math.max(0, (scroller.scrollTop || scrollY) / h)).toFixed(3) : "0";
    if (t === tNow) return;
    tNow = t;
    for (const el of pieces) el.style.setProperty("--t", t);
  };
  const onScroll = () => { if (!tFrame) tFrame = requestAnimationFrame(setT); };
  addEventListener("scroll", onScroll, { passive: true });
  scroller.addEventListener("scroll", onScroll, { passive: true }); // phones: the pages scroll inside .app
  addEventListener("resize", setT);
  setT();

  renderFast();
  renderMode();
  // a trip leg starts riding by itself, once the arrival doors have opened
  if (trip) setTimeout(() => { if (trip && !autoOn && cur === trip.legs[trip.k].s[trip.pos]) tripStart(); }, arrival ? 1300 : 500);
})();
