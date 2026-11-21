# Deploying Train Explorer

Hosted on Cloudflare Pages at **https://train-melody-explorer.pages.dev/**. No build step: `public/` is served as-is.

```
public/
  index.html          <- https://train-melody-explorer.pages.dev/  (list of lines)
  yamanote-line/      <- https://train-melody-explorer.pages.dev/yamanote-line/
  <next-line>/        <- add more lines as folders here
  sitemap.xml, robots.txt, _headers, _redirects
```

## Pages project settings
Workers & Pages → Create → Pages → Connect to Git → `wiliwangka/train-melody-explorer`
- Project name: `train-melody-explorer`
- Production branch: `main`
- Framework preset: None, build command empty
- Build output directory: `public`

## Getting found on Google
1. Go to https://search.google.com/search-console → Add property → **URL prefix** → `https://train-melody-explorer.pages.dev/`.
2. Verify with the **HTML tag** method: copy the `<meta name="google-site-verification" ...>` tag
   into the `<head>` of `public/index.html`, merge, then press Verify.
3. Sitemaps → submit `sitemap.xml`.
4. URL inspection → paste `https://train-melody-explorer.pages.dev/yamanote-line/` → Request indexing.

## Adding another line
1. Add `public/<line-name>/` with its own `index.html` (relative paths only), including a
   `<title>`, `<meta name="description">` and `<link rel="canonical">` like the Yamanote page.
2. Add a link in `public/index.html` and a `<url>` in `public/sitemap.xml`.
3. Merge to `main`. Pages redeploys automatically.

Limits: 25 MiB per file, 20,000 files per deploy.
