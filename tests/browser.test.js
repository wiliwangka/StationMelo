"use strict";
// The pages in Chromium, desktop and phone: every page and station works without a script error, links between
// pages open the right station, the keyboard does what it says, and auto mode rides the way core.js says it does.
const { describe, test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const site = require("./lib/site");
const Core = require("../public/shared/core.js");
const { SKIP, serve, launch, DESK, PHONE, openPage, state, soundOff } = require("./lib/browser");

const dirs = site.lineDirs();

describe("pages in a browser", { skip: SKIP }, () => {
  let server, browser;
  before(async () => { server = await serve(); browser = await launch(); });
  after(async () => { await browser?.close(); await server?.close(); });
  const url = (path) => server.base + path;
  // Leaves page `dir` at its last station (pages reopen where they were left), then a blank page.
  async function leaveAtLast(page, dir) {
    await page.goto(url(`${dir}/`), { waitUntil: "load" });
    await soundOff(page);
    await page.locator(".list .st").last().click();
    await page.goto("about:blank");
  }

  for (const [label, opts] of [["desktop", DESK], ["phone", PHONE]]) {
    test(`every page and every station, ${label}`, async () => {
      const ctx = await browser.newContext(opts);
      const page = await openPage(ctx);
      const problems = [];
      for (const dir of dirs) {
        page.errors.length = 0;
        await page.goto(url(`${dir}/`), { waitUntil: "load" });
        await soundOff(page);
        const r = await page.evaluate(async () => {
          const map = document.getElementById("map"), mk = document.querySelector(".mk");
          const out = {
            N: window.STATIONS.length,
            rows: document.querySelectorAll(".list .st").length,
            drawn: map.childElementCount,
            // perf guards: the pulsing marker is HTML over the map, not in it; the km grid is at most two elements
            marker: !!(mk && mk.querySelector(".marker")) && !map.contains(mk) && !map.querySelector(".marker"),
            grid: Math.max(0, ...[...map.querySelectorAll(".grid")].map((g) => g.childElementCount))
          };
          for (const b of document.querySelectorAll(".list .st")) { b.click(); await null; }
          await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 50)));
          return out;
        });
        for (const k of ["ArrowLeft", "ArrowLeft", "ArrowRight", "ArrowRight", "ArrowRight", "Escape"]) await page.keyboard.press(k);
        const s = await state(page);
        const bad = [];
        if (r.rows !== r.N) bad.push(`${r.rows} rows in the list for ${r.N} stations`);
        if (r.drawn < 5) bad.push("the map is empty");
        if (!r.marker) bad.push("the marker is not an HTML layer over the map");
        if (r.grid > 2) bad.push(`the km grid is ${r.grid} elements (one path per direction at most)`);
        if (s.visited !== r.N || +s.count !== r.N) bad.push(`after a tap on every station: ${s.visited} visited, the counter says ${s.count}`);
        if (s.cur < 0) bad.push("no current station in the list");
        if (page.errors.length) bad.push(...page.errors.slice(0, 3));
        if (bad.length) problems.push(`${dir}: ${bad.join("; ")}`);
      }
      await ctx.close();
      assert.deepEqual(problems, []);
    });
  }

  test("text is drawn in the site's own font, and station names stay on one line in it", async () => {
    const ctx = await browser.newContext(PHONE);
    const page = await openPage(ctx);
    const away = [], problems = [];
    page.on("request", (r) => { if (/^http/.test(r.url()) && !r.url().startsWith(server.base)) away.push(r.url()); });
    for (const path of ["", ...["yamanote-line", "kyoto-tozai-line", "tsukuba-express", "yui-rail"].map((d) => `${d}/`)]) {
      await page.goto(url(path), { waitUntil: "load" });
      const bad = await page.evaluate(async () => {
        await document.fonts.ready;
        const names = (window.STATIONS || [{ ja: "山手線" }]).map((s) => s.ja).join("");
        const out = [400, 700, 900].filter((w) => !document.fonts.check(`${w} 20px "Noto Sans JP"`, names)).map((w) => `weight ${w} not loaded`);
        if (![...document.fonts].some((f) => /Noto Sans JP/.test(f.family) && f.status === "loaded")) out.push("no font file loaded");
        for (const row of document.querySelectorAll(".list .st")) {
          row.click(); await new Promise((r) => requestAnimationFrame(r));
          for (const id of ["ja", "en"]) { const e = document.getElementById(id); if (e.scrollWidth > e.clientWidth + 1) out.push(`${e.textContent} is wider than its box`); }
        }
        return out;
      });
      if (bad.length) problems.push(`${path || "home"}: ${bad.join("; ")}`);
    }
    await ctx.close();
    assert.deepEqual(problems, []);
    assert.deepEqual(away, [], "asked another site for something");
  });

  test("wide screens that are not tall (iPad landscape): the visited counter is never squeezed under ◀ / ▶", async () => {
    const problems = [];
    for (const viewport of [{ width: 1180, height: 540 }, { width: 1180, height: 640 }, { width: 960, height: 540 }]) {
      const ctx = await browser.newContext({ viewport });
      const page = await openPage(ctx);
      for (const dir of dirs) {
        await page.goto(url(`${dir}/`), { waitUntil: "load" });
        const r = await page.evaluate(() => {
          const g = (s) => document.querySelector(s).getBoundingClientRect();
          const head = g(".stat-head"), count = g(".count"), pct = g("#pct"), ctl = g(".controls"), segs = g(".segs");
          return { head: head.bottom - count.top, ctl: Math.max(count.bottom, pct.bottom) - ctl.top, fit: segs.bottom - innerHeight };
        });
        const at = `${dir} at ${viewport.width}×${viewport.height}`;
        if (r.head > 1) problems.push(`${at}: the counter overlaps 訪問 VISITED by ${Math.round(r.head)}px`);
        if (r.ctl > 1) problems.push(`${at}: ◀ / ▶ cover the counter by ${Math.round(r.ctl)}px`);
        if (r.fit > 1) problems.push(`${at}: the page runs ${Math.round(r.fit)}px off the screen`);
      }
      await ctx.close();
    }
    assert.deepEqual(problems.slice(0, 10), []);
  });

  test("a transfer chip opens the other line at the same station (by name, and joined under another name)", async () => {
    const ctx = await browser.newContext({ ...DESK, reducedMotion: "reduce" }); // no walk animation: the link opens at once
    const page = await openPage(ctx);
    for (const [from, at, key, to, want] of [
      ["chuo-line", "東京", "JY", "yamanote-line", "東京"],
      ["yamanote-line", "有楽町", "H", "hibiya-line", "日比谷"],
      ["tokyo-monorail", "天空橋", "KKA", "keikyu-line", "天空橋"]
    ]) {
      await leaveAtLast(page, to); // so opening at the right station can't be a coincidence
      await page.goto(url(`${from}/#${Core.hereHash(site.loadLine(from).STATIONS.find((s) => s.ja === at))}`), { waitUntil: "load" });
      assert.equal(new URL(page.url()).hash, "", `${from}: the #at= is taken off the address`);
      await page.locator(`#lines a.line.link[data-k="${key}"]`).click();
      await page.waitForURL(new RegExp(`/${to}/`));
      await page.waitForLoadState("load");
      const S = site.loadLine(to).STATIONS;
      assert.equal((await state(page)).cur, S.findIndex((s) => s.ja === want), `${from} ${at} → ${key}: opens ${to} at ${want}`);
    }
    assert.deepEqual(page.errors, []);
    await ctx.close();
  });

  test("the transfer walk plays, then the next page opens at the station", async () => {
    const ctx = await browser.newContext(DESK);
    const page = await openPage(ctx);
    await page.goto(url("yamanote-line/#at=%E7%A5%9E%E7%94%B0"), { waitUntil: "load" }); // 神田
    await page.locator('#lines a.line.link[data-k="G"]').click();
    assert.ok(await page.locator(".xfer").count(), "the walk is showing");
    await page.waitForURL(/\/ginza-line\//, { timeout: 8000 });
    await page.waitForLoadState("load");
    const S = site.loadLine("ginza-line").STATIONS;
    assert.equal((await state(page)).cur, S.findIndex((s) => s.ja === "神田"));
    assert.deepEqual(page.errors, []);
    await ctx.close();
  });

  test("a through-running line past the end opens that line's page at its nearest end", async () => {
    const ctx = await browser.newContext({ ...DESK, reducedMotion: "reduce" });
    const page = await openPage(ctx);
    await leaveAtLast(page, "joban-line");
    await page.goto(url("tokaido-line/"), { waitUntil: "load" });
    await page.locator('#map a.thru-t.link[data-k="JJ"]').click();
    await page.waitForURL(/\/joban-line\//);
    await page.waitForLoadState("load");
    assert.equal((await state(page)).cur, site.loadLine("joban-line").STATIONS.findIndex((s) => s.ja === "上野"));
    assert.deepEqual(page.errors, []);
    await ctx.close();
  });

  test("a #at= link to the page already open moves to that station", async () => {
    const ctx = await browser.newContext(DESK);
    const page = await openPage(ctx);
    await page.goto(url("yamanote-line/"), { waitUntil: "load" });
    await page.evaluate(() => { location.hash = "at=" + encodeURIComponent("新宿"); });
    await page.waitForFunction(() => location.hash === "");
    assert.equal((await state(page)).cur, site.loadLine("yamanote-line").STATIONS.findIndex((s) => s.ja === "新宿"));
    assert.deepEqual(page.errors, []);
    await ctx.close();
  });

  test("the melody and announcement buttons ask for files that are in audio/", async () => {
    const ctx = await browser.newContext(DESK);
    const page = await openPage(ctx);
    const asked = [];
    page.on("request", (r) => {
      const u = new URL(r.url());
      if (u.pathname.endsWith(".mp3")) asked.push(decodeURIComponent(u.pathname).replace(/^\//, ""));
    });
    await page.addInitScript(() => { try { sessionStorage.setItem("sndMode", '"both"'); } catch { /* about:blank */ } }); // shows the 車内放送 button
    const idle = () => page.waitForFunction(() => !document.querySelector("#pMel.playing, #pAnn.playing"));
    // numbered by station (中央線), track 31 (山手線 東京), counted from the far end (浅草線 日本橋), by list order on a
    // line with a branch (丸ノ内線 茗荷谷), and stations without an announcement (浅草線 押上, 湘南新宿ライン): only the melody
    for (const [dir, at] of [["chuo-line", "東京"], ["yamanote-line", "東京"], ["asakusa-line", "日本橋"],
      ["marunouchi-line", "茗荷谷"], ["asakusa-line", "押上"], ["shonan-shinjuku-line", "西大井"]]) {
      const { LINE, STATIONS } = site.loadLine(dir);
      const s = STATIONS.find((x) => x.ja === at);
      assert.ok(s, `${dir} has ${at}`);
      await page.goto("about:blank");
      await page.goto(url(`${dir}/#at=${encodeURIComponent(at)}`), { waitUntil: "load" });
      await idle();
      asked.length = 0;
      await page.click("#pMel"); await idle();
      await page.click("#pAnn"); await idle();
      const where = `${dir} ${at}`;
      for (const f of asked) assert.ok(site.exists(f), `${where}: the page asked for ${f}, which is not in public/`);
      const mels = asked.filter((f) => f.startsWith("audio/melodies/")).map((f) => f.replace(/^audio\/melodies\/|\.mp3$/g, ""));
      const M = Core.melodies(STATIONS, LINE, site.shared.OPERATORS || {});
      const own = [M.curOf(s, 1), M.oldOf(s, 1), M.curOf(s, -1)].filter(Boolean);
      assert.ok(own.length ? mels.length && mels.every((m) => own.includes(m)) : !mels.length, `${where}: melodies asked for: ${mels}`);
      const ann = Core.annFile(s, LINE, site.pageOf(dir));
      const anns = asked.filter((f) => f.startsWith("audio/announcements/"));
      assert.deepEqual([...new Set(anns)], ann ? [ann.replace(/^\.\.\//, "")] : [], `${where}: announcements asked for`);
    }
    assert.deepEqual(page.errors, []);
    await ctx.close();
  });

  // William, 2026-12-14: the fill on 発車メロディ / 車内放送 stopped showing how far the clip had played. The bars' drawn
  // width is read, not just a style value. The clip is a stand-in that "plays" 10 s by the clock without making a
  // sound, so the test doesn't depend on an audio device or on how fast the machine decodes mp3s.
  for (const [label, opts] of [["desktop", DESK], ["phone", PHONE]]) {
    test(`the audio buttons fill as their clip plays, and empty when it stops, ${label}`, async () => {
      const ctx = await browser.newContext(opts);
      const page = await openPage(ctx);
      await page.addInitScript(() => {
        const P = HTMLMediaElement.prototype, t0 = new WeakMap();
        P.play = function () { t0.set(this, performance.now()); return Promise.resolve(); };
        P.pause = function () { t0.delete(this); };
        Object.defineProperty(P, "duration", { get() { return 10; } });
        Object.defineProperty(P, "currentTime", { get() { return t0.has(this) ? (performance.now() - t0.get(this)) / 1000 : 0; }, set() {} });
        Object.defineProperty(P, "src", { get() { return ""; }, set() {} }); // nothing loads, so no load error ends it
      });
      await page.addInitScript(() => { try { sessionStorage.setItem("sndMode", '"both"'); } catch { /* about:blank */ } }); // shows the 車内放送 button
      await page.goto(url("yokohama-blue-line/"), { waitUntil: "load" });
      const drawn = (id) => page.evaluate((id) => {
        const b = document.getElementById(id), w = b.getBoundingClientRect().width;
        return { h: b.getBoundingClientRect().height, playing: b.classList.contains("playing"),
          fill: b.querySelector(".pfill").getBoundingClientRect().width / w, bar: b.querySelector(".pbar").getBoundingClientRect().width / w };
      }, id);
      const before = await drawn("pAnn");
      assert.equal(before.fill, 0);
      assert.equal(before.bar, 0);
      await page.click("#pAnn");
      await page.waitForFunction(() => document.querySelector("#pAnn .pfill").getBoundingClientRect().width > 0);
      const a = await drawn("pAnn");
      await page.waitForTimeout(1500);
      const b = await drawn("pAnn");
      assert.ok(a.playing && b.playing, "車内放送 shows as playing");
      assert.ok(b.fill > a.fill && b.fill < 1, `the fill grows while the clip plays: ${a.fill} → ${b.fill}`);
      assert.ok(Math.abs(b.bar - b.fill) < 0.02, `the bottom bar keeps up with the fill: ${b.bar} vs ${b.fill}`);
      assert.equal(b.h, before.h, "the button keeps its size");
      await page.click("#pAnn"); // a second tap stops it
      const c = await drawn("pAnn");
      assert.ok(!c.playing && c.fill === 0 && c.bar === 0, "stopping empties the button");
      assert.deepEqual(page.errors, []);
      await ctx.close();
    });
  }

  // William, 2026-12-20: the site starts at メロ+放送 with both buttons. The buttons follow the sound mode: melody
  // only and announcement only each show that one button across the whole row, and 音 OFF hides the row so the
  // transfer panel moves up into its space. 音 OFF replaced the separate 音 ON/OFF button.
  for (const [label, opts] of [["desktop", DESK], ["phone", PHONE]]) {
    test(`the sound buttons follow the sound mode, both by default, ${label}`, async () => {
      const ctx = await browser.newContext(opts);
      const page = await openPage(ctx);
      await page.goto(url("yamanote-line/"), { waitUntil: "load" });
      const look = () => page.evaluate(() => {
        const sec = document.querySelector(".audio"), r = sec.getBoundingClientRect(), w = (id) => {
          const e = document.getElementById(id);
          return e.checkVisibility({ visibilityProperty: true }) ? e.getBoundingClientRect().width / r.width : 0;
        };
        return { row: sec.checkVisibility({ visibilityProperty: true }), mel: w("pMel"), ann: w("pAnn"),
          xfer: document.querySelector(".transfer").getBoundingClientRect().top,
          mode: document.getElementById("sndMode").textContent };
      });
      const both = await look();
      assert.match(both.mode, /メロ\+放送/);
      assert.ok(both.mel > 0.4 && both.mel < 0.55 && both.ann > 0.4 && both.ann < 0.55, `both buttons share the row: ${both.mel} ${both.ann}`);
      await page.click("#sndMode"); // William, 2026-12-21: メロ+放送 → メロのみ → 放送のみ → 音 OFF
      const mel = await look();
      assert.match(mel.mode, /メロのみ/);
      assert.ok(mel.ann === 0 && mel.mel > 0.99, `メロのみ: 発車メロディ fills the row: ${mel.mel} ${mel.ann}`);
      await page.click("#sndMode");
      const ann = await look();
      assert.match(ann.mode, /放送のみ/);
      assert.ok(ann.mel === 0 && ann.ann > 0.99, `放送のみ: 車内放送 fills the row: ${ann.mel} ${ann.ann}`);
      await page.click("#pAnn"); // playing, then 音 OFF: it stops with its button
      await page.click("#sndMode");
      const off = await look();
      assert.ok(!off.row, "音 OFF hides both buttons");
      assert.ok(off.xfer < both.xfer - 20, `the transfer panel moves up: ${both.xfer} → ${off.xfer}`);
      assert.match(off.mode, /音 OFF/);
      assert.equal(await page.evaluate(() => !!document.querySelector(".playing")), false, "the announcement stopped");
      assert.equal(await page.locator("#sound").count(), 0, "no separate 音 ON/OFF button");
      await page.click("#sndMode");
      assert.match((await look()).mode, /メロ\+放送/, "and round to both");
      assert.deepEqual(page.errors, []);
      await ctx.close();
    });
  }

  // William, 2026-12-21: ⇄ is lit while it shows 現行メロ and grey once it shows 旧メロ.
  test("the ⇄ 現行メロ button is lit, 旧メロ is grey", async () => {
    const ctx = await browser.newContext(DESK);
    const page = await openPage(ctx);
    await page.goto(url(`yamanote-line/#at=${encodeURIComponent("秋葉原")}`), { waitUntil: "load" });
    const look = () => page.evaluate(() => {
      const e = document.getElementById("era"), snd = document.getElementById("sndMode");
      return { text: e.textContent, color: getComputedStyle(e).color, lit: getComputedStyle(snd).color };
    });
    const now = await look();
    assert.match(now.text, /現行メロ/);
    assert.equal(now.color, now.lit, "現行メロ has the lit colour of the sound pill");
    await page.click("#era");
    const old = await look();
    assert.match(old.text, /旧メロ/);
    assert.notEqual(old.color, old.lit, "旧メロ is grey");
    assert.deepEqual(page.errors, []);
    await ctx.close();
  });

  // William, 2026-12-15: the transfer gate's ピッ plays even at 音 OFF.
  test("the transfer walk beeps at the gate even with the sound off", async () => {
    const ctx = await browser.newContext(DESK);
    const page = await openPage(ctx);
    await page.addInitScript(() => {
      window.__beeps = 0;
      const AC = window.AudioContext || window.webkitAudioContext, mk = AC.prototype.createOscillator;
      AC.prototype.createOscillator = function () { window.__beeps++; return mk.call(this); };
    });
    await page.goto(url("yamanote-line/#at=" + encodeURIComponent("新宿")), { waitUntil: "load" });
    await soundOff(page);
    assert.equal(await page.getAttribute("#sndMode", "data-mode"), "off");
    await page.click("a.line.link");
    await page.waitForFunction(() => window.__beeps > 0, null, { timeout: 1300 });
    await ctx.close();
  });

  test("no chip or dotted line links a page to itself", async () => {
    const ctx = await browser.newContext(DESK);
    const page = await openPage(ctx);
    for (const [dir, at] of [["joban-line", "北千住"], ["toyoko-line", "横浜"]]) {
      await page.goto(url(`${dir}/#at=${encodeURIComponent(at)}`), { waitUntil: "load" });
      const self = await page.evaluate((me) => [...document.querySelectorAll("a.line.link, a.thru-t.link")]
        .map((a) => a.getAttribute("href")).filter((h) => h.startsWith(me)), `../${dir}/`);
      assert.deepEqual(self, [], `${dir} ${at}`);
    }
    await ctx.close();
  });

  test("keys: ◀ / ▶ move, Space starts auto mode, and Alt / Ctrl / ⌘ + arrows are left to the browser", async () => {
    const ctx = await browser.newContext(DESK);
    const page = await openPage(ctx);
    await page.goto(url("chuo-line/"), { waitUntil: "load" });
    await soundOff(page);
    await page.keyboard.press("ArrowRight");
    assert.equal((await state(page)).cur, 1);
    for (const k of ["Alt+ArrowRight", "Control+ArrowRight", "Meta+ArrowRight", "Control+ArrowLeft", "Meta+ArrowLeft"]) {
      await page.keyboard.press(k);
      assert.equal((await state(page)).cur, 1, `${k} moved the station`);
    }
    await page.keyboard.press("ArrowLeft");
    assert.equal((await state(page)).cur, 0);
    await page.keyboard.press("Space");
    assert.ok((await state(page)).auto, "Space starts auto mode");
    await page.keyboard.press("Space");
    assert.ok(!(await state(page)).auto, "Space stops it");
    assert.deepEqual(page.errors, []);
    await ctx.close();
  });

  test("◀ / ▶ during auto mode move one station and keep riding", async () => {
    const ctx = await browser.newContext(DESK);
    const page = await openPage(ctx);
    await page.clock.install();
    await page.goto(url("chuo-line/"), { waitUntil: "load" });
    await page.clock.pauseAt(Date.now() + 60000);
    await soundOff(page);
    await page.click("#mode");
    assert.equal((await state(page)).cur, 0);
    await page.click("#next");
    let s = await state(page);
    assert.ok(s.auto, "▶ keeps auto mode on");
    assert.equal(s.cur, 1);
    await page.clock.runFor(1500);
    assert.equal((await state(page)).cur, 2, "the ride carries on from there");
    await page.click("#prev");
    s = await state(page);
    assert.ok(s.auto, "◀ keeps auto mode on");
    assert.equal(s.cur, 1);
    await page.clock.runFor(1500);
    assert.equal((await state(page)).cur, 2, "and rides on the same way as before");
    await page.keyboard.press("ArrowRight");
    s = await state(page);
    assert.ok(s.auto && s.cur === 3, "→ too");
    await page.locator(".list .st").nth(10).click();
    assert.ok(!(await state(page)).auto, "a tap on a station still switches auto mode off");
    assert.deepEqual(page.errors, []);
    await ctx.close();
  });

  test("at a junction during auto mode the picker waits, and the ride goes on along the choice", async () => {
    const ctx = await browser.newContext(DESK);
    const page = await openPage(ctx);
    const S = site.loadLine("marunouchi-line").STATIONS, at = (ja) => S.findIndex((s) => s.ja === ja);
    await page.clock.install();
    await page.goto(url(`marunouchi-line/#at=${encodeURIComponent("中野坂上")}`), { waitUntil: "load" });
    await page.clock.pauseAt(Date.now() + 60000);
    await soundOff(page);
    await page.click("#mode");
    for (const id of ["#next", "#prev"]) {
      if (await page.locator(".branchpick").isVisible()) break;
      if ((await page.locator(id).locator("small").textContent()).includes("分岐")) await page.click(id);
    }
    assert.ok(await page.locator(".branchpick").isVisible(), "the picker opens");
    assert.ok((await state(page)).auto, "auto mode stays on");
    await page.clock.runFor(5000);
    assert.equal((await state(page)).cur, at("中野坂上"), "the ride waits for the choice");
    await page.locator(".branchpick .bp-opt", { hasText: "方南町" }).click();
    assert.equal((await state(page)).cur, at("中野新橋"));
    await page.clock.runFor(1500);
    const s = await state(page);
    assert.ok(s.auto);
    assert.equal(S[s.cur].ja, "中野富士見町", "on along the 方南町 branch");
    assert.deepEqual(page.errors, []);
    await ctx.close();
  });

  test("at a junction the arrow opens the branch picker", async () => {
    const ctx = await browser.newContext(DESK);
    const page = await openPage(ctx);
    const S = site.loadLine("marunouchi-line").STATIONS, at = (ja) => S.findIndex((s) => s.ja === ja);
    await page.goto(url(`marunouchi-line/#at=${encodeURIComponent("中野坂上")}`), { waitUntil: "load" });
    await soundOff(page);
    await page.keyboard.press("ArrowRight"); // ▶ away from 荻窪: on to 池袋, or into the 方南町 branch
    const opts = await page.locator(".branchpick .bp-opt").allTextContents();
    assert.equal(opts.length, 2, `picker: ${opts.join(" | ")}`);
    assert.ok(opts.some((t) => t.includes("方南町")), "one way goes to 方南町");
    await page.locator(".branchpick .bp-opt", { hasText: "方南町" }).click();
    assert.equal((await state(page)).cur, at("中野新橋"));
    assert.equal(await page.locator(".branchpick").isHidden(), true);
    assert.deepEqual(page.errors, []);
    await ctx.close();
  });

  for (const [name, opts] of [["desktop", DESK], ["phone", PHONE]]) test(`${name}: at the end of the line the dimmed 次の駅 offers the branch still to ride`, async () => {
    const ctx = await browser.newContext(opts);
    const page = await openPage(ctx);
    const S = site.loadLine("odakyu-odawara-line").STATIONS, at = (ja) => S.findIndex((s) => s.ja === ja);
    await page.goto(url(`odakyu-odawara-line/#at=${encodeURIComponent("小田原")}`), { waitUntil: "load" });
    await soundOff(page);
    const next = page.locator("#next");
    const before = await next.boundingBox();
    assert.equal((await next.locator("span").textContent()).trim(), "江ノ島線へ ▶");
    assert.match(await next.locator("small").textContent(), /OE01 東林間/);
    assert.equal(await next.getAttribute("aria-disabled"), "false");
    const after = await next.boundingBox();
    assert.deepEqual([before.width, before.height], [after.width, after.height]);
    await next.click();
    assert.equal((await state(page)).cur, at("東林間"));
    assert.equal((await next.locator("span").textContent()).trim(), "次の駅 ▶", "on the branch: a plain 次の駅 again");
    assert.deepEqual(await next.boundingBox().then((b) => [b.width, b.height]), [before.width, before.height], "the button keeps its size");
    await page.locator("#prev").click();
    assert.equal((await state(page)).cur, at("相模大野"), "◀ goes back to the junction");
    assert.deepEqual(page.errors, []);
    await ctx.close();
  });

  test("phone ride view: the stations ahead, tap one to go there, ⇄ turns round, 路線図 brings the map back", async () => {
    const ctx = await browser.newContext(PHONE);
    const page = await openPage(ctx);
    const S = site.loadLine("yamanote-line").STATIONS, at = (ja) => S.findIndex((s) => s.ja === ja);
    await page.goto(url(`yamanote-line/#at=${encodeURIComponent("東京")}`), { waitUntil: "load" });
    await soundOff(page);
    assert.equal(await page.locator(".ride").isVisible(), true, "the ride view is the phone default");
    const names = await page.locator(".rd-row .rd-nm b").allTextContents();
    assert.deepEqual(names.slice(0, 3), ["東京", "神田", "秋葉原"], `rows: ${names.join(" ")}`);
    // ▶ slides the rows along the band (an animation runs on them), and the row left behind is gone once it ends
    await page.locator("#next").click();
    assert.ok(await page.locator(".rd-rows").evaluate((r) => r.getAnimations({ subtree: true }).length > 0), "the rows slide");
    await page.waitForFunction(() => !document.querySelector(".rd-row.gone"));
    assert.equal(await page.locator(".rd-row .rd-nm b").first().textContent(), "神田");
    await page.locator(".rd-row", { hasText: "秋葉原" }).click();
    assert.equal((await state(page)).cur, at("秋葉原"));
    assert.equal(await page.locator(".rd-row .rd-nm b").first().textContent(), "秋葉原");
    await page.locator(".rd-flip").click();
    assert.equal(await page.locator(".rd-row .rd-nm b").nth(1).textContent(), "神田", "after ⇄ the next station is back the other way");
    await page.locator('.viewtog [data-v="map"]').click();
    assert.equal(await page.locator(".ride").isHidden(), true);
    assert.equal(await page.locator("#map").evaluate((m) => getComputedStyle(m).visibility), "visible");
    // William (2026-12-14): only 山手線 and 大阪環状線 have the ride view; other lines show the map, with no switch
    await page.goto(url(`marunouchi-line/#at=${encodeURIComponent("中野坂上")}`), { waitUntil: "load" });
    assert.equal(await page.locator(".viewtog").isHidden(), true, "no RIDE / MAP switch");
    assert.equal(await page.locator(".ride").isHidden(), true, "no ride view");
    assert.equal(await page.locator("#map").evaluate((m) => getComputedStyle(m).visibility), "visible");
    assert.deepEqual(page.errors, []);
    await ctx.close();
  });
  test("desktop ride view: opens on the map, 車内 switches to the ride view and is kept, apart from the phone's choice", async () => {
    // William (2026-12-21): desktop can show the ride view too, but the map stays its default
    const ctx = await browser.newContext(DESK);
    const page = await openPage(ctx);
    await page.goto(url(`yamanote-line/#at=${encodeURIComponent("東京")}`), { waitUntil: "load" });
    await soundOff(page);
    assert.equal(await page.locator(".viewtog").isVisible(), true, "the RIDE / MAP switch shows on desktop");
    assert.equal(await page.locator(".ride").isHidden(), true, "desktop opens on the map");
    assert.equal(await page.locator("#map").evaluate((m) => getComputedStyle(m).visibility), "visible");
    await page.locator('.viewtog [data-v="ride"]').click();
    assert.equal(await page.locator(".ride").isVisible(), true);
    const names = await page.locator(".rd-row .rd-nm b").allTextContents();
    // the phone's stage, scaled up: the station you're at and 3 ahead, so the band bends as on a phone (William)
    assert.deepEqual(names, ["東京", "神田", "秋葉原", "御徒町"], `rows: ${names.join(" ")}`);
    assert.equal(await page.locator("#map").evaluate((m) => getComputedStyle(m).visibility), "hidden");
    await page.reload({ waitUntil: "load" });
    assert.equal(await page.locator(".ride").isVisible(), true, "the desktop's choice is kept");
    await page.locator('.viewtog [data-v="map"]').click();
    assert.equal(await page.locator(".ride").isHidden(), true);
    // a line without the ride view has no switch on desktop either
    await page.goto(url(`marunouchi-line/#at=${encodeURIComponent("中野坂上")}`), { waitUntil: "load" });
    assert.equal(await page.locator(".viewtog").isHidden(), true);
    assert.deepEqual(page.errors, []);
    await ctx.close();
  });
  // Station names never wrap: the longest names on the site (by Japanese and by romaji length, plus 京都市役所前,
  // whose romaji once broke onto a second line) each stay on one line in the sign, and the station list shows every
  // name whole, on a desktop, a phone and a small phone.
  for (const [label, opts] of [["desktop", DESK], ["phone", PHONE], ["small phone", { ...PHONE, viewport: { width: 320, height: 568 } }]]) {
    test(`long station names stay on one line, ${label}`, async () => {
      const all = dirs.flatMap((d) => site.loadLine(d).STATIONS.map((s) => ({ d, ja: s.ja, en: s.en })));
      const top = (k) => [...all].sort((a, b) => k(b) - k(a)).slice(0, 4);
      const picks = [...top((x) => [...x.ja].length), ...top((x) => x.en.length), all.find((x) => x.ja === "京都市役所前")];
      const ctx = await browser.newContext(opts);
      const page = await openPage(ctx);
      const bad = [];
      for (const x of picks) {
        await page.goto(url(`${x.d}/?st=${encodeURIComponent(x.en)}`), { waitUntil: "load" });
        // fitted by a ResizeObserver, which runs before the first paint: wait for that frame
        await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
        const r = await page.evaluate(() => {
          const line = (id) => {
            const e = document.getElementById(id), rg = document.createRange();
            rg.selectNodeContents(e);
            const ink = rg.getBoundingClientRect(), box = e.getBoundingClientRect();
            const rows = new Set([...e.children].filter((c) => !c.classList.contains("gap")).map((c) => Math.round(c.getBoundingClientRect().top)));
            return { text: e.textContent, rows: rows.size, fits: ink.left >= box.left - 1 && ink.right <= box.right + 1 };
          };
          return {
            ja: line("ja"), en: line("en"),
            cut: [...document.querySelectorAll(".list .nm")].filter((n) => n.scrollWidth > n.clientWidth + 1)
              .map((n) => `${n.textContent} (${n.scrollWidth} > ${n.clientWidth} px at ${getComputedStyle(n).fontSize})`)
          };
        });
        for (const k of ["ja", "en"]) if (r[k].rows !== 1 || !r[k].fits) bad.push(`${x.d} ${r[k].text}: ${r[k].rows} lines${r[k].fits ? "" : ", wider than its box"}`);
        if (r.cut.length) bad.push(`${x.d} list cuts ${r.cut.join(", ")}`);
      }
      assert.deepEqual(bad, []);
      assert.deepEqual(page.errors, []);
      await ctx.close();
    });
  }
  // William (2026-12-14): moving between stations must never shift the layout, whatever the station has (a long
  // name, many transfers or none, missing audio). Every panel of the phone's first screen keeps its box at every
  // station of every page.
  // William (2026-12-23): a jump past every station on screen used to fade; now the band scrolls the whole way in one go.
  const RIDE4 = { ...PHONE, viewport: { width: 390, height: 664 } }; // a phone with the browser's bars showing: 4 stations or so
  test("ride view: a long jump is one scroll past the stations between, which are never selected or played", async () => {
    for (const [dir, from, to, passes, way] of [
      ["yamanote-line", 15, 21, [16, 17, 18, 19, 20], 1], // JY15 → JY21, William's example
      ["yamanote-line", 21, 15, [20, 19, 18, 17, 16], -1],
      ["yamanote-line", 27, 3, [28, 29, 30, 1, 2], 1], // round the join of the loop
      ["yamanote-line", 3, 27, [2, 1, 30, 29, 28], -1],
      ["yamanote-line", 1, 16, [2, 8, 15], 1], // half the loop: the longest there is
      ["jr-osaka-loop-line", 2, 9, [3, 5, 8], 1]
    ]) {
      const ctx = await browser.newContext(RIDE4);
      const page = await openPage(ctx);
      const S = site.loadLine(dir).STATIONS, N = S.length, name = `${dir} ${from} → ${to}`;
      // stations by their number (JY15); a line without numbers in its data goes by its order
      const num = (s) => +String(s.n ?? "").replace(/\D/g, ""), at = (n) => S.some((s) => num(s) === n) ? S.findIndex((s) => num(s) === n) : n - 1;
      await page.goto(url(`${dir}/#at=${encodeURIComponent(S[at(from)].ja)}`), { waitUntil: "load" });
      const mp3 = [];
      page.on("request", (r) => { if (/\.mp3/.test(r.url())) mp3.push(r.url()); });
      const before = (await state(page)).visited;
      const r = await page.evaluate(async ([i, a]) => {
        document.querySelectorAll(".list .st")[i].click();
        const box = document.querySelector(".ride"), ans = box.getAnimations({ subtree: true }).filter((x) => x.effect.target.matches(".rd-row, .rd-stop"));
        const t = ans.map((x) => x.effect.getTiming()), ms = t[0].duration;
        const out = { ms, oneTiming: t.every((x) => x.duration === ms && x.easing === t[0].easing), seen: [], ys: [], least: 9 };
        const seen = new Set(), old = box.querySelector(`.rd-row.gone[data-i="${a}"]`);
        const prog = [];
        for (const x of ans) x.pause();
        for (let n = 0; n <= 60; n++) {
          for (const x of ans) x.currentTime = Math.min(ms - 0.01, ms * n / 60);
          let shown = 0;
          for (const row of box.querySelectorAll(".rd-row")) if (+getComputedStyle(row).opacity > 0.5) { shown++; seen.add(+row.dataset.i); }
          out.least = Math.min(out.least, shown);
          prog.push(ans[0].effect.getComputedTiming().progress);
          out.ys.push([...box.querySelectorAll(".rd-row")].map((row) => { const s = getComputedStyle(row); return [+row.dataset.i, +s.opacity, row.offsetTop + new DOMMatrix(s.transform).f]; }));
        }
        out.steps = prog.slice(1).map((p, n) => p - prog[n]);
        out.seen = [...seen];
        out.old = !!old;
        for (const x of ans) x.play();
        await Promise.all(ans.map((x) => x.finished.catch(() => 0)));
        await new Promise((r) => setTimeout(r, 60));
        out.rows = box.querySelectorAll(".rd-row").length; out.gone = box.querySelectorAll(".rd-row.gone").length; out.dots = box.querySelectorAll(".rd-stop").length;
        return out;
      }, [at(to), at(from)]);
      assert.ok(r.old && r.oneTiming, `${name}: every row and dot shares one duration and curve`);
      assert.ok(r.ms > 680 && r.ms <= 1500, `${name}: ${r.ms} ms`);
      for (const n of passes) assert.ok(r.seen.includes(at(n)), `${name}: ${n} is seen going by`);
      assert.ok(r.least >= 2, `${name}: the band is never empty (${r.least} rows at the least)`);
      // one start, one stop: the speed rises to a single peak and falls from it
      const peak = r.steps.indexOf(Math.max(...r.steps));
      assert.ok(r.steps.every((v, n) => n === 0 || (n <= peak ? v >= r.steps[n - 1] - 1e-4 : v <= r.steps[n - 1] + 1e-4)), `${name}: one peak in speed`);
      assert.ok(r.steps[0] < r.steps[peak] / 8 && r.steps.at(-1) < r.steps[peak] / 8, `${name}: starts and ends slowly`);
      // every row in view keeps going the same way, with no jump
      for (let n = 1; n < r.ys.length; n++) r.ys[n].forEach(([i, o, y], x) => {
        const [, o0, y0] = r.ys[n - 1][x];
        if (o > 0 && o0 > 0) assert.ok((y - y0) * way > -1, `${name}: ${S[i].ja} went back (${y0} → ${y})`);
      });
      assert.equal(r.gone, 0, `${name}: the passing rows are removed`);
      assert.equal(r.dots, r.rows - 1, `${name}: the passing dots are removed`);
      const s = await state(page);
      assert.equal(s.cur, at(to), name);
      assert.equal(s.visited, before + 1, `${name}: only the destination is marked visited`);
      const others = mp3.map(decodeURI).filter((u) => passes.some((n) => u.includes(`- ${S[at(n)].en}.mp3`)));
      assert.deepEqual(others, [], `${name}: no passing station is played`);
      assert.ok(N > 0); assert.deepEqual(page.errors, []);
      await ctx.close();
    }
  });
  test("ride view: a tap during a long jump carries on from where the band is", async () => {
    const ctx = await browser.newContext(RIDE4);
    const page = await openPage(ctx);
    const S = site.loadLine("yamanote-line").STATIONS, at = (ja) => S.findIndex((s) => s.ja === ja);
    await page.goto(url(`yamanote-line/#at=${encodeURIComponent("東京")}`), { waitUntil: "load" });
    await soundOff(page);
    await page.evaluate((i) => document.querySelectorAll(".list .st")[i].click(), at("田町")); // the map box settles
    await page.waitForTimeout(1700);
    for (const wait of [0, 200, 450]) {
      const r = await page.evaluate(async ([i, wait]) => {
        const st = document.querySelectorAll(".list .st"), N = st.length;
        const places = () => new Map([...document.querySelectorAll(".rd-row")].filter((r) => +getComputedStyle(r).opacity > 0.3)
          .map((r) => [r.dataset.i, r.offsetTop + new DOMMatrix(getComputedStyle(r).transform).f]));
        st[i].click(); await new Promise((r) => setTimeout(r, wait));
        const a = places(); document.getElementById("next").click(); const b = places();
        const jumps = [...b].filter(([k, y]) => a.has(k) && Math.abs(a.get(k) - y) > 6).map(([k, y]) => `${k}: ${a.get(k)} → ${y}`);
        const both = [...b.keys()].filter((k) => a.has(k)).length;
        await new Promise((r) => setTimeout(r, 1700));
        const out = { jumps, both, cur: +document.querySelector(".rd-row.cur").dataset.i, gone: document.querySelectorAll(".rd-row.gone").length };
        st[(i + N - 10) % N].click(); await new Promise((r) => setTimeout(r, 1700));
        return out;
      }, [at("新宿"), wait]);
      assert.deepEqual(r.jumps, [], `after ${wait} ms`);
      assert.ok(r.both > 0, `after ${wait} ms: rows carry over`);
      assert.equal(r.cur, (at("新宿") + 1) % S.length); assert.equal(r.gone, 0);
    }
    // choosing a station never turns the train (so its melody stays the one for that way), far or near, either way
    const heading = () => page.locator(".rd-dir").textContent();
    for (const btn of ["#next", "#prev"]) {
      await page.locator(btn).click();
      const h = await heading();
      for (const ja of ["渋谷", "上野", "恵比寿", "東京"]) {
        await page.evaluate((i) => document.querySelectorAll(".list .st")[i].click(), at(ja));
        assert.equal(await heading(), h, `${ja}: still heading ${h}`);
      }
    }
    // ▶ turns it round in the middle of a long jump: it goes there all the same
    await page.evaluate((i) => document.querySelectorAll(".list .st")[i].click(), at("新宿"));
    await page.waitForTimeout(150);
    await page.locator("#next").click();
    assert.equal(await page.locator(".rd-row.cur:not(.gone) .rd-nm b").textContent(), "代々木");
    assert.deepEqual(page.errors, []);
    await ctx.close();
  });

  // William (2026-12-14): tapping 次の駅 fast made the slide jerk. A tap while the rows are still sliding starts the
  // next slide from where they are on screen, so going on, no row ever steps back up the band, and the transfer strip
  // and sound catch up once the taps stop.
  test("phone ride view: fast taps on 次の駅 keep the rows gliding on, never back", async () => {
    const ctx = await browser.newContext(PHONE);
    const page = await openPage(ctx);
    await page.goto(url(`yamanote-line/#at=${encodeURIComponent("上野")}`), { waitUntil: "load" });
    await soundOff(page);
    const r = await page.evaluate(async () => {
      const back = []; let last = new Map(), run = true;
      const tick = () => {
        for (const el of document.querySelectorAll(".rd-row:not(.gone)")) {
          const b = el.getBoundingClientRect(), y = b.top + b.height / 2, i = el.dataset.i;
          if (last.has(i) && last.get(i) - y > 2) back.push(`${window.STATIONS[i].en} ${Math.round(last.get(i))} → ${Math.round(y)}`);
          last.set(i, y);
        }
        if (run) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      for (let n = 0; n < 8; n++) { document.getElementById("next").click(); await new Promise((r) => setTimeout(r, 110)); }
      await new Promise((r) => setTimeout(r, 1000)); run = false;
      const S = window.STATIONS, u = S.findIndex((s) => s.ja === "上野");
      return { back, cur: document.querySelector(".rd-row.cur .rd-nm b").textContent, want: S[(u + 8) % S.length].ja,
        strip: !!document.querySelector("#lines .track") };
    });
    assert.deepEqual(r.back, [], "rows stepped back up the band");
    assert.equal(r.cur, r.want, "8 stations on from 上野");
    assert.ok(r.strip, "the transfer strip caught up");
    assert.deepEqual(page.errors, []);
    await ctx.close();
  });
  test("phone: the title bar is one row with 連絡, coffee and the sound mode in it, and tapping them never resizes a button", async () => {
    const ctx = await browser.newContext(PHONE);
    const page = await openPage(ctx);
    const bad = [];
    for (const dir of dirs) {
      await page.goto(url(`${dir}/`), { waitUntil: "load" });
      await soundOff(page);
      const r = await page.evaluate(async () => {
        const top = document.querySelector("header.top"), out = [];
        const ids = ["contact", "coffee", "sndMode"], el = (id) => document.getElementById(id);
        for (const id of ids) if (!el(id) || !el(id).getClientRects().length || !top.contains(el(id))) out.push(`#${id} not in the bar`);
        if (top.querySelector(".pmenu, .pill.more")) out.push("still has the ⋯ menu");
        const rows = new Set(ids.filter((id) => el(id)).map((id) => Math.round(el(id).getBoundingClientRect().top)));
        if (rows.size > 1) out.push("buttons on more than one row");
        const w = () => ids.map((id) => el(id).getBoundingClientRect().width.toFixed(1)).join(",");
        const w0 = w();
        for (let i = 0; i < 4; i++) { el("sndMode").click(); await new Promise((r) => requestAnimationFrame(r)); if (w() !== w0) out.push(`メロ+放送 tap resized: ${w0} → ${w()}`); }
        return out;
      });
      if (r.length) bad.push(`${dir}: ${r.join("; ")}`);
    }
    assert.deepEqual(bad, []);
    await ctx.close();
  });

  // William (2026-12-15): ✉ 連絡 replaced 共有. It opens a form for an issue (sent with the line and station) or another
  // message (the line request kind was removed 2026-12-16); keys typed in it don't move the train, and it posts to Web3Forms.
  test("contact panel: opens from the title bar, keeps typing to itself, and sends the station with an issue", async () => {
    const ctx = await browser.newContext(PHONE);
    const page = await openPage(ctx);
    let sent = null;
    await page.route("**/shared/contact.js*", async (r) => {
      const res = await r.fetch(); const body = (await res.text()).replace(/const ACCESS_KEY = "[^"]*"/, 'const ACCESS_KEY = "test-key"');
      await r.fulfill({ response: res, body });
    });
    await page.route("https://api.web3forms.com/submit", (r) => {
      sent = JSON.parse(r.request().postData());
      r.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: '{"success":true}' });
    });
    await page.goto(url("yamanote-line/"), { waitUntil: "load" });
    await soundOff(page);
    assert.equal(await page.locator("#share").count(), 0, "共有 is gone");
    const before = await page.textContent("#ja");
    await page.click("#contact");
    await page.waitForSelector(".ct-dlg[open]");
    await page.selectOption(".ct-dlg select[name=issue]", "wrong-melody");
    await page.click(".ct-dlg textarea");
    await page.keyboard.type("a b → x");
    await page.keyboard.press("ArrowRight"); await page.keyboard.press("Space");
    assert.equal(await page.textContent("#ja"), before, "typing in the form doesn't move or start the train");
    await page.click(".ct-dlg .ct-send");
    await page.waitForSelector(".ct-done:not([hidden])");
    assert.equal(sent.access_key, "test-key");
    assert.match(sent.subject, /東京/);
    assert.match(sent["場所_Where"], /山手線.*東京 Tokyo \(JY01\)/);
    assert.match(sent.message, /^a b/);
    await page.keyboard.press("Escape");
    assert.equal(await page.evaluate(() => document.querySelector(".ct-dlg").open), false);
    assert.deepEqual(page.errors, []);
    await ctx.close();
  });

  // William (2026-12-14): a desktop map of 50+ stations opens whole; the first ▶ zooms in to about 15 stations, and
  // the view then follows the station without moving any panel, the station always in the middle (2026-12-15), at
  // the line's end too.
  test("desktop: long maps open whole, zoom in on the first move, and the view follows the station", async () => {
    const ctx = await browser.newContext(DESK);
    const page = await openPage(ctx);
    await page.goto(url("odakyu-odawara-line/"), { waitUntil: "load" });
    await soundOff(page);
    const look = () => page.evaluate(() => {
      const w = document.querySelector(".mapwrap").getBoundingClientRect(), m = document.querySelector(".marker b").getBoundingClientRect();
      const boxes = [".sign", ".transfer", ".controls", ".stat", ".listwrap", ".mapwrap"].map((q) => {
        const b = document.querySelector(q)?.getBoundingClientRect();
        return b ? [q, Math.round(b.x), Math.round(b.y), Math.round(b.width), Math.round(b.height)].join(" ") : q;
      });
      const labels = [...document.querySelectorAll("#map .dot")].filter((e) => {
        const b = e.getBoundingClientRect(), x = b.x + b.width / 2, y = b.y + b.height / 2;
        return y >= w.top && y <= w.bottom && x >= w.left && x <= w.right;
      }).length;
      // zoomed in, the map is drawn at its size (sharp: moved, never scaled), at the whole map's angle
      const ds = [...document.querySelectorAll("#map .dot")].map((e) => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
      return { t: getComputedStyle(document.getElementById("map")).transform, boxes, labels, ds,
        fs: parseFloat(getComputedStyle(document.querySelector("#map .lb")).fontSize) * document.getElementById("map").getScreenCTM().a,
        mk: [(m.x + m.width / 2 - w.x) / w.width, (m.y + m.height / 2 - w.y) / w.height] };
    });
    const settle = () => page.waitForTimeout(1100);
    const a = await look();
    assert.equal(a.t, "none", "the whole map at first");
    await page.click("#next"); await settle();
    const b = await look();
    assert.notEqual(b.t, "none", "zoomed in after ▶");
    assert.ok(b.labels >= 10 && b.labels <= 30, `about 15 stations in view, saw ${b.labels}`);
    assert.deepEqual(b.boxes, a.boxes, "no panel moved");
    assert.ok(Math.abs(b.mk[0] - 0.5) < 0.05 && Math.abs(b.mk[1] - 0.5) < 0.05, `near the end: the station in the middle, at ${b.mk}`);
    for (let n = 0; n < 15; n++) { await page.click("#next"); await page.waitForTimeout(60); } // fast taps
    await settle();
    const c = await look();
    assert.ok(Math.abs(c.mk[0] - 0.5) < 0.05 && Math.abs(c.mk[1] - 0.5) < 0.05, `mid-line: the station in the middle, at ${c.mk}`);
    assert.deepEqual(c.boxes, a.boxes, "no panel moved");
    assert.match(c.t, /^matrix\(1, 0, 0, 1, /, "zoomed: moved, not scaled");
    assert.ok(c.fs > 12 && c.fs < 24, `names at a normal size (bigger since 2026-12-16, ZOOM_FONT_PX × MAP_LS), ${c.fs}px`);
    const k = (await state(page)).cur, ang = (d) => Math.atan2(d[k + 1][1] - d[k - 1][1], d[k + 1][0] - d[k - 1][0]) * 180 / Math.PI;
    assert.ok(Math.abs(ang(c.ds) - ang(a.ds)) < 3, `zoomed, the map keeps the whole map's angle: ${ang(a.ds)}° → ${ang(c.ds)}°`);
    await page.click(".zm-btn"); await settle();
    assert.equal((await look()).t, "none", "⤢ 全体 shows the whole line");
    assert.deepEqual(page.errors, []);
    await ctx.close();
  });

  // William (2026-12-14): on phones the 路線図 / MAP tab shows the geographic map (not the old snake diagram), already
  // zoomed in when the page opens, following the station as it moves.
  test("phone: MAP tab opens zoomed in on the geographic map and follows the station", async () => {
    const ctx = await browser.newContext(PHONE);
    await ctx.addInitScript(() => sessionStorage.setItem("view", JSON.stringify("map")));
    const page = await openPage(ctx);
    await page.goto(url("odakyu-odawara-line/"), { waitUntil: "load" });
    await soundOff(page);
    const look = () => page.evaluate(() => {
      const w = document.querySelector(".mapwrap").getBoundingClientRect(), m = document.querySelector(".marker b").getBoundingClientRect();
      const inView = [...document.querySelectorAll("#map .dot")].filter((e) => {
        const b = e.getBoundingClientRect(), x = b.x + b.width / 2, y = b.y + b.height / 2;
        return y >= w.top && y <= w.bottom && x >= w.left && x <= w.right;
      }).length;
      return { t: getComputedStyle(document.getElementById("map")).transform, inView, track: !!document.querySelector("#map polyline.track"),
        mk: [(m.x + m.width / 2 - w.x) / w.width, (m.y + m.height / 2 - w.y) / w.height] };
    });
    const a = await look();
    assert.ok(a.track, "the geographic map is drawn");
    assert.notEqual(a.t, "none", "zoomed in from the start, no move needed");
    assert.ok(Math.abs(a.mk[0] - 0.5) < 0.08 && Math.abs(a.mk[1] - 0.5) < 0.08, `first station: in the middle, at ${a.mk}`);
    assert.ok(a.inView >= 3 && a.inView <= 11, `about 6 stations in view, saw ${a.inView}`);
    for (let n = 0; n < 20; n++) { await page.click("#next"); await page.waitForTimeout(60); } // fast taps
    await page.waitForTimeout(1100);
    const c = await look();
    assert.ok(Math.abs(c.mk[0] - 0.5) < 0.08 && Math.abs(c.mk[1] - 0.5) < 0.08, `mid-line: the station in the middle, at ${c.mk}`);
    await page.click(".zm-btn"); await page.waitForTimeout(1100);
    assert.equal((await look()).t, "none", "⤢ 全体 shows the whole line");
    await page.click(".zm-btn"); await page.waitForTimeout(1100);
    // RIDE view (山手線): nothing of the map (zoom's fading copy, ⤢ 全体, marker) shows through while stepping
    await page.goto(url("yamanote-line/"), { waitUntil: "load" });
    await soundOff(page); await page.waitForTimeout(300);
    await page.click('.viewtog [data-v="ride"]');
    let seen = 0;
    for (let n = 0; n < 8; n++) {
      await page.click(n % 3 === 2 ? "#prev" : "#next");
      for (let k = 0; k < 3; k++) {
        await page.waitForTimeout(70);
        seen += await page.evaluate(() => [...document.querySelectorAll(".mapwrap svg, .mapwrap .zm-btn, .mapwrap .mk")]
          .filter((e) => !e.closest(".ride") && e.getClientRects().length && getComputedStyle(e).visibility !== "hidden").length);
      }
    }
    assert.equal(seen, 0, "the map showed through the RIDE view");
    await page.click('.viewtog [data-v="map"]'); await page.waitForTimeout(600);
    const d = await look();
    assert.notEqual(d.t, "none", "back on MAP: still zoomed in");
    assert.ok(Math.abs(d.mk[0] - 0.5) < 0.08 && Math.abs(d.mk[1] - 0.5) < 0.08, `back on MAP: the station in the middle, at ${d.mk}`);
    assert.deepEqual(page.errors, []);
    await ctx.close();
  });

  // William (2026-12-14): on phones loop lines open zoomed in like the others, and the zoomed map keeps the whole
  // map's angle (it slides along, never turns).
  test("phone: zoomed map, loops too, at the whole map's angle", async () => {
    const ctx = await browser.newContext(PHONE);
    await ctx.addInitScript(() => sessionStorage.setItem("view", JSON.stringify("map")));
    const page = await openPage(ctx);
    // the map's transform and the north arrow's turn (the map's angle)
    const look = () => page.evaluate(() => ({
      t: getComputedStyle(document.getElementById("map")).transform,
      north: (document.querySelector("#map .north").getAttribute("transform") || "").replace(/ [-\d.]+ [-\d.]+\)$/, ")")
    }));
    for (const dir of ["yamanote-line", "jr-osaka-loop-line", "oedo-line", "odakyu-odawara-line"]) {
      await page.goto(url(`${dir}/`), { waitUntil: "load" });
      await soundOff(page);
      for (let n = 0; n < 6; n++) { await page.click("#next"); await page.waitForTimeout(60); }
      await page.waitForTimeout(1200);
      const a = await look();
      assert.notEqual(a.t, "none", `${dir}: zoomed in`);
      await page.click(".zm-btn"); await page.waitForTimeout(1100);
      const b = await look();
      assert.equal(b.t, "none", `${dir}: ⤢ 全体 shows the whole map`);
      assert.equal(a.north, b.north, `${dir}: zoomed in at the whole map's angle`);
    }
    assert.deepEqual(page.errors, []);
    await ctx.close();
  });

  test("phone: no panel moves or changes size between stations", async () => {
    const ctx = await browser.newContext(PHONE);
    const page = await openPage(ctx);
    const bad = [];
    for (const dir of dirs) {
      await page.goto(url(`${dir}/`), { waitUntil: "load" });
      await soundOff(page);
      const moved = await page.evaluate(async () => {
        const els = [".top", ".sign", "#ja", "#en", ".audio", "#pMel", "#pAnn", ".transfer", ".transfer-head", "#lines", ".mapwrap", ".ride", ".controls"]
          .map((q) => [q, document.querySelector(q)]).filter(([, e]) => e && e.getClientRects().length);
        const box = (e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.width, r.height].map((v) => Math.round(v)).join(","); };
        const sts = document.querySelectorAll(".list .st"), first = new Map(), out = [];
        for (let i = 0; i < sts.length; i++) {
          sts[i].click();
          await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));
          for (const [q, e] of els) {
            const b = box(e);
            if (!first.has(q)) first.set(q, [b, i]);
            else if (first.get(q)[0] !== b && !out.some((o) => o.startsWith(q))) out.push(`${q} ${first.get(q)[0]} at ${window.STATIONS[first.get(q)[1]].en} → ${b} at ${window.STATIONS[i].en}`);
          }
        }
        return out;
      });
      if (moved.length) bad.push(`${dir}: ${moved.join("; ")}`);
    }
    assert.deepEqual(bad, []);
    assert.deepEqual(page.errors, []);
    await ctx.close();
  });
  test('大江戸線\'s "6": ▶ at 新宿 goes on to 都庁前, ◀ at 都庁前 asks, and the labels say where each arrow goes', async () => {
    const ctx = await browser.newContext(DESK);
    const page = await openPage(ctx);
    const S = site.loadLine("oedo-line").STATIONS, at = (ja) => S.findIndex((s) => s.ja === ja);
    const label = (id) => page.locator(`#${id} span`).textContent();
    await page.goto(url(`oedo-line/#at=${encodeURIComponent("新宿")}`), { waitUntil: "load" });
    await soundOff(page);
    assert.equal(await label("next"), "次の駅 ▶", "the arrows are plain 前の駅 / 次の駅");
    await page.locator("#next").click();
    assert.equal((await state(page)).cur, at("都庁前"));
    assert.equal(await label("prev"), "◀ 分岐");
    await page.locator("#prev").click(); // ◀ at 都庁前: down to 光が丘, or back round to 新宿
    const opts = await page.locator(".branchpick .bp-opt").allTextContents();
    assert.equal(opts.length, 2, `picker: ${opts.join(" | ")}`);
    assert.ok(opts.some((t) => t.includes("光が丘方面")) && opts.some((t) => t.includes("新宿方面")), opts.join(" | "));
    await page.locator(".branchpick .bp-opt", { hasText: "新宿方面" }).click();
    assert.equal((await state(page)).cur, at("新宿"));
    // and from 都庁前 down the tail, to the end of the line, where ◀ is dimmed
    await page.goto(url(`oedo-line/#at=${encodeURIComponent("西新宿五丁目")}`), { waitUntil: "load" });
    assert.equal(await label("prev"), "◀ 前の駅");
    assert.equal(await label("next"), "次の駅 ▶");
    await page.goto(url(`oedo-line/#at=${encodeURIComponent("光が丘")}`), { waitUntil: "load" });
    assert.equal(await page.locator("#prev").getAttribute("aria-disabled"), "true");
    await page.keyboard.press("ArrowLeft");
    assert.equal((await state(page)).cur, at("光が丘"), "nothing past the end");
    assert.deepEqual(page.errors, []);
    await ctx.close();
  });

  // Auto mode on the page, sped up with a fake clock, against the ride core.js works out for the same start.
  describe("auto mode rides to the end and stops", () => {
    const cases = [
      ["chuo-line", null], ["yamanote-line", null], ["oedo-line", null],
      ["marunouchi-line", null], ["marunouchi-line", "新宿"], ["keisei-line", null], ["keisei-line", "八広"],
      ["shonan-shinjuku-line", null], ["shonan-shinjuku-line", "大船"]
    ];
    for (const [dir, start] of cases) {
      test(`${dir}${start ? ` from ${start}` : ""}`, async () => {
        const { STATIONS: S, LINE } = site.loadLine(dir), R = Core.route(S, LINE), N = S.length;
        const ctx = await browser.newContext(DESK);
        const page = await openPage(ctx);
        await page.clock.install();
        await page.goto(url(`${dir}/`), { waitUntil: "load" });
        await soundOff(page);
        // the page starts at station 0, already visited; a tap on `start` visits it (arriving from 0 if next to it)
        let cur = 0, came = null;
        const visited = new Set([0]);
        if (start) {
          const i = S.findIndex((s) => s.ja === start);
          await page.locator(".list .st").nth(i).click();
          came = R.nbrs(i).includes(0) ? 0 : null; cur = i; visited.add(i);
        }
        await page.evaluate(() => {
          const lis = [...document.querySelectorAll(".list li")];
          window.__ride = [lis.findIndex((li) => li.classList.contains("cur"))];
          new MutationObserver((ms) => {
            for (const m of ms) {
              const i = lis.indexOf(m.target);
              if (m.target.classList.contains("cur") && i !== window.__ride[window.__ride.length - 1]) window.__ride.push(i);
            }
          }).observe(document.querySelector(".list"), { subtree: true, attributes: true, attributeFilter: ["class"] });
        });
        await page.click("#fast");
        await page.click("#mode");
        for (let k = 0; k < 2 * N + 4 && (await state(page)).auto; k++) await page.clock.runFor(1700);
        const s = await state(page);
        assert.ok(!s.auto, "auto mode stops by itself");
        const got = await page.evaluate(() => window.__ride);

        const r = Core.rideStart(R, cur, 1, came, visited);
        visited.add(cur);
        const want = [cur];
        for (let step; (step = Core.rideNext(R, r, cur, visited));) { cur = step.to; visited.add(cur); want.push(cur); }
        assert.deepEqual(got.map((i) => S[i].ja), want.map((i) => S[i].ja));
        assert.equal(s.visited, visited.size, "stations visited");
        if (R.BR || R.LOOP) assert.equal(s.visited, N, "every station visited");
        assert.deepEqual(page.errors, []);
        await ctx.close();
      });
    }
  });
});
