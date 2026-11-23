// One page for every Shinkansen group: ?line=<slug> picks the group (window.SK_LINES in data.js). Lines that share
// more than one station are one group drawn as one line with branches (east: 東北・北海道, 山形, 秋田, 上越, 北陸).
// Runs in <head> to set the line's colours before anything is drawn; SK.boot() at the end of <body> fills in
// the line's names, builds the network map / line picker, then loads ../shared/lines.js, lines/<slug>.js and
// ../shared/app.js in order, exactly as a single-line page would. Switching lines reloads the page with the
// new ?line=, so app.js never has to tear one line down; each line keeps its own saved progress (LINE.key).
window.SK = (() => {
  "use strict";
  const V = (() => { try { return new URL(document.currentScript.src).searchParams.get("v") || ""; } catch (e) { return ""; } })();
  const withV = (u) => V ? `${u}?v=${V}` : u;
  const LS = window.SK_LINES;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  };
  // the former one-line slugs now open their group (old links, bookmarks and the last line saved below)
  const ALIAS = { "tohoku-hokkaido": "east", yamagata: "east", akita: "east", joetsu: "east", hokuriku: "east" };
  const bySlug = (s) => LS.find((l) => l.slug === (ALIAS[s] || s));
  const url = (l, hash) => `?line=${l.slug}${hash || ""}`;

  // ?line= wins; otherwise the line last opened here, otherwise the first (東海道・山陽).
  const asked = new URLSearchParams(location.search).get("line");
  const L = bySlug(asked) || bySlug(store.get("sk.line")) || LS[0];
  if (asked && asked !== L.slug) { try { history.replaceState(null, "", location.pathname + url(L, location.hash)); } catch (e) { /* ignore */ } }
  store.set("sk.line", L.slug);
  // Arrived from a transfer chip (#at=<station>…): the picker's links carry it on, so choosing a group from the
  // network map still opens it at that station (app.js clears the hash once it has read it).
  const ARR = /(^|[#&])at=/.test(location.hash) ? location.hash : "";

  const style = document.createElement("style");
  style.textContent = L.theme;
  document.head.appendChild(style);
  document.title = L.title;
  const desc = document.querySelector('meta[name="description"]');
  if (desc && L.desc) desc.setAttribute("content", L.desc);
  window.LINE_SLUG = L.slug;

  // ── network map: every line north-up, the current one on top ──
  const SVGNS = "http://www.w3.org/2000/svg";
  const el = (name, attrs, parent) => {
    const e = document.createElementNS(SVGNS, name);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };
  const KX = Math.cos(36 * Math.PI / 180);
  const all = LS.flatMap((l) => l.st);
  const minX = Math.min(...all.map((s) => s[2])) * KX, maxX = Math.max(...all.map((s) => s[2])) * KX;
  const minY = -Math.max(...all.map((s) => s[1])), maxY = -Math.min(...all.map((s) => s[1]));
  // runs of stations to draw as one polyline (a station with `from` starts a branch at that station)
  const runs = (l) => {
    const out = []; let run = [l.st[0]];
    l.st.slice(1).forEach((s) => { if (s[3] != null) { out.push(run); run = [l.st[s[3]]]; } run.push(s); });
    out.push(run);
    return out;
  };
  function drawNet(svg, size, opts) {
    svg.replaceChildren();
    const pad = opts.pad, K = (size - pad * 2) / Math.max(maxX - minX, maxY - minY);
    const W = Math.round((maxX - minX) * K + pad * 2), H = Math.round((maxY - minY) * K + pad * 2);
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    const xy = (s) => [pad + (s[2] * KX - minX) * K, pad + (-s[1] - minY) * K];
    const pts = (run) => run.map((s) => xy(s).map((v) => v.toFixed(1)).join(",")).join(" ");
    const order = [...LS.filter((l) => l !== L), L];
    const groups = {};
    for (const l of order) {
      const g = el(opts.links ? "a" : "g", { class: "sk-net-line" + (l === L ? " cur" : ""), "data-slug": l.slug, style: `--c:${l.color}` }, svg);
      if (opts.links) { g.setAttribute("href", url(l, l === L ? "" : ARR)); el("title", {}, g).textContent = `${l.ja}  ${l.route}`; }
      for (const r of runs(l)) {
        if (opts.links) el("polyline", { class: "hit", points: pts(r) }, g);
        el("polyline", { class: "ln", points: pts(r) }, g);
      }
      if (opts.dots) for (const s of l.st) { const [x, y] = xy(s); el("circle", { class: "st", cx: x.toFixed(1), cy: y.toFixed(1), r: opts.dots }, g); }
      groups[l.slug] = g;
    }
    if (opts.labels) { // a few city names so the shape reads as Japan
      for (const [name, lat, lon, a, dy] of [["東京", 35.68, 139.77, "start", 4], ["大阪", 34.73, 135.5, "middle", 18], ["博多", 33.59, 130.42, "end", -6], ["函館", 41.9, 140.65, "end", 4], ["新潟", 37.91, 139.06, "end", 4], ["金沢", 36.58, 136.65, "end", 4], ["鹿児島", 31.58, 130.54, "start", 4]]) {
        const [x, y] = xy([name, lat, lon]);
        el("circle", { class: "city", cx: x.toFixed(1), cy: y.toFixed(1), r: 2.6 }, svg);
        el("text", { class: "city-t", x: (x + (a === "start" ? 7 : a === "end" ? -7 : 0)).toFixed(1), y: (y + dy).toFixed(1), "text-anchor": a }, svg).textContent = name;
      }
    }
    return groups;
  }

  function boot() {
    const $ = (id) => document.getElementById(id);
    const N = L.st.length;
    $("skName").textContent = L.ja;
    $("skSub").textContent = L.sub;
    $("skCode").textContent = L.code || "";
    $("skTotal").textContent = `/ ${N}`;
    $("skN").textContent = N;
    $("pct").textContent = `${L.ja} 0%`;
    $("skMapwrap").setAttribute("aria-label", `${L.ja} 路線図`);
    $("map").setAttribute("aria-label", `${L.ja} map`);

    // picker
    const menu = $("skMenu"), pick = $("skPick"), inset = $("skInset");
    drawNet($("skInsetMap"), 120, { pad: 6 });
    const groups = drawNet($("skNet"), 360, { pad: 16, links: true, dots: 2.2, labels: true });
    const list = $("skList");
    for (const l of LS) {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = url(l, l === L ? "" : ARR); // (this group is already at that station)
      a.className = "sk-item" + (l === L ? " cur" : "");
      a.style.setProperty("--c", l.color);
      if (l === L) a.setAttribute("aria-current", "page");
      a.innerHTML = `<i aria-hidden="true"></i><span><b></b><small></small></span><em></em>`;
      a.querySelector("b").textContent = l.ja;
      a.querySelector("small").textContent = l.route;
      a.querySelector("em").textContent = `${l.st.length}駅`;
      const hi = (on) => { const g = groups[l.slug]; if (g) { g.classList.toggle("hi", on); if (on) g.parentNode.appendChild(g); } };
      a.addEventListener("mouseenter", () => hi(true));
      a.addEventListener("mouseleave", () => hi(false));
      a.addEventListener("focus", () => hi(true));
      a.addEventListener("blur", () => hi(false));
      li.appendChild(a);
      list.appendChild(li);
    }
    let opener = null;
    const open = (on, from) => {
      menu.hidden = !on;
      pick.setAttribute("aria-expanded", String(on));
      if (on) { opener = from; (list.querySelector(".cur") || list.querySelector("a")).focus(); }
      else if (opener) { opener.focus(); opener = null; }
    };
    pick.addEventListener("click", () => open(menu.hidden, pick));
    // Arriving without a line (the home page's 新幹線ネットワーク card, a bare /shinkansen/ link, or a 新幹線 chip at a
    // station on more than one group, such as 東京): start on the network map so the group is chosen there. The last-used line sits behind it, and ✕ / Esc goes to it.
    if (!asked) open(true, pick);
    inset.addEventListener("click", () => open(true, inset));
    $("skClose").addEventListener("click", () => open(false));
    menu.addEventListener("click", (e) => { if (e.target === menu) open(false); });
    // while the picker is open, keys belong to it (app.js would otherwise move the train on ← → / space)
    window.addEventListener("keydown", (e) => {
      if (menu.hidden) return;
      if (e.key === "Escape") { e.stopPropagation(); open(false); }
      else if (e.key === "ArrowLeft" || e.key === "ArrowRight" || e.key === " ") e.stopPropagation();
    }, true);

    // The inset goes in whichever corner of the line map covers the fewest station names and dots
    // (checked again whenever the map is redrawn for a new window size).
    const CORNERS = ["tr", "br", "bl", "tl"];
    const hits = () => {
      const r = inset.getBoundingClientRect();
      let n = 0;
      for (const e of $("map").querySelectorAll("text, circle, rect")) {
        const b = e.getBoundingClientRect();
        if (b.width && b.right > r.left - 4 && b.left < r.right + 4 && b.bottom > r.top - 4 && b.top < r.bottom + 4) n++;
      }
      return n;
    };
    const placeInset = () => {
      if (getComputedStyle(inset).display === "none") return;
      let best = null;
      for (const c of CORNERS) {
        inset.dataset.at = c;
        const n = hits();
        if (!best || n < best.n) best = { c, n };
        if (!n) break;
      }
      inset.dataset.at = best.c;
    };
    let placeT = 0;
    const placeSoon = () => { clearTimeout(placeT); placeT = setTimeout(placeInset, 250); };
    addEventListener("resize", placeSoon);

    // the line itself: same scripts, same order as a single-line page
    for (const src of ["../shared/lines.js", `lines/${L.slug}.js`, "../shared/app.js"]) {
      const s = document.createElement("script");
      s.src = withV(src);
      s.async = false;
      if (src.endsWith("app.js")) s.onload = placeSoon;
      document.body.appendChild(s);
    }
  }
  return { boot, line: L };
})();
