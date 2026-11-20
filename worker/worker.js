// Serves williamw.ca/trainexplorer/* from the Cloudflare Pages project.
// Every other path on williamw.ca falls through to the Framer site untouched.
const PAGES_ORIGIN = "https://train-melody-explorer.pages.dev"; // change if the Pages project has another name
const PREFIX = "/trainexplorer";

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const p = url.pathname;

    // The route pattern also matches e.g. /trainexplorerfoo; send those to the normal site.
    if (p !== PREFIX && !p.startsWith(PREFIX + "/")) return fetch(request);

    const target = new URL(p + url.search, PAGES_ORIGIN);
    const upstream = await fetch(new Request(target, request), { redirect: "manual" });

    // Pages adds trailing slashes with a redirect; keep the visitor on williamw.ca.
    const loc = upstream.headers.get("Location");
    if (loc) {
      const fixed = new URL(loc, target);
      if (fixed.origin === PAGES_ORIGIN) {
        const headers = new Headers(upstream.headers);
        headers.set("Location", fixed.pathname + fixed.search);
        return new Response(upstream.body, { status: upstream.status, headers });
      }
    }
    return upstream;
  },
};
