"use strict";
// The home page's route finder in Chromium, phone and desktop: type, pick from the list, and the route shows; text
// that isn't a station from the list is refused; ?from=&to= links open a route; the station links open line pages.
const { describe, test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { SKIP, serve, launch, DESK, PHONE } = require("./lib/browser");

describe("home page route finder", { skip: SKIP }, () => {
  let server, browser;
  before(async () => { server = await serve(); browser = await launch(); });
  after(async () => { await browser?.close(); await server?.close(); });

  for (const [label, opts] of [["desktop", DESK], ["phone", PHONE]]) {
    test(`pick two stations and the route shows, ${label}`, async () => {
      const ctx = await browser.newContext(opts);
      const page = await ctx.newPage();
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.goto(server.base, { waitUntil: "load" });
      assert.ok(await page.locator("#route").isHidden(), "the route finder starts hidden");
      await page.click("#rt-open");
      await page.click("#rt-from");
      await page.keyboard.type("shibu");
      await page.locator("#rt-from-l li[role=option]").first().waitFor();
      assert.match(await page.locator("#rt-from-l li[role=option]").first().innerText(), /渋谷/);
      await page.keyboard.press("Enter");
      assert.equal(await page.inputValue("#rt-from"), "渋谷");
      await page.waitForFunction(() => document.activeElement.id === "rt-to", null, { timeout: 3000 }); // the To box is next
      await page.keyboard.type("秋葉");
      await page.locator("#rt-to-l li[role=option]").first().click();
      await page.locator(".rt-path").waitFor();
      assert.match(await page.locator(".rt-line").first().innerText(), /山手線/);
      assert.match(page.url(), /\?from=shibuya&to=akihabara$/);
      // the box has room for the swap button: nothing pokes out of the card
      const over = await page.evaluate(() => { const c = document.getElementById("route").getBoundingClientRect(); return [...document.querySelectorAll("#route *")].some((e) => e.getBoundingClientRect().right > c.right + 1); });
      assert.ok(!over, "something sticks out of the route card");
      // swap
      await page.click("#rt-swap");
      assert.equal(await page.inputValue("#rt-from"), "秋葉原");
      assert.equal(await page.inputValue("#rt-to"), "渋谷");
      // text that is no station is refused
      await page.fill("#rt-to", "zzzz");
      await page.click("h1");
      await page.waitForTimeout(250);
      assert.ok(await page.locator("#rt-to-f.bad").count(), "the box goes red");
      assert.equal(await page.locator("#rt-out").innerHTML(), "");
      assert.deepEqual(errors, []);
      await ctx.close();
    });
  }

  test("a ?from=&to= link opens the route, with transfers and links to the line pages", async () => {
    const ctx = await browser.newContext(PHONE);
    const page = await ctx.newPage();
    await page.goto(server.base + "?from=tokyo&to=hakata", { waitUntil: "load" });
    await page.locator(".rt-path").waitFor();
    assert.equal(await page.inputValue("#rt-from"), "東京");
    assert.match(await page.locator(".rt-xfer").first().innerText(), /乗換/);
    assert.equal(await page.locator(".rt-st a").first().getAttribute("href"), "tokaido-shinkansen/?st=tokyo");
    await ctx.close();
  });
  test("▶ この経路で乗車 rides the route: auto mode on each line, the transfer walk, 到着 at the end", async () => {
    const ctx = await browser.newContext(PHONE);
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(server.base + "?from=hibiya&to=tokyo", { waitUntil: "load" });
    await page.click("#rt-ride");
    const seen = [];
    let done = false;
    for (let k = 0; k < 40 && !done; k++) {
      await page.waitForTimeout(700);
      // sound off on each page (headless audio would hold the ride on every station)
      const s = await page.evaluate(() => {
        const b = document.getElementById("sndMode");
        for (let i = 0; b && i < 4 && b.dataset.mode !== "off"; i++) b.click();
        return { path: location.pathname, mode: (document.getElementById("modeText") || {}).textContent, done: !!document.querySelector(".trip-done") };
      }).catch(() => null);
      if (!s) continue;
      if (!seen.includes(s.path)) seen.push(s.path);
      if (s.path === "/hibiya-line/" && k < 6) assert.match(s.mode, /乗車中 1\/2|乗換中|出発進行/);
      done = s.done;
    }
    assert.ok(done, "the 到着 card shows");
    assert.deepEqual(seen.slice(-2), ["/hibiya-line/", "/marunouchi-line/"]);
    assert.match(await page.locator(".trip-done b").innerText(), /東京/);
    assert.equal(await page.locator(".td-back").getAttribute("href"), "../?from=hibiya&to=tokyo");
    assert.deepEqual(errors, []);
    await ctx.close();
  });
});
