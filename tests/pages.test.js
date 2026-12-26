"use strict";
// The HTML around the data: every line page has the elements and scripts app.js needs, in the right order and on
// one asset version; the counts and links in the pages, the home page, the sitemap and the redirects agree with
// the line data.
const { describe, test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const site = require("./lib/site");
const Core = require("../public/shared/core.js");

const SITE = "https://stationmelo.pages.dev/";
const dirs = site.lineDirs();
const app = site.read("shared/app.js");
const ids = (html) => [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
const attrs = (html, re) => [...html.matchAll(re)].map((m) => m[1]);

describe("shared scripts and styles", () => {
  for (const f of ["shared/core.js", "shared/app.js", "shared/lines.js"]) {
    test(`${f} is valid JavaScript`, () => {
      assert.doesNotThrow(() => new vm.Script(site.read(f), { filename: f }));
    });
  }

  // Perf guard: these custom properties are set on many elements on every frame (the phone swipe).
  // If they inherited, every change would restyle the whole page under them (the lag fixed in v=106).
  test("the animated custom properties don't inherit", () => {
    const css = site.read("shared/styles.css");
    for (const p of ["--t", "--i", "--k"]) {
      const m = css.match(new RegExp(`@property\\s+${p}\\s*\\{([^}]*)\\}`));
      assert.ok(m, `styles.css has no @property ${p}`);
      assert.match(m[1], /inherits:\s*false/, `@property ${p} must have inherits: false`);
    }
  });
});

describe("site icon", () => {
  const icons = ["favicon.ico", "favicon.svg", "apple-touch-icon.png"];

  test("the icon files are there", () => {
    for (const f of icons) assert.ok(fs.statSync(path.join(__dirname, "../public", f)).size > 0, f);
  });

  test("every page links to them", () => {
    for (const page of ["index.html", "404.html", ...dirs.map((d) => `${d}/index.html`)]) {
      const html = site.read(page);
      for (const f of icons) assert.ok(html.includes(`href="/${f}"`), `${page} has no link to /${f}`);
    }
  });
});

// The text font comes with the site (tools/build-fonts.py), so it looks the same on every device.
describe("fonts", () => {
  const css = site.read("shared/fonts.css");
  const faces = [...css.matchAll(/font-family:"([^"]+)".*?url\((fonts\/[^)]+)\).*?unicode-range:([^}]+)\}/g)]
    .map(([, family, file, r]) => ({ family, file, ranges: r.split(",").map((x) => x.slice(2).split("-").map((h) => parseInt(h, 16))) }));
  const jp = faces.filter((f) => f.family === "Noto Sans JP");
  const has = (list, c) => list.some((f) => f.ranges.some(([a, b = a]) => c >= a && c <= b));

  test("fonts.css and the font files match", () => {
    const listed = faces.map((f) => path.basename(f.file)).sort();
    const there = fs.readdirSync(path.join(__dirname, "../public/shared/fonts")).filter((f) => f.endsWith(".woff2")).sort();
    assert.deepEqual(listed, there, "run python3 tools/build-fonts.py");
  });

  test("every page uses them, and no font from another site", () => {
    const base = faces.find((f) => f.file.startsWith("fonts/base.")).file;
    for (const page of ["index.html", "404.html", ...dirs.map((d) => `${d}/index.html`)]) {
      const html = site.read(page);
      assert.match(html, /<link rel="stylesheet" href="[./]*shared\/fonts\.css\?v=\d+">/, `${page} doesn't load shared/fonts.css`);
      assert.ok(html.includes(`shared/${base}" as="font"`), `${page} preloads another file than shared/${base}: copy the line from public/index.html, or run tools/build-fonts.py`);
      assert.doesNotMatch(html, /fonts\.googleapis\.com/, `${page} still asks Google for a font`);
    }
  });

  test("the font has every character of every station, line and melody name", (t) => {
    const small = jp.filter((f) => !f.file.startsWith("fonts/all-"));
    const slow = new Set(), missing = new Set();
    const lines = dirs.map((dir) => { const { STATIONS, LINE, MELODIES } = site.loadLine(dir); return [STATIONS, LINE, MELODIES]; });
    for (const c of new Set(JSON.stringify([lines, site.shared.LINES]))) {
      const cp = c.codePointAt(0);
      if (!has(jp, cp)) missing.add(c); else if (!has(small, cp)) slow.add(c);
    }
    assert.deepEqual([...missing], [], "not in Noto Sans JP");
    if (slow.size) t.diagnostic(`${[...slow].join("")} load from the big backup files: python3 tools/build-fonts.py makes them quick`);
  });
});

describe("line pages", () => {
  const need = [...new Set([...app.matchAll(/\$\("([\w-]+)"\)/g)].map((m) => m[1]))];
  const optional = new Set(["era"]); // app.js checks for these before using them
  const versions = new Map();

  for (const dir of dirs) {
    test(dir, () => {
      const html = site.read(`${dir}/index.html`), { STATIONS, LINE } = site.loadLine(dir);
      assert.match(html, /^<!doctype html>\s*<html lang="ja">/i, "doctype and lang");
      assert.match(html, /<meta name="viewport" content="[^"]*width=device-width/, "viewport");
      assert.match(html, /<title>[^<]+<\/title>/, "title");
      assert.match(html, /<meta name="description" content="[^"]{40,}">/, "description");
      assert.match(html, new RegExp(`<link rel="canonical" href="${SITE}${dir}/">`), "canonical URL");
      const og = html.match(/<meta property="og:url" content="([^"]+)">/);
      if (og) assert.equal(og[1], `${SITE}${dir}/`, "og:url");

      // every element app.js looks up, each id once
      const have = ids(html);
      assert.deepEqual(have.filter((x, i) => have.indexOf(x) !== i), [], "ids used twice");
      for (const id of need) if (!optional.has(id)) assert.ok(have.includes(id), `no element with id="${id}" (app.js needs it)`);
      if (STATIONS.some(Core.melodies(STATIONS, LINE, site.shared.OPERATORS || {}).hasOld)) assert.ok(have.includes("era"), "stations have former melodies (old) but there is no ⇄ button (#era)");

      // the stylesheet, then lines.js, line.js, core.js and app.js, in that order, on one version
      const css = attrs(html, /<link rel="stylesheet" href="([^"]+)"/g).filter((h) => !h.startsWith("http"));
      const js = attrs(html, /<script src="([^"]+)"/g);
      const v = (css[0] || "").split("?v=")[1];
      assert.match(v || "", /^\d+$/, "styles.css has a ?v= version");
      assert.deepEqual(css, [`../shared/fonts.css?v=${v}`, `../shared/styles.css?v=${v}`], "stylesheets");
      assert.deepEqual(js, ["lines.js", "line.js", "core.js", "scenery.js", "app.js"].map((f) => `${f === "line.js" ? "" : "../shared/"}${f}?v=${v}`), "scripts");
      versions.set(dir, v);

      // station counts in the texts
      const counts = [...html.matchAll(/all (\d+) (?:[^"<.]* )?stations|(\d+)駅/g)].map((m) => +(m[1] || m[2]));
      assert.ok(counts.length >= 2, "the description and header give the number of stations");
      for (const n of counts) assert.equal(n, STATIONS.length, `the page says ${n} stations, line.js has ${STATIONS.length}`);
      assert.ok(html.includes(`<h1>${LINE.ja}</h1>`) || html.includes(LINE.ja), "the line's name");
    });
  }

  test("every page is on the same asset version", () => {
    const vs = new Set(versions.values());
    assert.equal(vs.size, 1, `versions in use: ${[...vs].join(", ")}; bump them together`);
  });
});

describe("home page", () => {
  const html = site.read("index.html");
  const rows = [...html.matchAll(/<li><a class="line" href="([^"]+)"[^>]*>[\s\S]*?<span class="meta">(\d+) stations/g)].map((m) => ({ href: m[1], n: +m[2] }));

  const hero = html.match(/<a class="hero" href="([^"]+)"[\s\S]*?<span class="meta">(\d+) stations/);

  test("lists every line page once in the regions (山手線 also as the Start here card)", () => {
    assert.ok(hero, "the Start here card");
    const hrefs = rows.map((r) => r.href);
    assert.deepEqual(hrefs.filter((h, i) => hrefs.indexOf(h) !== i), [], "listed twice");
    assert.deepEqual([...hrefs].sort(), dirs.map((d) => `${d}/`), "rows vs line pages");
    const jr = html.match(/<details class="group" id="tokyo-jr"[\s\S]*?<\/details>/)[0];
    assert.ok(jr.includes(`href="${hero[1]}"`), "the Start here line is listed under 東京 · JR too");
  });

  test("station counts match the line data", () => {
    for (const r of rows) {
      const n = site.loadLine(r.href.replace(/\/$/, "")).STATIONS.length;
      assert.equal(r.n, n, `${r.href}: the home page says ${r.n} stations, line.js has ${n}`);
    }
    assert.equal(+hero[2], site.loadLine(hero[1].replace(/\/$/, "")).STATIONS.length, "the Start here station count");
  });

  test("each region's count is its number of lines", () => {
    const groups = [...html.matchAll(/<details class="group" id="([^"]+)"[^>]*>([\s\S]*?)<\/details>/g)];
    assert.ok(groups.length > 0);
    for (const [, id, body] of groups) {
      const n = +(body.match(/<span class="n">(\d+)<\/span>/) || [])[1];
      const li = (body.match(/<li>/g) || []).length;
      assert.equal(n, li, `region ${id} says ${n} lines and lists ${li}`);
      assert.ok(html.includes(`href="#${id}"`), `region ${id} is in the jump links`);
    }
  });
});

describe("site files", () => {
  test("sitemap.xml lists the home page and every line page, once", () => {
    const locs = attrs(site.read("sitemap.xml"), /<loc>([^<]+)<\/loc>/g);
    assert.deepEqual(locs.filter((l, i) => locs.indexOf(l) !== i), [], "listed twice");
    assert.deepEqual([...locs].sort(), [SITE, ...dirs.map((d) => `${SITE}${d}/`)].sort());
  });

  test("robots.txt points to the sitemap", () => {
    assert.match(site.read("robots.txt"), new RegExp(`Sitemap: ${SITE}sitemap.xml`));
  });

  test("_redirects only send old addresses to pages that exist", () => {
    const rules = site.read("_redirects").split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#"));
    assert.ok(rules.length > 0);
    for (const rule of rules) {
      const [from, to, code] = rule.split(/\s+/);
      assert.ok(["301", "302", "308"].includes(code), `${rule}: status`);
      const src = from.replace(/\/\*$/, "").replace(/^\//, "");
      assert.ok(!src || !site.exists(`${src}/index.html`), `${rule}: ${from} is a page that exists (the redirect hides it)`);
      const dst = to.replace(/:splat$/, "").replace(/^\//, "").replace(/\/$/, "");
      assert.ok(dst === "" || site.exists(`${dst}/index.html`), `${rule}: ${to} doesn't exist`);
    }
  });

  test("old /shinkansen/?line= links go to pages that exist", () => {
    const html = site.read("shinkansen/index.html");
    const targets = new Set(attrs(html, /"\.\.\/([a-z-]+)\/"/g));
    assert.ok(targets.size > 0);
    for (const t of targets) assert.ok(dirs.includes(t), `shinkansen/index.html sends to ../${t}/`);
  });

  test("a missing page gets 404.html", () => {
    assert.ok(site.exists("404.html"));
  });
});
