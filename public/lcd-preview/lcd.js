// Renders one in-train display prototype (see views.js) from the line's STATIONS. Preview only.
(() => {
  const L = window.LINE, ALL = window.STATIONS, LINES = window.LINES, V = window.VIEW;
  const $ = (id) => document.getElementById(id);
  const scr = $("scr");
  const pad = (n) => String(n).padStart(2, "0");
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // ---- per-view setup: the route ridden, the stops this train makes, colours, speeds --------------------------
  const firstBranch = ALL.findIndex((s) => s.from);
  const mainOnly = firstBranch > 0 ? ALL.slice(0, firstBranch) : ALL.slice();
  const CFG = {
    jre:        { speed: 48, color: "#c9242f", car: 10, type: ["各駅停車", "Local"] },
    metro:      { speed: 28, color: "#f39700", car: 3 },
    jrwcurve:   { speed: 34, color: "#e8422e", car: 1, type: ["普通", "Local"] },
    shinkansen: { speed: 0,  color: "#1b5fae", car: 7, stops: ["東京", "品川", "新横浜", "名古屋", "京都", "新大阪"],
                  times: { 東京: 0, 品川: 7, 新横浜: 18, 名古屋: 94, 京都: 129, 新大阪: 144 } },
    doorside:   { speed: 42, color: "#00b2e5", car: 4, type: ["各駅停車", "Local"] },
    led:        { speed: 38, color: "#20a288", type: ["各停", "Local"] },
    lampmap:    { speed: 45, color: "#d7262f", type: ["普通", "Local"] },
    pattern:    { speed: 52, color: "#2288cc", type: ["快速急行", "Rapid Exp."],
                  stops: ["新宿", "代々木上原", "下北沢", "登戸", "新百合ヶ丘", "町田", "相模大野", "海老名", "本厚木", "愛甲石田",
                          "伊勢原", "鶴巻温泉", "東海大学前", "秦野", "渋沢", "新松田", "開成", "小田原"] },
    wholeline:  { speed: 33, color: "#e5171f", car: 5 },
    branch:     { speed: 50, color: "#e8383d", type: ["快特", "Ltd. Exp."],
                  stops: ["泉岳寺", "品川", "京急蒲田", "羽田空港第3ターミナル", "羽田空港第1・第2ターミナル"] }
  }[V.id];

  let S = mainOnly;
  if (V.id === "branch") { // 泉岳寺 … 京急蒲田, then the 空港線
    const kamata = ALL.findIndex((s) => s.ja === "京急蒲田");
    S = ALL.slice(0, kamata + 1).concat(ALL.slice(firstBranch));
  }
  const isStop = (s) => !CFG.stops || CFG.stops.includes(s.ja);
  const STOPS = S.map((s, k) => k).filter((k) => isStop(S[k]));
  const C = CFG.color;
  const lineMeta = (k) => LINES[k] || null;
  const dest = S[STOPS[STOPS.length - 1]];

  function num(s) {
    if (V.id === "shinkansen") return null;
    const pre = s.pre || (V.id === "jrwcurve" ? "O" : V.id === "wholeline" ? "M" : V.id === "lampmap" ? "A" : L.code);
    return [pre, pad(s.n)];
  }
  function km(a, b) {
    const r = Math.PI / 180, dLat = (b.lat - a.lat) * r, dLon = (b.lon - a.lon) * r;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLon / 2) ** 2;
    return 12742 * Math.asin(Math.sqrt(h));
  }
  // minutes from "just left S[from]" to S[k]: running time at the line's average speed plus 30 s per stop on the way
  function mins(from, k) {
    let t = 0;
    for (let j = from; j < k; j++) t += km(S[j], S[j + 1]) / CFG.speed * 60 + (j > from && isStop(S[j]) ? 0.5 : 0);
    return Math.max(1, Math.round(t));
  }
  const clock = (add = 0) => { const d = new Date(Date.now() + add * 60000); return `${d.getHours()}:${pad(d.getMinutes())}`; };
  const hm = (m) => `${Math.floor(m / 60)}:${pad(m % 60)}`;

  function icon(k) {
    const l = lineMeta(k);
    if (!l) return "";
    if (l.kind === "sk") return `<i class="ic sk" style="--c:${l.color}">新</i>`;
    return `<i class="ic ${l.kind}" style="--c:${l.color}">${esc(l.code || l.ja.slice(0, 1))}</i>`;
  }
  // transfer keys, with all the per-line Shinkansen keys shown once as 新幹線
  const trKeys = (s) => { let sk = false; return (s.tr || []).filter((k) => { const l = lineMeta(k); if (!l) return false; if (l.kind !== "sk") return true; if (sk) return false; return (sk = true); }); };
  const trNames = (s) => [...new Set((s.tr || []).map((k) => lineMeta(k)).filter(Boolean).map((l) => l.kind === "sk" ? "新幹線" : l.ja))];
  const badge = (s, cls = "") => { const n = num(s); return n ? `<span class="no ${cls}"><small>${n[0]}</small>${n[1]}</span>` : ""; };

  // ---- state --------------------------------------------------------------------------------------------------
  let at = 1;                    // index into STOPS of the next stop
  let page = 0, pageTimer = 0;   // alternating JA / EN pages
  function setPageTimer() {
    clearInterval(pageTimer);
    pageTimer = setInterval(() => { page ^= 1; draw(); }, 6000);
  }

  // ---- shrink-to-fit (same rule as the site's fitLine: never wrap, never cut, shrink instead) ------------------
  function fitAll() {
    for (const el of scr.querySelectorAll(".fit, .fitv")) {
      el.style.fontSize = "";
      const v = el.classList.contains("fitv");
      const have = v ? el.clientHeight : el.clientWidth, need = v ? el.scrollHeight : el.scrollWidth;
      if (need > have + 0.5) el.style.fontSize = (parseFloat(getComputedStyle(el).fontSize) * have / need * 0.98).toFixed(2) + "px";
    }
    for (const t of scr.querySelectorAll("text[data-max]")) {
      const max = +t.dataset.max, w = t.getComputedTextLength();
      if (w > max) t.setAttribute("font-size", (parseFloat(t.getAttribute("font-size")) * max / w).toFixed(2));
    }
  }

  // ---- views --------------------------------------------------------------------------------------------------
  const R = {};

  // 1. JR East E233/E235: black header, red arrow with minute circles, grey passed part, JA (vertical) / EN (diagonal)
  R.jre = (i, prev) => {
    const en = page === 1, s = S[i];
    const cols = []; for (let k = prev; k < S.length && cols.length < 7; k++) cols.push(k);
    const cells = cols.map((k, c) => {
      const passed = k <= prev, m = passed ? "" : mins(prev, k), last = c === cols.length - 1;
      return `<div class="col ${passed ? "passed" : ""} ${k === i ? "nx" : ""}">
        <div class="nm">${en ? `<div class="dn"><span class="fit">${esc(S[k].en)}</span></div>` : `<div class="vn fitv">${esc(S[k].ja)}</div>`}</div>
        <div class="cell ${passed ? "g" : "r"} ${last && !passed ? "tip" : ""}">${c === 1 ? '<i class="chev"></i>' : ""}
          <b class="${passed ? "dot" : "min"}">${m}</b>${last && !passed ? `<em>${en ? "(min)" : "(分)"}</em>` : ""}</div>
        <div class="sq">${badge(S[k])}</div>
        <div class="tr">${trKeys(S[k]).slice(0, 3).map(icon).join("")}</div>
      </div>`;
    }).join("");
    return `<div class="v-jre">
      <div class="hd">
        <div class="ty"><b>${en ? CFG.type[1] : CFG.type[0]}</b><span>${en ? `<small>for</small> ${esc(dest.en)}` : `${esc(dest.ja)}<small>ゆき</small>`}</span></div>
        <div class="meta"><span>${en ? "Time" : "現在時刻"} <b>${clock()}</b></span><span class="car">${en ? "Car No." : ""}<b>${CFG.car}</b>${en ? "" : "号車"}</span></div>
        <div class="nxt"><span class="lbl">${en ? "Next" : "つぎは"}</span>${badge(s, "big")}<span class="name fit">${esc(en ? s.en : s.ja)}</span></div>
      </div>
      <div class="bd ${en ? "en" : "ja"}">${cells}</div>
      <div class="ft">${en ? "Times are approximate." : "のりかえ、待合せ時間は含まれません。"}</div>
    </div>`;
  };

  // 2. Tokyo Metro: white, ring badge, line-colour arrow with minute boxes, transfers above, vertical kanji below
  R.metro = (i, prev) => {
    const en = page === 1, s = S[i], n = num(s);
    const cols = []; for (let k = prev; k < S.length && cols.length < 6; k++) cols.push(k);
    const cells = cols.map((k, c) => {
      const passed = k <= prev, nn = num(S[k]);
      const tr = trKeys(S[k]).slice(0, 4);
      return `<div class="col ${passed ? "passed" : ""}">
        <div class="tr">${tr.map((t) => `<div class="fit">${icon(t)}${esc(lineMeta(t).kind === "sk" ? "新幹線" : lineMeta(t).ja)}</div>`).join("")}</div>
        <div class="cell ${c === cols.length - 1 ? "tip" : ""}">${c === 1 ? '<i class="chev"></i>' : ""}<b>${passed ? "" : mins(prev, k)}</b>${c === cols.length - 1 ? "<em>分</em>" : ""}</div>
        <div class="code">${nn[0]}-${nn[1]}</div>
        <div class="vn fitv">${esc(S[k].ja)}</div>
      </div>`;
    }).join("");
    return `<div class="v-metro">
      <div class="hd">
        <div class="for">${en ? `For ${esc(dest.en)}` : `${esc(dest.ja)} ゆき`}</div>
        <div class="car">${en ? "Car No." : "号車"}<b>${CFG.car}</b></div>
        <div class="nxt"><span class="lbl">${en ? "Next" : "つぎは"}</span><span class="rbadge"><small>${n[0]}</small>${+n[1]}</span><span class="name fit">${esc(en ? s.en : s.ja)}</span></div>
      </div>
      <div class="bd">${cells}</div>
      <div class="ft">運転状況により、多少時間は異なります。</div>
    </div>`;
  };

  // 3. JR West 323: black header, the route bends across the screen, stations step up the curve
  R.jrwcurve = (i, prev) => {
    const s = S[i], n = num(s);
    const ahead = []; for (let k = i; k < i + 6; k++) ahead.push(S[k % S.length]);
    const dir = [S[(i + 3) % S.length], S[(i + 9) % S.length]];
    const legend = trKeys(s).slice(0, 8);
    return `<div class="v-jrw">
      <div class="hd">
        <div class="ty"><span class="lc">${n[0]}</span><b>${CFG.type[0]}</b></div>
        <div class="dir"><span class="fit">${esc(dir[0].ja)}・${esc(dir[1].ja)}</span><small>方面</small></div>
        <div class="car"><b>${CFG.car}</b>号車</div>
        <div class="nxt"><span class="lbl">つぎは</span>${badge(s, "big")}<span class="name fit">${esc(s.ja)}</span></div>
      </div>
      <div class="bd">
        <svg viewBox="0 0 390 440" id="curve"></svg>
        <div class="legend">${legend.map((t) => `<div class="fit">${icon(t)}${esc(lineMeta(t).kind === "sk" ? "新幹線" : lineMeta(t).ja)}</div>`).join("")}</div>
      </div>
    </div>`;
  };
  R.jrwcurve.after = (i, prev) => {
    const svg = $("curve"), NS = "http://www.w3.org/2000/svg";
    const d = "M 430 470 C 330 380, 300 170, 120 -10";
    const p = document.createElementNS(NS, "path"); p.setAttribute("d", d);
    svg.appendChild(p);
    const len = p.getTotalLength(), at = (f) => p.getPointAtLength(len * f);
    const ang = (f) => { const a = at(f - 0.005), b = at(f + 0.005); return Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI; };
    const cut = 0.27;
    let h = `<path d="${d}" fill="none" stroke="${C}" stroke-width="44"/>
      <path d="${d}" fill="none" stroke="#9a9a9a" stroke-width="44" stroke-dasharray="${len * cut} ${len}"/>`;
    const fr = [0.19, 0.35, 0.48, 0.61, 0.73, 0.85, 0.96];
    const list = [S[prev]].concat(Array.from({ length: 6 }, (_, k) => S[(i + k) % S.length]));
    list.forEach((st, k) => {
      const f = fr[k], q = at(f), a = ang(f), nx = k === 1, gone = k === 0;
      h += `<ellipse cx="${q.x}" cy="${q.y}" rx="${nx ? 17 : 13}" ry="${nx ? 11 : 8}" transform="rotate(${a} ${q.x} ${q.y})" fill="${nx ? "#f2c230" : "#fff"}"/>`;
      const nn = num(st), fs = nx ? 30 : gone ? 26 : 22, sq = nx ? 30 : 24;
      const ex = q.x - 34;
      h += `<g class="${gone ? "gone" : ""}"><rect x="${ex - sq}" y="${q.y - sq / 2 + 4}" width="${sq}" height="${sq}" rx="2" fill="${gone ? "#9a9a9a" : C}"/>
        <text x="${ex - sq / 2}" y="${q.y + 1}" font-size="${sq * 0.32}" text-anchor="middle" fill="#fff" font-weight="700">${nn[0]}</text>
        <text x="${ex - sq / 2}" y="${q.y + sq * 0.42 + 3}" font-size="${sq * 0.45}" text-anchor="middle" fill="#fff" font-weight="700">${+nn[1]}</text>
        <text x="${ex - sq - 6}" y="${q.y + fs * 0.4 + 3}" font-size="${fs}" text-anchor="end" data-max="${Math.max(40, ex - sq - 12)}" class="sn">${esc(st.ja)}</text></g>`;
    });
    const t = at(cut), a = ang(cut);
    h += `<polygon points="-12,-24 6,-24 16,0 6,24 -12,24 -2,0" transform="translate(${t.x} ${t.y}) rotate(${a})" fill="#2f7fd6" stroke="#fff" stroke-width="3"/>`;
    svg.innerHTML = h;
  };

  // 4. Shinkansen (N700S style): train name, next stop with arrival time and door side, stop list, LED ticker
  R.shinkansen = (i, prev) => {
    const en = page === 1, s = S[i], T = CFG.times, base = 6 * 60;
    const rows = STOPS.map((k) => {
      const st = S[k], gone = k < i;
      return `<li class="${gone ? "gone" : ""} ${k === i ? "nx" : ""}"><i></i><span class="fit">${esc(en ? st.en : st.ja)}</span><b>${hm(base + T[st.ja])}</b></li>`;
    }).join("");
    const left = STOPS.filter((k) => k > i).map((k) => S[k].ja).join("、");
    const tick = `ご乗車ありがとうございます。この電車は のぞみ号 ${dest.ja}ゆきです。次は ${s.ja} です。`
      + (left ? `${s.ja}を出ますと、${left}に停まります。` : "")
      + ` Welcome to the Shinkansen. This is the Nozomi bound for ${dest.en}. The next stop is ${s.en}.`;
    return `<div class="v-sk">
      <div class="hd"><span class="tn">${en ? "NOZOMI" : "のぞみ"} <b>1</b>${en ? "" : "号"}</span><span class="dst fit">${en ? `for ${esc(dest.en)}` : `${esc(dest.ja)} 行`}</span><span class="clk">${clock()}</span></div>
      <div class="nxt">
        <div class="lbl">${en ? "Next stop" : "次は"}</div>
        <div class="name fit">${esc(en ? s.en : s.ja)}</div>
        <div class="sub fit">${esc(en ? s.ja : s.en)}</div>
        <div class="info"><span>${en ? "Arrival" : "到着予定"} <b>${hm(base + T[s.ja])}</b></span>
<span class="door">${en ? `You are in <b>Car ${CFG.car}</b>` : `この車両は <b>${CFG.car}号車</b>`}</span></div>
      </div>
      <div class="stops"><div class="cap">${en ? "Stops" : "停車駅"}</div><ul>${rows}</ul></div>
      <div class="ticker"><div class="dots"></div><span style="animation-duration:${tick.length * 0.22}s">${esc(tick)}</span></div>
    </div>`;
  };

  // 5. Arrival page: which side the doors open, your car in the train, transfers
  R.doorside = (i, prev) => {
    const en = page === 1, s = S[i];
    const side = "l"; // sample: the site has no door-side data per station yet
    const cars = Array.from({ length: 10 }, (_, k) => `<div class="cv ${k + 1 === CFG.car ? "me" : ""}">${k + 1}</div>`).join("");
    const known = side === "l" || side === "r" || side === "b";
    const plat = (where) => `<div class="plat ${where}">${en ? "Platform" : "ホーム"}</div>`;
    const tr = trKeys(s);
    return `<div class="v-door">
      <div class="hd">
        <div class="ty"><b>${en ? CFG.type[1] : CFG.type[0]}</b><span class="fit">${en ? `for ${esc(dest.en)}` : `${esc(dest.ja)}行`}</span></div>
        <div class="nxt"><span class="lbl">${en ? "Arriving at" : "まもなく"}</span>${badge(s, "big")}<span class="name fit">${esc(en ? s.en : s.ja)}</span></div>
      </div>
      <div class="msg">${known
        ? (side === "b" ? (en ? "Doors on <b>both sides</b> will open" : "<b>両側</b>のドアが開きます")
          : `${side === "l" ? "▲ " : ""}${en ? `Doors on the <b>${side === "l" ? "left" : "right"}</b> will open` : `<b>${side === "l" ? "左側" : "右側"}</b>のドアが開きます`}${side === "r" ? " ▼" : ""}`)
        : ""}<span class="unk">${en ? "sample" : "表示例"}</span></div>
      <div class="train">
        ${side === "l" || side === "b" ? plat("top") : '<div class="plat none"></div>'}
        <div class="cars"><div class="dirn">${en ? "Direction of travel" : "進行方向"} ▶</div>${cars}</div>
        ${side === "r" || side === "b" ? plat("bot") : '<div class="plat none"></div>'}
        <div class="here">${en ? `You are in car <b>${CFG.car}</b>` : `この車両は <b>${CFG.car}</b> 号車`}</div>
      </div>
      <div class="xfer"><div class="cap">${en ? "Transfers" : "のりかえ"}</div>
        <div class="list">${tr.length ? tr.map((t) => `<div class="fit">${icon(t)}${esc(en ? lineMeta(t).en : lineMeta(t).kind === "sk" ? "新幹線" : lineMeta(t).ja)}</div>`).join("") : `<div class="none">${en ? "None" : "なし"}</div>`}</div>
      </div>
    </div>`;
  };

  // 6. Classic two-line LED scroller above the doors
  R.led = (i, prev) => {
    const s = S[i], n = num(s), tr = trNames(s);
    const msg = `次は ${s.ja} です。　The next station is ${s.en}. (${n[0]}${n[1]})　`
      + (tr.length ? `${tr.join("・")}はお乗り換えです。　Please change here for the ${(s.tr || []).map(lineMeta).filter(Boolean).map((l) => l.en).slice(0, 3).join(", ")}.` : "");
    return `<div class="v-led">
      <div class="board">
        <div class="row1"><span class="g">${CFG.type[0]}</span><span class="o fit">${esc(dest.ja)}</span><span class="o s">行</span></div>
        <div class="row2"><span style="animation-duration:${msg.length * 0.24}s">${esc(msg)}</span></div>
        <div class="dots"></div>
      </div>
      <div class="doors"><div class="door l"><i></i></div><div class="door r"><i></i></div></div>
    </div>`;
  };

  // 7. Printed route map with a lamp at each station
  R.lampmap = (i, prev) => {
    const s = S[i];
    const w = 370 / S.length;
    const st = S.map((x, k) => `<div class="st ${k % 2 ? "dn" : "up"}" style="left:${10 + w * (k + 0.5)}px">
        <i class="lamp ${k < i ? "off" : k === i ? "blink" : "on"}"></i>
        <span class="vn fitv ${x.tr && x.tr.length ? "xf" : ""}">${esc(x.ja)}</span></div>`).join("");
    return `<div class="v-lamp">
      <div class="mini"><span class="g">${CFG.type[0]}</span><span class="o">つぎは</span><span class="r fit">${esc(s.ja)}</span><div class="dots"></div></div>
      <div class="map">
        <div class="title">${esc(L.ja)}　<small>${esc(S[0].ja)} – ${esc(dest.ja)}</small></div>
        <div class="strip"><div class="ln"></div>${st}</div>
        <div class="key"><span><i class="lamp off"></i>通過済</span><span><i class="lamp blink"></i>つぎの駅</span><span><i class="lamp on"></i>これから停車</span><span><b class="xf">■</b> のりかえ駅</span></div>
      </div>
    </div>`;
  };

  // 8. Express stopping pattern: stops with minutes, passed stations as ticks
  R.pattern = (i, prev) => {
    const en = page === 1, s = S[i];
    const cols = []; let wsum = 0;
    for (let k = prev; k < S.length; k++) { const w = isStop(S[k]) ? 46 : 24; if (wsum + w > 382) break; wsum += w; cols.push(k); }
    const cells = cols.map((k) => {
      const st = S[k], stop = isStop(st), gone = k <= prev;
      return `<div style="width:${stop ? 46 : 24}px" class="col ${stop ? "stop" : "pass"} ${gone ? "gone" : ""} ${k === i ? "nx" : ""}">
        <div class="nmw"><div class="vn fitv">${esc(st.ja)}</div></div>
        <div class="cell">${stop ? `<b>${gone ? "" : mins(prev, k)}</b>` : "<i></i>"}</div>
        <div class="code">${num(st)[1]}</div>
      </div>`;
    }).join("");
    return `<div class="v-pat">
      <div class="hd">
        <div class="ty"><b>${en ? CFG.type[1] : CFG.type[0]}</b><span class="fit">${en ? `for ${esc(dest.en)}` : `${esc(dest.ja)} 行き`}</span></div>
        <div class="nxt"><span class="lbl">${en ? "Next" : "次は"}</span>${badge(s, "big")}<span class="name fit">${esc(en ? s.en : s.ja)}</span></div>
      </div>
      <div class="bd">${cells}</div>
      <div class="key"><span><b class="k1"></b>${en ? "Stops (minutes)" : "停車駅（分）"}</span><span><b class="k2"></b>${en ? "Passes" : "通過"}</span></div>
    </div>`;
  };

  // 9. Whole-line overview: every station in one strip, the train between two of them
  R.wholeline = (i, prev) => {
    const s = S[i], w = 370 / S.length;
    const st = S.map((x, k) => `<div class="st ${k < i ? "gone" : ""} ${k === i ? "nx" : ""}" style="left:${10 + w * k}px;width:${w}px">
        <span class="nmw"><span class="vn fitv">${esc(x.ja)}</span></span><i class="dot"></i><span class="nn">${+num(x)[1]}</span>
        <span class="xd">${[...new Set((x.tr || []).map(lineMeta).filter(Boolean).map((l) => l.color))].slice(0, 4).map((c) => `<u style="background:${c}"></u>`).join("")}</span></div>`).join("");
    return `<div class="v-whole">
      <div class="hd">
        <div class="for">${esc(dest.ja)} ゆき <small>for ${esc(dest.en)}</small></div>
        <div class="nxt"><span class="lbl">つぎは</span>${badge(s, "big ring")}<span class="name fit">${esc(s.ja)}</span></div>
      </div>
      <div class="bd">
        <div class="cap">${esc(L.ja)} 全線　<small>${S.length}駅</small></div>
        <div class="strip"><div class="ln gone" style="width:${w * (i - 0.5)}px"></div><div class="ln" style="left:${10 + w * (i - 0.5)}px"></div>
          <div class="train" style="left:${10 + w * (i - 0.1)}px">▶</div>${st}</div>
        <div class="key">色の点はのりかえ路線 · 数字は駅番号</div>
      </div>
    </div>`;
  };

  // 10. Branch map: main line and branch drawn, this train's route highlighted
  R.branch = (i, prev) => {
    const en = page === 1, s = S[i];
    return `<div class="v-branch">
      <div class="hd">
        <div class="ty"><b>${en ? CFG.type[1] : CFG.type[0]}</b><span class="fit">${en ? "for Haneda Airport" : "羽田空港 行"}</span></div>
        <div class="nxt"><span class="lbl">${en ? "Next" : "つぎは"}</span>${badge(s, "big")}<span class="name fit">${esc(en ? s.en : s.ja)}</span></div>
      </div>
      <svg viewBox="0 0 390 400" id="bmap"></svg>
      <div class="key"><span><b class="k1"></b>停車</span><span><b class="k2"></b>通過</span><span><b class="k3"></b>この電車は通りません</span></div>
    </div>`;
  };
  R.branch.after = (i, prev) => {
    const svg = $("bmap"), Y = 150;
    const kamata = S.findIndex((s) => s.ja === "京急蒲田"), nb = S.length - 1 - kamata;
    const pts = S.map((st, k) => k <= kamata
      ? { x: 22 + (k * 200) / kamata, y: Y }
      : { x: 222 + ((k - kamata) * 120) / nb, y: Y + ((k - kamata) * 200) / nb });
    let h = `<path d="M ${pts[kamata].x} ${Y} L 386 ${Y}" stroke="#c9c9c9" stroke-width="10"/>
      <text x="384" y="${Y + 30}" font-size="11" text-anchor="end" fill="#999">横浜・三崎口方面 ▶</text>
      <text x="8" y="${Y + 30}" font-size="11" fill="#777">◀ 都営浅草線直通</text>`;
    for (let k = 0; k < S.length - 1; k++) {
      const a = pts[k], b = pts[k + 1], gone = k + 1 <= prev;
      h += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${gone ? "#9a9a9a" : C}" stroke-width="10" stroke-linecap="round"/>`;
    }
    S.forEach((st, k) => {
      const q = pts[k], stop = isStop(st), gone = k < i, nx = k === i, br = k > kamata;
      if (stop) h += `<circle cx="${q.x}" cy="${q.y}" r="${nx ? 11 : 8}" fill="${nx ? "#f2c230" : "#fff"}" stroke="${gone ? "#9a9a9a" : "#333"}" stroke-width="2.5"/>`;
      else h += `<rect x="${q.x - 1.5}" y="${q.y - 8}" width="3" height="16" fill="#fff"/>`;
      const fs = stop ? (br ? 17 : 14) : 11, col = gone ? "#9a9a9a" : stop ? "#111" : "#888", w = stop ? 700 : 400;
      if (!br) h += `<text transform="translate(${q.x + 3} ${q.y - 16}) rotate(-60)" font-size="${fs}" font-weight="${w}" fill="${col}" data-max="118">${esc(st.ja)}</text>`;
      else h += `<text x="${q.x - 16}" y="${q.y + 5}" text-anchor="end" font-size="${fs}" font-weight="${w}" fill="${col}" data-max="${q.x - 24}">${esc(st.ja)}</text>`;
      if (nx) h += `<text x="${q.x + (br ? 16 : 0)}" y="${q.y + (br ? 5 : 30)}" text-anchor="${br ? "start" : "middle"}" font-size="12" font-weight="700" fill="${C}">つぎ</text>`;
    });
    svg.innerHTML = h;
  };

  // ---- draw / controls ----------------------------------------------------------------------------------------
  function draw() {
    const i = STOPS[at], prev = STOPS[at - 1];
    scr.className = "v-" + V.id;
    scr.innerHTML = R[V.id](i, prev);
    if (R[V.id].after) R[V.id].after(i, prev);
    fitAll();
    $("pos").textContent = `${at} / ${STOPS.length - 1}`;
    $("prev").disabled = at <= 1;
    $("next").disabled = at >= STOPS.length - 1;
  }
  $("prev").onclick = () => { if (at > 1) { at--; draw(); } };
  $("next").onclick = () => { if (at < STOPS.length - 1) { at++; draw(); } };
  scr.addEventListener("click", () => { page ^= 1; draw(); setPageTimer(); });

  function scale() {
    const k = Math.min(innerWidth / 390, (innerHeight - 64) / 620);
    $("stage").style.setProperty("--k", Math.max(0.3, k).toFixed(4));
  }
  addEventListener("resize", scale);
  scale();
  draw();
  if (!["lampmap", "wholeline", "led", "jrwcurve"].includes(V.id)) setPageTimer();
  if (document.fonts) document.fonts.ready.then(draw);
  setInterval(() => { if (V.id === "jre" || V.id === "shinkansen") { const c = scr.querySelector(".meta b, .clk"); if (c) c.textContent = clock(); } }, 15000);
})();
