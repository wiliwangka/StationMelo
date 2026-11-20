# Deploying to williamw.ca/trainexplorer

`williamw.ca` itself is a Framer site. The train sites are hosted on Cloudflare Pages,
and a small Cloudflare Worker sends only `williamw.ca/trainexplorer/*` to Pages.

```
public/                      <- Pages build output (served as-is, no build step)
  trainexplorer/
    index.html               <- list of lines
    yamanote-line/           <- williamw.ca/trainexplorer/yamanote-line/
    <next-line>/             <- add more lines as folders here
worker/                      <- the router Worker (worker.js + wrangler.toml)
```

## One-time setup (Cloudflare dashboard)

### 1. Create the Pages project
1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Authorize GitHub and pick `wiliwangka/train-melody-explorer` (private repos are fine).
3. Settings:
   - Project name: `train-melody-explorer` (if you use another name, edit `PAGES_ORIGIN` in `worker/worker.js`)
   - Production branch: `main`
   - Framework preset: **None**
   - Build command: *(leave empty)*
   - Build output directory: `public`
4. **Save and Deploy**. Check `https://train-melody-explorer.pages.dev/trainexplorer/yamanote-line/` works.

### 2. Proxy williamw.ca through Cloudflare (orange cloud)
Workers only run on proxied records.
1. Note your current settings first (screenshot the DNS page) so you can undo.
2. **SSL/TLS** → Overview → set mode to **Full** (not Flexible, which causes redirect loops with Framer).
3. **DNS** → Records → for the `williamw.ca` record(s) pointing at Framer (A / CNAME), click Edit → turn **Proxy status** on (orange cloud) → Save.
4. Open `https://williamw.ca/` and make sure the Framer site still loads.
   If it doesn't, switch the records back to **DNS only** (grey cloud) and tell Claude.

### 3. Create the router Worker
1. **Workers & Pages** → **Create** → **Worker** → name it `trainexplorer-router` → Deploy.
2. **Edit code** → replace everything with the contents of `worker/worker.js` → **Deploy**.
3. In the Worker → **Settings** → **Domains & Routes** → **Add** → **Route**:
   - Zone: `williamw.ca`
   - Route: `williamw.ca/trainexplorer*`
   - Failure mode: Fail open
4. Visit `https://williamw.ca/trainexplorer/yamanote-line/`.

(Alternative to step 3: `cd worker && npx wrangler deploy` does the same from a terminal.)

## Adding another line later
Add a folder `public/trainexplorer/<line-name>/` with its own `index.html` (relative paths only),
add a link in `public/trainexplorer/index.html`, merge to `main`. Pages redeploys automatically;
the Worker never needs to change.

Limits: Cloudflare Pages allows 25 MiB per file and 20,000 files per deploy.
