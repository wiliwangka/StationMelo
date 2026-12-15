"use strict";
// Speed guards: the work the browser's main thread does on the pages, counted from a Chrome trace (counts, not
// timings, so a slow test machine doesn't make them fail). Each limit sits far from what the pages do now and far
// below what they did before the lag fix (v=106), when a phone sitting on a page painted and laid out every frame.
//
//                                   before the fix       now
//   phone, idle (2 s)               240 paints, 120 layouts   0, 0
//   phone, swipe page 1 ↔ 2         77 layouts, 560–1,190 elements restyled per frame   0, 10
//   desktop, 5 station changes      5 forced layouts      0
const { describe, test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { SKIP, serve, launch, DESK, PHONE, openPage, soundOff } = require("./lib/browser");

const CATEGORIES = ["devtools.timeline", "disabled-by-default-devtools.timeline", "disabled-by-default-devtools.timeline.stack"];

// Main-thread work in a trace: paints, layouts (and those forced by a script reading layout after changing the page),
// and restyles with the most elements one of them touched.
function work(buf) {
  const ev = JSON.parse(buf.toString()).traceEvents;
  const names = {};
  for (const e of ev) if (e.ph === "M" && e.name === "thread_name") names[`${e.pid}:${e.tid}`] = e.args.name;
  const main = ev.filter((e) => e.ph === "X" && names[`${e.pid}:${e.tid}`] === "CrRendererMain");
  const of = (n) => main.filter((e) => e.name === n);
  const restyles = of("UpdateLayoutTree").map((e) => (e.args && e.args.elementCount) || 0);
  return {
    paints: of("Paint").length,
    layouts: of("Layout").length,
    forced: of("Layout").filter((e) => ((e.args && e.args.beginData && e.args.beginData.stackTrace) || []).length > 0).length,
    restyleMax: Math.max(0, ...restyles)
  };
}

describe("speed guards", { skip: SKIP }, () => {
  let server, browser;
  before(async () => { server = await serve(); browser = await launch(); });
  after(async () => { await browser?.close(); await server?.close(); });

  // Opens a page, lets it settle, and traces `run`.
  async function measure(opts, dir, run, prep) {
    const ctx = await browser.newContext(opts);
    const page = await openPage(ctx);
    await page.goto(`${server.base}${dir}/`, { waitUntil: "load" });
    await soundOff(page);
    await page.waitForTimeout(1000);
    if (prep) await prep(page);
    await browser.startTracing(page, { categories: CATEGORIES });
    await run(page);
    const w = work(await browser.stopTracing());
    w.elements = await page.evaluate(() => document.getElementsByTagName("*").length);
    assert.deepEqual(page.errors, []);
    await ctx.close();
    return w;
  }
  const idle = (page) => page.waitForTimeout(2000);

  for (const dir of ["chuo-line", "tokaido-shinkansen"]) {
    test(`desktop, sitting on ${dir}: nothing is painted or laid out`, async () => {
      const w = await measure(DESK, dir, idle);
      assert.ok(w.paints <= 4 && w.layouts <= 4, JSON.stringify(w));
    });
  }

  for (const dir of ["yamanote-line", "chuo-line"]) {
    test(`phone, sitting on ${dir} (transfer strip sliding): nothing is painted or laid out`, async () => {
      const w = await measure(PHONE, dir, idle);
      assert.ok(w.paints <= 4 && w.layouts <= 4, JSON.stringify(w));
      assert.ok(w.restyleMax <= 5, `a frame restyled ${w.restyleMax} elements`);
    });
  }

  for (const dir of ["chuo-line", "joban-line"]) {
    test(`phone, swiping between the two pages of ${dir}: a few elements restyled per frame, no layout`, async () => {
      const w = await measure(PHONE, dir, (page) => page.evaluate(async () => {
        const app = document.querySelector(".app"), h = document.querySelector(".p1").offsetHeight;
        app.style.scrollSnapType = "none";
        const frame = () => new Promise((r) => requestAnimationFrame(r));
        for (let i = 0; i <= 30; i++) { app.scrollTop = (h * i) / 30; await frame(); }
        for (let i = 30; i >= 0; i--) { app.scrollTop = (h * i) / 30; await frame(); }
      }));
      assert.ok(w.restyleMax <= 40, `a frame restyled ${w.restyleMax} of ${w.elements} elements (the swipe's --t must not inherit)`);
      assert.ok(w.layouts <= 4, `${w.layouts} layouts`);
      assert.ok(w.paints <= 10, `${w.paints} paints`);
    });
  }

  // (the desktop map zooms in on the first move since 2026-12-15, and the zoomed view's slides and turns read the
  // layout on purpose: this guards the whole-line map, shown again with ⤢ 全体)
  const wholeMap = async (page) => {
    await page.evaluate(() => document.getElementById("next").click()); await page.waitForTimeout(1200);
    await page.click(".zm-btn"); await page.waitForTimeout(1200);
  };
  for (const dir of ["chuo-line", "keisei-line"]) {
    test(`desktop, five station changes on ${dir} (whole map): no layout forced by the script`, async () => {
      const w = await measure(DESK, dir, async (page) => {
        for (let k = 0; k < 5; k++) { await page.evaluate(() => document.getElementById("next").click()); await page.waitForTimeout(400); }
      }, wholeMap);
      assert.equal(w.forced, 0, `${w.forced} forced layouts`);
      assert.ok(w.restyleMax < w.elements / 3, `a frame restyled ${w.restyleMax} of ${w.elements} elements`);
    });
  }
});
