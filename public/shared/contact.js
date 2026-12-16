// Contact panel (お問い合わせ): report an issue, ask for a new line, or anything else. Opened by the ✉ 連絡 button in a
// line page's title bar (app.js) and by the home page's footer button; loaded the first time one is pressed.
// Messages go to William by email through Web3Forms (https://web3forms.com, free): the site is static on Cloudflare
// Pages, so the browser posts the form to their API and they email it on. The access key below says which inbox; it
// is made to be public. Leave it empty and the panel still opens, but says sending isn't set up yet.
(function () {
  "use strict";
  const ACCESS_KEY = ""; // TODO(William): your Web3Forms access key (web3forms.com → enter your email → it's emailed to you)
  const ENDPOINT = "https://api.web3forms.com/submit";

  const KINDS = {
    issue: { ja: "不具合の報告", en: "Report an issue", subject: "不具合 Issue" },
    line: { ja: "路線リクエスト", en: "Request a line", subject: "路線リクエスト Line request" },
    other: { ja: "その他", en: "Other", subject: "お問い合わせ Message" }
  };
  const ISSUES = [
    ["", "選んでください · Choose one"],
    ["wrong-melody", "メロディが違う · Wrong melody"],
    ["wrong-ann", "車内放送が違う · Wrong announcement"],
    ["no-sound", "音が出ない · No sound"],
    ["station", "駅名・番号・乗換が違う · Wrong station, number or transfer"],
    ["map", "地図・表示がおかしい · Map or display problem"],
    ["other", "その他 · Something else"]
  ];

  const CSS = `
  .ct-dlg { width: min(520px, calc(100vw - 24px)); max-height: calc(100dvh - 24px); margin: auto; padding: 0; border: 1.5px solid var(--g, #9be04a);
    border-radius: 16px; background: #0b110a; color: #f3f7ee; font-family: var(--font, "Noto Sans JP", system-ui, sans-serif);
    box-shadow: 0 20px 60px rgba(0,0,0,.6), inset 0 0 24px rgba(var(--g-rgb, 155,224,74), .08); overflow: hidden; }
  .ct-dlg::backdrop { background: rgba(0,0,0,.62); -webkit-backdrop-filter: blur(3px); backdrop-filter: blur(3px); }
  .ct-dlg[open] { display: flex; flex-direction: column; animation: ct-in .18s ease-out; }
  @keyframes ct-in { from { opacity: 0; transform: translateY(10px) scale(.98); } }
  .ct-head { display: flex; align-items: center; gap: 10px; padding: 16px 18px 12px; border-bottom: 1px solid #1a2a13; }
  .ct-head h2 { margin: 0; font-size: 19px; font-weight: 900; letter-spacing: .06em; flex: 1; }
  .ct-head h2 small { display: block; font-size: 11px; font-weight: 700; letter-spacing: .12em; color: var(--g, #9be04a); margin-top: 2px; }
  .ct-x { flex: none; width: 36px; height: 36px; border-radius: 10px; border: 1px solid #2a3a24; background: none; color: #aab8a2; font-size: 20px; line-height: 1; cursor: pointer; }
  .ct-x:hover, .ct-x:focus-visible { color: #fff; border-color: var(--g, #9be04a); }
  .ct-body { padding: 14px 18px 18px; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 14px; }
  .ct-kinds { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; border: 0; margin: 0; padding: 0; }
  .ct-kinds label { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; min-height: 54px;
    padding: 6px 4px; border-radius: 10px; border: 1.5px solid #2a3a24; color: #aab8a2; cursor: pointer; font-size: 13px; font-weight: 700; line-height: 1.25; white-space: nowrap; letter-spacing: -.01em; }
  @media (max-width: 420px) { .ct-kinds label { font-size: 12px; } .ct-kinds label small { font-size: 9.5px; } }
  .ct-kinds label small { font-size: 10px; font-weight: 700; letter-spacing: .04em; opacity: .8; margin-top: 2px; }
  .ct-kinds input { position: absolute; opacity: 0; pointer-events: none; }
  .ct-kinds label:has(input:checked) { border-color: var(--g, #9be04a); color: var(--g, #9be04a); background: rgba(var(--g-rgb, 155,224,74), .08); }
  .ct-kinds label:has(input:focus-visible) { outline: 2px solid var(--g, #9be04a); outline-offset: 2px; }
  .ct-f { display: flex; flex-direction: column; gap: 6px; font-size: 13px; font-weight: 700; }
  .ct-f > span small { font-weight: 400; color: #84947d; margin-left: 6px; }
  .ct-f input[type=text], .ct-f input[type=email], .ct-f select, .ct-f textarea {
    width: 100%; box-sizing: border-box; border-radius: 10px; border: 1.5px solid #2a3a24; background: #060a05; color: #f3f7ee;
    font: 400 16px/1.45 var(--font, system-ui, sans-serif); padding: 10px 12px; }
  .ct-f textarea { min-height: 110px; resize: vertical; }
  .ct-f select { appearance: none; -webkit-appearance: none; padding-right: 34px;
    background: #060a05 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%2384947d' stroke-width='2'/%3E%3C/svg%3E") no-repeat right 12px center; }
  .ct-f :is(input, select, textarea):focus { outline: none; border-color: var(--g, #9be04a); }
  .ct-where { display: flex; align-items: center; gap: 8px; font-size: 13px; color: #aab8a2; font-weight: 400; cursor: pointer; }
  .ct-where input { width: 18px; height: 18px; accent-color: var(--g, #9be04a); margin: 0; flex: none; }
  .ct-where b { color: #f3f7ee; }
  .ct-hp { position: absolute; left: -9999px; width: 1px; height: 1px; overflow: hidden; }
  .ct-send { min-height: 48px; border-radius: 12px; border: 0; background: var(--g, #9be04a); color: #0a1007; font: 900 16px/1 var(--font, system-ui, sans-serif);
    letter-spacing: .08em; cursor: pointer; }
  .ct-send small { display: block; font-size: 10px; letter-spacing: .14em; margin-top: 4px; opacity: .75; }
  .ct-send:disabled { opacity: .55; cursor: wait; }
  .ct-msg { margin: 0; font-size: 13px; line-height: 1.5; color: #aab8a2; min-height: 1.5em; }
  .ct-msg.err { color: #ff8a7a; }
  .ct-done { text-align: center; padding: 26px 8px 10px; }
  .ct-done b { display: block; font-size: 40px; color: var(--g, #9be04a); line-height: 1; }
  .ct-done p { margin: 12px 0 18px; font-size: 15px; line-height: 1.6; }
  .ct-done p small { display: block; color: #84947d; font-size: 12px; }
  .ct-dlg [hidden] { display: none !important; }
  `;

  let dlg = null, ctx = {};
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function build() {
    const st = document.createElement("style");
    st.textContent = CSS; document.head.appendChild(st);
    dlg = document.createElement("dialog");
    dlg.className = "ct-dlg";
    dlg.setAttribute("aria-labelledby", "ct-h");
    dlg.innerHTML = `
      <div class="ct-head">
        <h2 id="ct-h">お問い合わせ<small>CONTACT</small></h2>
        <button class="ct-x" type="button" aria-label="閉じる Close">×</button>
      </div>
      <form class="ct-body" novalidate>
        <fieldset class="ct-kinds"><legend class="ct-hp">種類 Kind</legend>
          ${Object.entries(KINDS).map(([k, v], i) => `<label><input type="radio" name="kind" value="${k}"${i ? "" : " checked"}>${v.ja}<small>${v.en}</small></label>`).join("")}
        </fieldset>
        <label class="ct-where" data-for="issue"><input type="checkbox" name="here" checked><span>この駅について · About <b class="ct-here"></b></span></label>
        <label class="ct-f" data-for="issue"><span>どんな問題？ <small>What's wrong</small></span>
          <select name="issue">${ISSUES.map(([v, t]) => `<option value="${v}">${t}</option>`).join("")}</select></label>
        <label class="ct-f" data-for="line"><span>路線名 <small>Which line</small></span>
          <input type="text" name="lineName" maxlength="120" placeholder="例: 東急目黒線 · Tokyu Meguro Line" autocomplete="off"></label>
        <label class="ct-f"><span class="ct-ml">詳しく <small>Details</small></span>
          <textarea name="message" maxlength="4000"></textarea></label>
        <label class="ct-f"><span>メール <small>任意 · Optional, for a reply</small></span>
          <input type="email" name="email" maxlength="200" placeholder="you@example.com" autocomplete="email"></label>
        <input class="ct-hp" type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true">
        <p class="ct-msg" role="status" aria-live="polite"></p>
        <button class="ct-send" type="submit">送信する<small>SEND</small></button>
      </form>
      <div class="ct-body ct-done" hidden>
        <b>✓</b>
        <p>ありがとうございます！届きました。<small>Thank you! Your message was sent.</small></p>
        <button class="ct-send ct-close" type="button">閉じる<small>CLOSE</small></button>
      </div>`;
    document.body.appendChild(dlg);
    const form = dlg.querySelector("form"), done = dlg.querySelector(".ct-done"), msg = dlg.querySelector(".ct-msg");
    const send = form.querySelector(".ct-send");
    const close = () => dlg.close();
    dlg.querySelector(".ct-x").addEventListener("click", close);
    dlg.querySelector(".ct-close").addEventListener("click", close);
    // a tap on the dimmed page around the panel closes it (the dialog box itself fills its own rectangle)
    dlg.addEventListener("click", (e) => {
      if (e.target !== dlg) return;
      const r = dlg.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close();
    });
    // keys typed in the form are the form's: the line page's ← → and space don't see them
    dlg.addEventListener("keydown", (e) => { if (e.key !== "Escape") e.stopPropagation(); });
    form.addEventListener("change", (e) => { if (e.target.name === "kind") show(); });
    form.addEventListener("input", () => { msg.textContent = ""; msg.classList.remove("err"); });
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const f = form.elements, kind = f.kind.value, say = (t, err) => { msg.textContent = t; msg.classList.toggle("err", !!err); };
      const text = f.message.value.trim(), lineName = f.lineName.value.trim(), email = f.email.value.trim();
      if (kind === "line" && !lineName) { say("路線名を入れてください · Please name the line.", true); f.lineName.focus(); return; }
      if (kind === "issue" && !f.issue.value && !text) { say("問題を選ぶか、詳しく書いてください · Choose a problem or describe it.", true); f.issue.focus(); return; }
      if (kind === "other" && !text) { say("メッセージを書いてください · Please write a message.", true); f.message.focus(); return; }
      if (email && !f.email.checkValidity()) { say("メールアドレスを確かめてください · Please check the email address.", true); f.email.focus(); return; }
      if (f.botcheck.checked) return;
      if (!ACCESS_KEY) { say("送信はまだ準備中です · Sending isn't set up yet. Please try again soon.", true); return; }
      const here = kind === "issue" && f.here.checked && ctx.station;
      const where = here ? `${ctx.line} · ${ctx.station}` : (ctx.line || "ホーム Home");
      const issue = kind === "issue" ? (ISSUES.find((x) => x[0] === f.issue.value) || ["", ""])[1] : "";
      const body = {
        access_key: ACCESS_KEY,
        subject: `[Train Explorer] ${KINDS[kind].subject}${kind === "line" ? `: ${lineName}` : here ? `: ${where}` : ""}`,
        from_name: "Train Explorer",
        種類_Kind: `${KINDS[kind].ja} · ${KINDS[kind].en}`,
        ...(kind === "issue" ? { 問題_Problem: issue || "-", 場所_Where: where } : {}),
        ...(kind === "line" ? { 路線_Line: lineName } : {}),
        message: text || "-",
        ...(email ? { email } : {}),
        ページ_Page: ctx.url || location.href,
        端末_Device: navigator.userAgent
      };
      send.disabled = true; say("送信中… · Sending…");
      try {
        const r = await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body) });
        const j = await r.json().catch(() => ({}));
        if (!r.ok || j.success === false) throw new Error(j.message || r.status);
        form.reset(); show(); say("");
        form.hidden = true; done.hidden = false; dlg.querySelector(".ct-close").focus();
      } catch (err) {
        say("送れませんでした。もう一度お試しください · Couldn't send. Please try again.", true);
      } finally { send.disabled = false; }
    });
  }

  function show() {
    const kind = dlg.querySelector("input[name=kind]:checked").value;
    for (const el of dlg.querySelectorAll("[data-for]")) el.hidden = el.dataset.for !== kind || (el.classList.contains("ct-where") && !ctx.station);
    const ml = dlg.querySelector(".ct-ml");
    ml.innerHTML = kind === "line" ? "メモ <small>任意 · Optional: why, which stations</small>" : kind === "issue" ? "詳しく <small>Details</small>" : "メッセージ <small>Message</small>";
    dlg.querySelector("textarea").placeholder = kind === "line" ? "例: よく乗る路線です · e.g. I ride it every day"
      : kind === "issue" ? "例: 3番線のメロディが違います · e.g. the melody here is the old one" : "";
  }

  // open({ line, station, url, kind }): line and station are the page's names, shown and sent with an issue.
  function open(o) {
    ctx = o || {};
    if (!dlg) build();
    const form = dlg.querySelector("form");
    form.hidden = false; dlg.querySelector(".ct-done").hidden = true;
    dlg.querySelector(".ct-here").innerHTML = esc(ctx.station || "");
    if (ctx.kind) form.elements.kind.value = ctx.kind;
    show();
    dlg.querySelector(".ct-msg").textContent = "";
    if (!dlg.open) dlg.showModal();
  }
  window.TrainContact = { open };
})();
