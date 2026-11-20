(() => {
  "use strict";
  const S = window.STATIONS;
  const N = S.length;
  const $ = (id) => document.getElementById(id);
  const SVG = "http://www.w3.org/2000/svg";
  const el = (name, attrs, parent) => {
    const e = document.createElementNS(SVG, name);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };

  // ── saved state ───────────────────────────
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } }
  };
  const visited = new Set(store.get("ym.visited", []).filter((i) => i >= 0 && i < N));
  let cur = Math.min(N - 1, Math.max(0, store.get("ym.cur", 0) | 0));
  let soundOn = store.get("ym.sound", true);
  let fast = store.get("ym.fast", false); // 2x speed in auto mode
  let autoTimer = null;

  // ── map ───────────────────────────────────
  const K = 6000, KX = Math.cos(35.68 * Math.PI / 180);
  const LON0 = 139.7002, LAT1 = 35.7381, PADL = 122, PADT = 52, W = 600, H = 826;
  const proj = (lat, lon) => [PADL + (lon - LON0) * KX * K, PADT + (LAT1 - lat) * K];
  const P = S.map((s) => proj(s.lat, s.lon));
  const KM = K / 111.19;

  const map = $("map");
  map.setAttribute("viewBox", `0 0 ${W} ${H}`);
  const dots = [], labels = [], segs = [];
  let marker;

  function buildMap() {
    const grid = el("g", { class: "grid" }, map);
    for (let x = PADL % KM; x < W; x += KM) el("line", { x1: x, y1: 0, x2: x, y2: H }, grid);
    for (let y = PADT % KM; y < H; y += KM) el("line", { x1: 0, y1: y, x2: W, y2: y }, grid);

    // landmarks for orientation
    const [px, py] = proj(35.6852, 139.7528);
    el("circle", { class: "palace", cx: px, cy: py, r: 30 }, map);
    el("text", { class: "palace-t", x: px, y: py + 5, "text-anchor": "middle" }, map).textContent = "皇居";
    const chuo = [[35.6896, 139.7006], [35.6812, 139.7113], [35.6800, 139.7203], [35.6860, 139.7302], [35.6910, 139.7357],
      [35.7021, 139.7450], [35.7020, 139.7535], [35.6996, 139.7652], [35.6918, 139.7709]].map((c) => proj(c[0], c[1]));
    el("path", { class: "chuo", d: "M" + chuo.map((p) => p.map((v) => v.toFixed(1)).join(",")).join("L") }, map);
    el("text", { class: "chuo-t", x: chuo[4][0] - 8, y: chuo[4][1] - 22, "text-anchor": "end" }, map).textContent = "中央線";

    // track
    el("polygon", { class: "track", points: P.map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" ") }, map);
    for (let i = 0; i < N; i++) {
      const a = P[i], b = P[(i + 1) % N];
      segs.push(el("line", { class: "seg", x1: a[0], y1: a[1], x2: b[0], y2: b[1] }, map));
    }

    // labels point away from the centre of the loop
    const cx = P.reduce((t, p) => t + p[0], 0) / N, cy = P.reduce((t, p) => t + p[1], 0) / N;
    const gl = el("g", {}, map), gd = el("g", {}, map);
    P.forEach(([x, y], i) => {
      const dx = x - cx, dy = y - cy, len = Math.hypot(dx, dy);
      const side = S[i].side, ux = side ? (side === "r" ? 1 : -1) : dx / len, uy = side ? 0 : dy / len;
      const t = el("text", {
        class: "lb", x: x + ux * 15, y: y + uy * 15 + 6 + uy * 6,
        "text-anchor": ux > 0.3 ? "start" : ux < -0.3 ? "end" : "middle"
      }, gl);
      t.textContent = S[i].ja;
      labels.push(t);
      dots.push(el("circle", { class: "dot", cx: x, cy: y, r: 5.5 }, gd));
    });

    marker = el("g", { class: "marker" }, map);
    el("circle", { cx: 0, cy: 0, r: 10 }, marker);
    el("rect", { x: -9, y: -9, width: 18, height: 18, rx: 5 }, marker);

    // scale + north
    const sc = el("g", { class: "scale" }, map);
    el("line", { x1: 24, y1: H - 22, x2: 24 + KM, y2: H - 22 }, sc);
    el("text", { x: 32 + KM, y: H - 18 }, sc).textContent = "1km";
    const no = el("g", { class: "north" }, map);
    el("path", { d: `M${W - 30},30 l7,18 l-7,-5 l-7,5 z` }, no);
    el("text", { x: W - 30, y: 22, "text-anchor": "middle" }, no).textContent = "N";

    // tap targets on top
    P.forEach(([x, y], i) => {
      const h = el("circle", { class: "hit", cx: x, cy: y, r: 14 }, map);
      el("title", {}, h).textContent = `${S[i].ja} ${S[i].en}`;
      h.addEventListener("click", () => goManual(i));
    });
  }

  // ── list + segment bar ────────────────────
  const listEl = $("list"), segBar = $("segs");
  const rows = [], cells = [];
  function buildList() {
    S.forEach((s, i) => {
      const li = document.createElement("li");
      const st = document.createElement("button");
      st.type = "button"; st.className = "st";
      st.innerHTML = `<span class="chk" aria-hidden="true"></span><span class="nm${[...s.ja].length > 5 ? " long" : ""}">${s.ja}</span><span class="no">JY${String(s.n).padStart(2, "0")}</span>`;
      st.addEventListener("click", () => goManual(i));
      li.append(st);
      listEl.appendChild(li);
      rows.push({ li, st });
      cells.push(segBar.appendChild(document.createElement("i")));
    });
  }

  // ── rendering ─────────────────────────────
  const spans = (text) => [...text].map((c) => c === " " || c === "-" ? '<span class="gap"></span>' : `<span>${c}</span>`).join("");

  function linesHTML(s) {
    if (!s.tr.length) return '<span class="none">乗換なし · No transfers</span>';
    return s.tr.map((k) => {
      const l = window.LINES[k];
      const ic = l.kind === "sk"
        ? `<span class="ic sk" style="--c:${l.color}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 15c0-5 5-9 12-9h6v9a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zm9-6.5c-2.6.4-4.6 1.6-5.8 3.5H12zm2 0V12h5V8.5z"/></svg></span>`
        : `<span class="ic ${l.kind}" style="--c:${l.color}">${l.code}</span>`;
      return `<div class="line">${ic}<span class="tx"><b${[...l.ja].length > 6 ? ' class="long"' : ""}>${l.ja}</b><small>${l.en}</small></span></div>`;
    }).join("");
  }

  // Phones: the transfer lines run as a strip that slides right → left and loops forever.
  // Desktop: a grid whose height is fixed to the busiest station, so nothing below moves.
  // Desktop = the one-screen layout; everything else gets the phone layout.
  const deskMQ = matchMedia("(min-width: 900px) and (orientation: landscape) and (min-height: 540px)");
  const phoneMQ = { get matches() { return !deskMQ.matches; }, addEventListener: (t, f) => deskMQ.addEventListener(t, f) };
  const calmMQ = matchMedia("(prefers-reduced-motion: reduce)");
  const SPEED = 38; // px per second
  function renderLines() {
    const box = $("lines"), s = S[cur];
    box.classList.remove("marquee");
    box.style.removeProperty("--dur");
    if (!phoneMQ.matches) { box.innerHTML = linesHTML(s); fixLinesHeight(); return; }
    box.style.minHeight = ""; lastLinesW = 0;
    const one = linesHTML(s);
    box.innerHTML = `<div class="track">${one}</div>`;
    box.scrollLeft = 0;
    const setW = box.firstElementChild.scrollWidth;
    if (!s.tr.length || calmMQ.matches || setW <= box.clientWidth - 24) return;
    // Two identical copies: sliding by exactly one copy's width makes a seamless loop.
    box.innerHTML = `<div class="track">${one}<div class="dup" aria-hidden="true">${one}</div></div>`;
    box.style.setProperty("--dur", (setW / SPEED).toFixed(2) + "s");
    box.classList.add("marquee");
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
  
  function renderSign(animate) {
    const s = S[cur];
    $("code").textContent = s.code;
    $("num").textContent = String(s.n).padStart(2, "0");
    const ja = $("ja");
    ja.style.setProperty("--n", Math.max(2, [...s.ja].length));
    ja.innerHTML = spans(s.ja);
    $("en").innerHTML = spans(s.en.toUpperCase());
    renderLines();
    $("lineCount").textContent = s.tr.length > 1 ? `${s.tr.length}路線` : "";
    $("melName").textContent = window.MELODIES[s.mel] || s.mel;
    $("annName").textContent = s.en;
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
      segs[i].classList.toggle("v", v && visited.has((i + 1) % N));
      rows[i].li.classList.toggle("v", v);
      rows[i].li.classList.toggle("cur", c);
      rows[i].st.setAttribute("aria-label", `${S[i].ja}${v ? "（制覇済み）" : ""}`);
      cells[i].className = (v ? "v " : "") + (c ? "cur" : "");
    }
    marker.style.transform = `translate(${P[cur][0]}px, ${P[cur][1]}px)`;
    const n = visited.size, pct = Math.round(n / N * 100);
    $("count").textContent = n;
    $("meter").style.width = pct + "%";
    $("pct").textContent = n === N ? "山手線 一周制覇！ 🎉" : `山手線 ${pct}% 制覇`;
    store.set("ym.visited", [...visited]);
    store.set("ym.cur", cur);
  }

  // Arriving at a station (by tap, arrow or auto ride) marks it visited.
  function select(i, play) {
    cur = (i + N) % N;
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
  const melUrl = (s) => encodeURI(`train station audio/${s.mel}.mp3`);
  const annUrl = (s) => encodeURI(`train announcement/${String(s.n === 1 ? 31 : s.n).padStart(2, "0")} - ${s.en}.mp3`);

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
    player.src = p === "mel" ? melUrl(s) : annUrl(s);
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
  function playSeq(done) {
    stopAudio();
    if (!soundOn) return;
    chain = true; onDone = done || null;
    startPart("mel");
  }
  function playAnnOnly() {
    stopAudio();
    if (!soundOn) return;
    startPart("ann");
  }

  // ── auto ride: goes round the loop forever, waiting for each station's audio ──
  // Nothing plays on page load. The first tap on a station, ◀ / ▶, a play button or the
  // mode button starts auto mode (that tap also lets the browser play sound).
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
  function autoStep() {
    if (!autoOn) return;
    select(cur + 1, false);
    autoWait();
  }
  function startAuto() {
    started = true; audioLocked = false;
    autoOn = true; renderMode();
    visited.add(cur); renderState();
    autoWait();
  }
  function stopAuto() {
    if (!autoOn) return;
    autoOn = false; clearTimeout(autoTimer); autoTimer = null; onDone = null;
    renderMode();
  }
  // The very first tap starts auto mode from the chosen station; after that, moving by hand switches to manual.
  function goManual(i) {
    if (!started) { select(i, false); startAuto(); return; }
    stopAuto(); select(i, true);
  }
  // First tap on a play button also starts auto mode.
  function firstStart() {
    if (started) return false;
    if (!soundOn) setSound(true);
    startAuto();
    return true;
  }

  // ── wiring ────────────────────────────────
  function renderSound() {
    const b = $("sound");
    b.setAttribute("aria-pressed", soundOn);
    b.textContent = soundOn ? "♪ 音 ON" : "♪ 音 OFF";
  }
  function setSound(on) {
    soundOn = on; store.set("ym.sound", soundOn); renderSound();
    if (!on) stopAudio();
    if (autoOn) autoWait();
  }
  $("sound").addEventListener("click", () => setSound(!soundOn));
  $("pMel").addEventListener("click", () => {
    if (firstStart()) return;
    if (part === "mel") { stopAuto(); stopAudio(); return; }
    stopAuto(); if (!soundOn) setSound(true); playSeq();
  });
  $("pAnn").addEventListener("click", () => {
    if (firstStart()) return;
    if (part === "ann") { stopAuto(); stopAudio(); return; }
    stopAuto(); if (!soundOn) setSound(true); playAnnOnly();
  });
  $("prev").addEventListener("click", () => goManual(cur - 1));
  $("next").addEventListener("click", () => goManual(cur + 1));
  $("mode").addEventListener("click", () => {
    if (autoOn) { stopAuto(); stopAudio(); } else startAuto();
  });
  $("fast").addEventListener("click", () => {
    fast = !fast; store.set("ym.fast", fast);
    renderFast(); applyRate();
  });
  $("reset").addEventListener("click", () => {
    if (visited.size && !confirm("制覇の記録をリセットしますか？\nReset all visited stations?")) return;
    visited.clear(); visited.add(cur); renderState();
  });
  document.addEventListener("keydown", (e) => {
    if (e.target.closest && e.target.closest("button") && (e.key === " " || e.key === "Enter")) return;
    if (e.key === "ArrowRight") goManual(cur + 1);
    else if (e.key === "ArrowLeft") goManual(cur - 1);
    else if (e.key === " ") { e.preventDefault(); $("mode").click(); }
  });

  buildMap();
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

  // Phone pages: mark the page that fills the screen as active (drives the transition),
  // and stagger its pieces so they arrive one after another.
  document.querySelectorAll(".page").forEach((pg) => {
    [...pg.children].forEach((el, k) => el.style.setProperty("--i", k));
  });
  const pageIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => e.target.classList.toggle("active", e.intersectionRatio >= 0.5));
  }, { threshold: [0, 0.5, 1] });
  document.querySelectorAll(".page").forEach((pg) => pageIO.observe(pg));

  renderFast();
  renderMode();
})();
