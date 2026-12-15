"use strict";
// For the tests that open the pages in Chromium: a static server for public/ (the way Cloudflare Pages serves it:
// a folder opens its index.html, a missing file gets 404.html with a 404) and the browser itself.
const http = require("http");
const fs = require("fs");
const path = require("path");
const { ROOT } = require("./site");

let playwright = null;
try { playwright = require("playwright"); } catch { /* not installed: the browser tests are skipped */ }
const SKIP = playwright ? false : "Playwright is not installed: run `npm ci` and `npx playwright install chromium` in tests/";

const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".json": "application/json", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".ico": "image/x-icon", ".webmanifest": "application/manifest+json", ".mp3": "audio/mpeg"
};

function serve() {
  const server = http.createServer((req, res) => {
    let rel;
    try { rel = decodeURIComponent(new URL(req.url, "http://localhost").pathname); } catch { res.writeHead(400).end(); return; }
    let file = path.join(ROOT, rel);
    if (!file.startsWith(ROOT)) { res.writeHead(403).end(); return; }
    if (rel.endsWith("/")) file = path.join(file, "index.html");
    else if (fs.existsSync(file) && fs.statSync(file).isDirectory()) { res.writeHead(308, { Location: rel + "/" }).end(); return; }
    fs.readFile(file, (err, body) => {
      if (err) {
        res.writeHead(404, { "Content-Type": TYPES[".html"] });
        res.end(fs.existsSync(path.join(ROOT, "404.html")) ? fs.readFileSync(path.join(ROOT, "404.html")) : "Not found");
        return;
      }
      res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
      res.end(body);
    });
  });
  return new Promise((resolve) => server.listen(0, "127.0.0.1", () => resolve({
    base: `http://127.0.0.1:${server.address().port}/`,
    close: () => new Promise((r) => server.close(r))
  })));
}

const launch = () => playwright.chromium.launch();

const DESK = { viewport: { width: 1440, height: 900 } };
const PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };

// A page that keeps the tests offline and quiet: no web fonts, every mp3 answered with "not found" (the page then
// moves on as when a recording is missing), and the errors it throws collected in page.errors.
async function openPage(context) {
  const page = await context.newPage();
  page.setDefaultTimeout(10000);
  page.errors = [];
  page.on("pageerror", (e) => page.errors.push(`pageerror: ${e.message}`));
  page.on("console", (m) => {
    if (m.type() === "error" && !/Failed to load resource|net::ERR_FAILED|fonts\.g/.test(m.text())) page.errors.push(`console: ${m.text()}`);
  });
  page.on("dialog", (d) => d.accept());
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
  await page.route(/\.mp3(\?|$)/, (r) => r.fulfill({ status: 404, body: "" }));
  return page;
}

// The page's state as the list shows it: the current station, how many are visited.
const state = (page) => page.evaluate(() => {
  const li = [...document.querySelectorAll(".list li")];
  return {
    cur: li.findIndex((x) => x.classList.contains("cur")),
    visited: li.filter((x) => x.classList.contains("v")).length,
    count: document.getElementById("count").textContent.trim(),
    auto: document.getElementById("mode").getAttribute("aria-pressed") === "true"
  };
});

// Sound off (it is on by default), so auto mode moves on a timer rather than waiting for audio: the sound-mode
// pill is stepped round to 音 OFF.
const soundOff = (page) => page.evaluate(() => {
  const b = document.getElementById("sndMode");
  for (let i = 0; i < 4 && b.dataset.mode !== "off"; i++) b.click();
});

module.exports = { SKIP, serve, launch, DESK, PHONE, openPage, state, soundOff };
