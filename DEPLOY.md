# Deploying Train Explorer

Hosted on Cloudflare Pages at **https://train-melody-explorer.pages.dev/**. No build step: `public/` is served as-is.

```
public/
  index.html          <- https://train-melody-explorer.pages.dev/  (list of lines)
  shared/             <- code and data every line uses
    app.js, styles.css
    core.js           <- the rules app.js follows that don't touch the page (the track, auto mode, chips, numbers,
                         file names), loaded before app.js and unit tested on their own
    lines.js          <- transfer-line dictionary (colour, name, optional page link)
    scenery.js        <- map scenery for every line: landmarks (pictograms), coasts, lakes, rivers
  audio/              <- all the sound, in one place (see audio/README.md for swapping a file)
    melodies/         <- every departure melody, once (stations on any line share them): <mel>.mp3
    announcements/    <- one folder per line page: announcements/<line-name>/NN - <en>.mp3
  yamanote-line/      <- index.html, line.js (settings + stations)
  chuo-line/          <- same shape
  chuo-sobu-line/     <- same shape (JB, Mitaka–Chiba)
  tokaido-line/       <- same shape
  oedo-line/          <- same shape (E, Hikarigaoka–Tochōmae + loop, uses LINE.loopTo)
  fukutoshin-line/    <- same shape (F, Wakōshi–Shibuya)
  marunouchi-line/    <- same shape (M, Ogikubo–Ikebukuro + Hōnanchō branch, uses station `from`)
  tokaido-shinkansen/ sanyo-shinkansen/ tohoku-shinkansen/ hokkaido-shinkansen/
                      <- same shape (東海道新幹線 東京–新大阪, 山陽新幹線 新大阪–博多, 東北新幹線 東京–新青森, 北海道新幹線
                         新青森–新函館北斗; one line per page, `thru` dotted lines at 新大阪 / 新青森). 山形, 秋田, 上越, 北陸,
                         九州 and 西九州 were taken off by request (_redirects send their old URLs, and the old joined
                         tokaido-sanyo- / tohoku-hokkaido-shinkansen URLs, to one of these; shinkansen/index.html does the
                         same for old /shinkansen/?line= links).
                         Transfer panels label both just 新幹線 (app.js).
  toyoko-line/        <- same shape (東急東横線 TY01 渋谷 – TY21 横浜)
  keikyu-line/        <- same shape (京急本線 泉岳寺–横浜 + 空港線 branch from 京急蒲田 to 羽田空港, gaps in the KK numbers are the 大師線)
  keisei-line/        <- same shape (京成本線 京成上野–成田空港 + 押上線 branch from 青砥, uses station `from`)
  kyoto-karasuma-line/ <- same shape (京都市営地下鉄烏丸線 K01 国際会館 – K15 竹田)
  kyoto-tozai-line/   <- same shape (京都市営地下鉄東西線 T01 六地蔵 – T17 太秦天神川; not the Tokyo tozai-line/)
  kobe-seishin-yamate-line/ <- same shape (神戸市営地下鉄西神・山手線 S02 新神戸 – S17 西神中央)
  kobe-kaigan-line/   <- same shape (神戸市営地下鉄海岸線 K01 三宮・花時計前 – K10 新長田)
  yokohama-blue-line/ <- same shape (横浜市営地下鉄ブルーライン B01 湘南台 – B32 あざみ野)
  yokohama-green-line/ <- same shape (横浜市営地下鉄グリーンライン G01 中山 – G10 日吉)
  sendai-namboku-line/ <- same shape (仙台市地下鉄南北線 N01 泉中央 – N17 富沢; not the Tokyo namboku-line/)
  sendai-tozai-line/  <- same shape (仙台市地下鉄東西線 T01 八木山動物公園 – T13 荒井)
  fukuoka-kuko-line/  <- same shape (福岡市地下鉄空港線 K01 姪浜 – K13 福岡空港 + 箱崎線 branch from 中洲川端 to H07 貝塚)
  fukuoka-nanakuma-line/ <- same shape (福岡市地下鉄七隈線 N01 橋本 – N18 博多)
  nagoya-higashiyama-line/ nagoya-tsurumai-line/ nagoya-sakura-dori-line/
                      <- same shape (名古屋市営地下鉄 東山線 H, 鶴舞線 T, 桜通線 S)
  nagoya-meijo-line/  <- same shape (名古屋市営地下鉄名城線 M01 金山 – M28 西高蔵, a loop with a geo map like yamanote-line,
                         plus the 名港線 branch from 金山 and the 上飯田線 branch from 平安通)
  osaka-*-line/       <- same shape (大阪メトロ: 御堂筋 M, 谷町 T, 四つ橋 Y, 中央 C, 千日前 S, 堺筋 K,
                       長堀鶴見緑地 N, 今里筋 I; `n` is the real station number, e.g. M11 江坂)
  jr-osaka-loop-line/ <- same shape (JR大阪環状線 O01 大阪 – O19 福島, a loop with a geo map like yamanote-line)
  hankyu-kobe-line/   <- same shape (阪急神戸線 HK01 大阪梅田 – HK16 神戸三宮)
  kintetsu-nara-line/ <- same shape (近鉄奈良線 A03 大阪上本町 – A28 近鉄奈良)
  odakyu-odawara-line/ <- same shape (小田急小田原線 OH01 新宿 – OH47 小田原 + 江ノ島線 branch from 相模大野 to OE16 片瀬江ノ島)
  keio-line/          <- same shape (京王線 KO01 新宿 – KO34 京王八王子)
  seibu-ikebukuro-line/ <- same shape (西武池袋線 SI01 池袋 – SI31 吾野)
  tobu-tojo-line/     <- same shape (東武東上線 TJ01 池袋 – TJ39 寄居)
  den-en-toshi-line/  <- same shape (東急田園都市線 DT01 渋谷 – DT27 中央林間)
  saikyo-line/        <- same shape (JR 埼京線 JA08 大崎 – JA26 大宮)
  shonan-shinjuku-line/ <- same shape (湘南新宿ライン JS24 大宮 – JS09 大船 + 横須賀線 branch JS08 北鎌倉 – JS06 逗子, uses station `from`)
  hankyu-kyoto-line/ hankyu-takarazuka-line/ <- same shape (阪急京都線 HK01 大阪梅田 – HK86 京都河原町, 阪急宝塚線 HK01 – HK56 宝塚)
  ikegami-line/ tokyu-tamagawa-line/ kodomonokuni-line/ shin-yokohama-line/
                      <- same shape (東急池上線 IK, 多摩川線 TM, こどもの国線 KD, 新横浜線 日吉–SH01 新横浜)
  yui-rail/           <- same shape (ゆいレール 1 那覇空港 – 19 てだこ浦西)
  sapporo-namboku-line/ sapporo-tozai-line/ sapporo-toho-line/
                      <- same shape (札幌市営地下鉄 南北線 N01 麻生 – N16 真駒内, 東西線 T01 宮の沢 – T19 新さっぽろ,
                       東豊線 H01 栄町 – H14 福住; not the Tokyo / Sendai / Kyoto 南北線・東西線)
  joban-line/         <- same shape (JR 常磐線 JJ01 上野 – JJ10 取手 – 水戸 – いわき – 岩沼: 快速 JJ stops, 各停-only stops use `pre: "JL"`)
  utsunomiya-line/ takasaki-line/
                      <- same shape (JU01 東京 – JU07 大宮, then 宇都宮線 to 宇都宮 / 高崎線 to 高崎; stations past 大宮
                         have no number: `n: null`)
  musashino-line/     <- same shape (JR 武蔵野線 JM10 西船橋 – JM35 府中本町)
  tsukuba-express/    <- same shape (つくばエクスプレス TX01 秋葉原 – TX20 つくば)
  yurikamome/         <- same shape (ゆりかもめ U01 新橋 – U16 豊洲)
  rinkai-line/        <- same shape (りんかい線 R01 新木場 – R08 大崎)
  tokyo-monorail/     <- same shape (東京モノレール MO01 モノレール浜松町 – MO11 羽田空港第2ターミナル)
  inokashira-line/    <- same shape (京王井の頭線 IN01 渋谷 – IN17 吉祥寺)
  meguro-line/        <- same shape (東急目黒線 MG01 目黒 – MG13 日吉)
  oimachi-line/       <- same shape (東急大井町線 OM01 大井町 – OM16 溝の口; 二子新地 / 高津 use `pre: "DT"`)
  sitemap.xml, robots.txt, _headers, _redirects
tools/theme.py        <- re-tints the green theme for another line colour
tools/bump.py         <- raises the ?v= asset version on every page (after changing code or audio)
tools/coast.py        <- rebuilds the real coast and lake outlines in shared/scenery.js from OpenStreetMap data
tests/                <- checks for the data, the pages and the rules, and the pages in a browser (see Tests below)
.github/workflows/tests.yml <- runs tests/ on every pull request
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
1. Copy `public/chuo-line/` to `public/<line-name>/`.
2. In `line.js`: set `window.LINE` (code, name, `loop: true` only for loops, a unique `key`), the stations
   (`n, ja, en, code, lat, lon, mel, tr`), and display names for any new melodies in `window.MELODIES`.
   For a line that runs NE to SW, set `map.hAngle: 45` so the slanted phone labels cross the line (see tokaido-line).
3. Put new melody mp3s in `public/audio/melodies/` and announcements in
   `public/audio/announcements/<line-name>/NN - <en>.mp3`. Run `python3 tools/bump.py` to raise the `?v=NN`
   asset version in every page whenever audio is added, swapped, renamed or renumbered: app.js adds the same `?v=`
   to audio URLs, so browsers that cached an old copy (mp3s are cached for 7 days) fetch the new file. Missing files get `404.html` with a real 404 status.
4. In `index.html`: update the title, description, canonical URL, header texts, station counts and the
   ◀ / ▶ direction labels, then replace the `<style>` theme with the output of `python3 tools/theme.py <hue>`.
5. Add the line to `public/index.html` (one `<li>` row inside the right region `<details class="group">`, and bump that
   group's count), `public/sitemap.xml`, and give it `page: "../<line-name>/"` in
   `shared/lines.js` so other lines' transfer chips link to it.
   Transfer links open the other page at the same station, matched by name (`findStation` in `shared/lines.js`).
   If a transfer station has a different name on the new line (e.g. 浜松町 / 大門), add both names to
   `STATION_GROUPS` there.
6. Run the tests (below). They catch a missing file, a count left over from the copied page, a transfer listed on one
   side only, a chip that opens the wrong station, and the line missing from the home page or the sitemap.

Map options for long lines (`LINE.map`): `even: 0..1` spreads stations more evenly (schematic, hides the km scale);
`hGap` hides phone labels closer than that many units, keeping the stations with most transfers; a station's
`side: "l" | "r" | "t" | "b"` moves its desktop label.

Station number sign: it takes the line's own shape from its `kind` in `shared/lines.js` (a ring for the subways, as
Tokyo Metro and Toei draw them, a rounded square for JR and the private railways); `LINE.badge: "ring" | "jr" | "fill"`
overrides it for one page.

Per station: `old: "<file>"` adds a former melody. The page defaults to whichever of `mel` / `old` is more unique
(used by fewer stations on the line), and a ⇄ 別メロ button in the header plays the other one, and `ann: false` marks a station with no announcement recording.
Where `mel` / `old` are two directions rather than current / former (Tokyo Metro lines), set
`LINE.melTags: ["<mel tag> ", "<old tag> "]` so the melody label reads e.g. "▶ " / "◀ " (Tōzai) instead of "現行 " / "旧 ".

"6"-shaped lines (opt-in, used by 大江戸線): list the stations in riding order and set `LINE.loopTo` to the index of the
junction station; the last station is then also joined back to it (新宿 → 都庁前). Loop labels point away from the
loop; `LINE.map.rot` fixes the desktop turn in degrees, and a station's `hSide` moves its phone label.
North stays roughly up: when the desktop turn would point north more than 105° away from up (a line that heads
north), the map is turned round so the last station is on top, station `side`s are mirrored to match, and the phone
snake starts from the last station. `LINE.map.flip: true / false` overrides that choice.
A station's `back: "<file>"` is the melody for the ◀ direction (Toei lines play one tune per direction).

Map scenery: `shared/scenery.js` holds one set of landmarks (`icons`: lat, lon, pictogram, name, rank), the coast
(`sea`), lakes and sea names (`water`) and `rivers` for the whole country. Landmarks and parks are a pictogram and a
name only (no area round them). The coast and the lakes are real outlines from OpenStreetMap (via Overture Maps), drawn
with straight edges like a city map; to refresh them run `pip install shapely pyarrow && python3 tools/coast.py`
(maps that draw them credit © OpenStreetMap in the corner, as its licence asks). Every map draws what falls in its view (app.js
`buildSceneAreas` / `placeScene`), at most 5 items per map (`SC_MAX`; the sea counts as one), the most famous and nearest the line first: rank 1 always, rank 2 from ~4 map units per km, rank 3 from ~12; pictograms and
names that would cover a station, its name or the track are left out. On maps with `even` spacing the scenery moves
with the nearby stations; `map.sceneWarp: 0` turns that off (for maps with few, far-apart stations). To add a
landmark, add a row to `icons` (pictograms: `ICONS` in app.js). Drawn once per map build, never per frame.

Through-running (直通) past an end: give the end station `thru: ["<key>", …]` (keys from `shared/lines.js`). The map
draws a dotted line past that end in each line's colour with a tag naming the line it carries on onto, linked to its
page at the same station when it has one (desktop: the line keeps room for it; phones: the tag sits in the snake's lane).

Branches (opt-in, used by 丸ノ内線): list the main line first, then each branch in riding order; the branch's first
station gets `from: <index of its junction>`. The map draws a "Y", ◀ / ▶ follow the track, and auto mode rides by
station number to an end, then jumps to the next station it hasn't been to, until it has been to every station (it
never rides back through stations it has already been to). A station's `pre` replaces the line code on its number
(Mb03), and on ordinary (non-loop) lines `hSide: "t" | "b"` pins a slanted phone label above / below the line.
Give the branch's first station `leg: "<name>"` (江ノ島線): at the end of the line the dimmed 次の駅 then reads
"<name>へ" while that branch has a station not yet visited, and one tap goes to its first station (支線へ without one).

Limits: 25 MiB per file, 20,000 files per deploy.

## Tests

`tests/` checks the site before it goes live. GitHub runs them on every pull request and on main
(`.github/workflows/tests.yml`): a red ✗ on a pull request means one of them failed, and its message says what and
where (e.g. `tokyo-monorail 天空橋 → KKA (keikyu-line): …`). Cloudflare doesn't run them; they live in `tests/` so
its build never installs anything.

To run them on a computer with Node 20 or newer:

```
cd tests
npm ci                              # once: installs Playwright
npx playwright install chromium     # once: the browser the page tests open
npm test                            # everything, about a minute
npm run test:fast                   # only the checks that need no browser, about a second
```

- `data.test.js`: every `line.js`: the fields a page reads, coordinates, station numbers, that each melody and
  announcement file exists in `audio/`, that every transfer chip and through-running line opens the other page at the
  right station, and that transfers are listed on both sides (the few one-way ones are in `ONE_WAY`, with the reason).
  It also keeps `audio/` tidy: no sound file outside it, an announcement folder only for a line page, files named the
  way the pages look for them; and it lists the files no station plays (a note, not a failure).
- `pages.test.js`: every line page has the elements app.js needs and loads lines.js, line.js, core.js, scenery.js and app.js in
  that order on one `?v=` version; the station counts in its texts, the home page rows and region counts, sitemap.xml
  and _redirects match the lines.
- `core.test.js`: the rules in `shared/core.js` (the track, ◀ / ▶ at junctions, auto mode, chips, station numbers,
  file names, the scale bar) and `findStation`, then auto mode on every line from every station.
- `browser.test.js`: every page and every station in Chromium, desktop and phone, without a script error; transfer
  links, the keys, auto mode, and the files the melody / announcement buttons ask for, on the real pages.
- `perf.test.js`: speed guards from the lag fix (v=106): a page sitting still paints nothing, a swipe on a phone
  restyles only a few elements, and a station change forces no layout.

## One line per page

Each page shows one line. Stations that belong to another line (where trains only run through) are left off; the
end station instead gets `thru: [keys]`, which draws a dotted line past that end, labelled with the line the trains
carry on onto. A line that branches off mid-way is a transfer chip on the station where it branches.
