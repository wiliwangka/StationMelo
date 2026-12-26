# Archived line pages

Line pages taken off the live site but kept here so they can come back. Cloudflare Pages only serves `public/`,
so nothing in this folder is online.

| Page | Line | Archived | Old URL now goes to |
| --- | --- | --- | --- |
| `pages/tokyu-tamagawa-line/` | 東急多摩川線 (TM) | 2026-12-21 | /ikegami-line/ |
| `pages/kodomonokuni-line/` | 東急こどもの国線 (KD) | 2026-12-21 | /den-en-toshi-line/ |
| `pages/shin-yokohama-line/` | 東急新横浜線 (SH) | 2026-12-21 | /meguro-line/ |
| `pages/hokkaido-shinkansen/` | 北海道新幹線 | 2026-12-21 | /tohoku-shinkansen/ |

Each page's announcements are in `audio/announcements/<page>/`. Their melodies stayed in `public/audio/melodies/`
(other lines share them).

## Bringing a page back

1. `git mv archive/pages/<page> public/<page>` and `git mv archive/audio/announcements/<page> public/audio/announcements/<page>`.
2. Put its row back in `public/index.html` (and the group's count and the "N lines" footer/description), and its
   `<url>` in `public/sitemap.xml`.
3. Remove its lines from `public/_redirects`.
4. Give its key a page again in `public/shared/lines.js` (TM, KD, TSH in the "Pages added back" list; `SKHK.page`).
   For 北海道新幹線 also put it back in `public/shinkansen/index.html`.
5. In its `index.html`, replace the three Google Fonts `<link>`s with the two font lines of any page in `public/` (the
   `base` preload and `fonts.css`).
6. `node tools/build-network.js`, `python3 tools/build-fonts.py`, `python3 tools/bump.py`, then run the tests.
