# Deploying Train Explorer

Hosted on Cloudflare Pages at **https://train-melody-explorer.pages.dev/**. No build step: `public/` is served as-is.

```
public/
  index.html          <- https://train-melody-explorer.pages.dev/  (list of lines)
  shared/             <- code and data every line uses
    app.js, styles.css
    lines.js          <- transfer-line dictionary (colour, name, optional page link)
    melodies/         <- every departure melody, once (stations on any line share them)
  yamanote-line/      <- index.html, line.js (settings + stations), train announcement/
  chuo-line/          <- same shape
  chuo-sobu-line/     <- same shape (JB, Mitaka–Chiba)
  tokaido-line/       <- same shape
  oedo-line/          <- same shape (E, Hikarigaoka–Tochōmae + loop, uses LINE.loopTo)
  fukutoshin-line/    <- same shape (F, Wakōshi–Shibuya)
  marunouchi-line/    <- same shape (M, Ogikubo–Ikebukuro + Hōnanchō branch, uses station `from`)
  tokaido-sanyo-shinkansen/ <- same shape (Tokyo–Hakata through page, uses station `back` for 上り melodies)
  tohoku-hokkaido-shinkansen/ <- same shape (東京–新青森–新函館北斗, one through page)
  joetsu-shinkansen/  <- same shape (上越新幹線, Tokyo–Niigata + ガーラ湯沢 branch, uses station `from`)
  akita-shinkansen/   <- same shape (秋田新幹線 こまち, Tokyo–Akita)
  hokuriku-shinkansen/ <- same shape (Tokyo–Tsuruga, Takasaki uses `back` for its 上り melody)
  toyoko-line/        <- same shape (東急東横線 渋谷–横浜 + みなとみらい線 to 元町・中華街, MM stations use `pre`)
  keikyu-line/        <- same shape (京急本線 泉岳寺–浦賀, gaps in the KK numbers are the 空港線 / 大師線 / 逗子線)
  enoden/             <- same shape (江ノ電 EN01 藤沢 – EN15 鎌倉)
  keisei-line/        <- same shape (京成本線 京成上野–成田空港 + 押上線 branch from 青砥, uses station `from`)
  kyoto-karasuma-line/ <- same shape (京都市営地下鉄烏丸線 K01 国際会館 – K15 竹田)
  kyoto-tozai-line/   <- same shape (京都市営地下鉄東西線 T01 六地蔵 – T17 太秦天神川; not the Tokyo tozai-line/)
  kobe-seishin-yamate-line/ <- same shape (神戸市営地下鉄 北神線 + 西神・山手線 through page, S01 谷上 – S17 西神中央)
  kobe-kaigan-line/   <- same shape (神戸市営地下鉄海岸線 K01 三宮・花時計前 – K10 新長田)
  yokohama-blue-line/ <- same shape (横浜市営地下鉄ブルーライン B01 湘南台 – B32 あざみ野)
  yokohama-green-line/ <- same shape (横浜市営地下鉄グリーンライン G01 中山 – G10 日吉)
  sendai-namboku-line/ <- same shape (仙台市地下鉄南北線 N01 泉中央 – N17 富沢; not the Tokyo namboku-line/)
  sendai-tozai-line/  <- same shape (仙台市地下鉄東西線 T01 八木山動物公園 – T13 荒井)
  fukuoka-kuko-line/  <- same shape (福岡市地下鉄空港線 K01 姪浜 – K13 福岡空港)
  fukuoka-hakozaki-line/ <- same shape (福岡市地下鉄箱崎線 H01 中洲川端 – H07 貝塚)
  fukuoka-nanakuma-line/ <- same shape (福岡市地下鉄七隈線 N01 橋本 – N18 博多)
  nagoya-higashiyama-line/ nagoya-meiko-line/ nagoya-tsurumai-line/ nagoya-sakura-dori-line/ nagoya-kamiiida-line/
                      <- same shape (名古屋市営地下鉄 東山線 H, 名港線 E, 鶴舞線 T, 桜通線 S, 上飯田線 K)
  nagoya-meijo-line/  <- same shape (名古屋市営地下鉄名城線 M01 金山 – M28 西高蔵, a loop with a geo map like yamanote-line)
  osaka-*-line/, osaka-new-tram/ <- same shape (大阪メトロ: 御堂筋 M, 谷町 T, 四つ橋 Y, 中央 C, 千日前 S, 堺筋 K,
                       長堀鶴見緑地 N, 今里筋 I, ニュートラム P; `n` is the real station number, e.g. M11 江坂)
  jr-osaka-loop-line/ <- same shape (JR大阪環状線 O01 大阪 – O19 福島, a loop with a geo map like yamanote-line)
  jr-kyoto-kobe-line/ <- same shape (JR京都線・神戸線 A31 京都 – A47 大阪 – A85 姫路, one through page)
  hankyu-kobe-line/ hankyu-kyoto-line/ <- same shape (阪急神戸線 HK01 大阪梅田 – HK16 神戸三宮; 京都線 HK01 大阪梅田,
                       HK03 十三, HK61 南方 – HK86 京都河原町)
  keihan-main-line/   <- same shape (京阪本線 KH01 淀屋橋 – KH40 三条 + 鴨東線 to KH42 出町柳)
  kintetsu-nara-line/ <- same shape (近鉄難波線 + 奈良線 A01 大阪難波 – A28 近鉄奈良)
  nankai-main-line/   <- same shape (南海本線 NK01 難波 – NK45 和歌山市; gaps are 高野線-only and 空港線 stations)
  odakyu-odawara-line/ <- same shape (小田急小田原線 OH01 新宿 – OH47 小田原)
  keio-line/          <- same shape (京王線 KO01 新宿 – KO34 京王八王子 + 高尾線 branch to KO53 高尾山口, uses station `from`)
  seibu-ikebukuro-line/ <- same shape (西武池袋線 SI01 池袋 – SI31 吾野 + 西武秩父線 to SI36 西武秩父, one through page)
  tobu-tojo-line/     <- same shape (東武東上線 TJ01 池袋 – TJ39 寄居)
  den-en-toshi-line/  <- same shape (東急田園都市線 DT01 渋谷 – DT27 中央林間)
  saikyo-line/        <- same shape (JR 埼京線 JA08 大崎 – JA26 大宮)
  hakone-tozan-line/  <- same shape (箱根登山鉄道 OH47 小田原 – OH57 強羅)
  sapporo-namboku-line/ sapporo-tozai-line/ sapporo-toho-line/
                      <- same shape (札幌市営地下鉄 南北線 N01 麻生 – N16 真駒内, 東西線 T01 宮の沢 – T19 新さっぽろ,
                       東豊線 H01 栄町 – H14 福住; not the Tokyo / Sendai / Kyoto 南北線・東西線)
  kagoshima-line/     <- same shape (JR九州 鹿児島本線 JA31 門司港 – JA00 博多 – JB28 荒尾 – 熊本 – 八代, 82 stations;
                         stations south of 荒尾 have no number: `n: null`)
  kagoshima-line-south/ <- same shape (鹿児島本線 southern section 川内 – 鹿児島中央 – 鹿児島, unnumbered)
  joban-line/         <- same shape (JR 常磐線 品川 – JJ01 上野 – JJ10 取手: 快速 JJ stops, 各停-only stops use `pre: "JL"`,
                         品川–東京 (上野東京ライン) use `pre: "JT"`)
  utsunomiya-takasaki-line/ <- same shape (JU01 東京 – JU07 大宮, then 宇都宮線 to 宇都宮 and the 高崎線 branch (`from`)
                         to 高崎; stations past 大宮 have no number: `n: null`)
  musashino-line/     <- same shape (JR 武蔵野線 JM10 西船橋 – JM35 府中本町)
  nambu-line/         <- same shape (JR 南武線 JN01 川崎 – JN26 立川)
  yokohama-line/      <- same shape (JR 横浜線 JH13 東神奈川 – JH32 八王子)
  sotetsu-line/       <- same shape (相鉄本線 SO01 横浜 – SO18 海老名 + いずみ野線 SO31–SO37 and 新横浜線 SO51–SO52 branches)
  tsukuba-express/    <- same shape (つくばエクスプレス TX01 秋葉原 – TX20 つくば)
  yurikamome/         <- same shape (ゆりかもめ U01 新橋 – U16 豊洲)
  rinkai-line/        <- same shape (りんかい線 R01 新木場 – R08 大崎)
  tokyo-monorail/     <- same shape (東京モノレール MO01 モノレール浜松町 – MO11 羽田空港第2ターミナル)
  toden-arakawa-line/ <- same shape (都電荒川線 SA01 三ノ輪橋 – SA30 早稲田)
  inokashira-line/    <- same shape (京王井の頭線 IN01 渋谷 – IN17 吉祥寺)
  meguro-line/        <- same shape (東急目黒線 MG01 目黒 – MG13 日吉 + 東急新横浜線 SH01 新綱島 – SH02 新横浜, `pre: "SH"`)
  oimachi-line/       <- same shape (東急大井町線 OM01 大井町 – OM16 溝の口; 二子新地 / 高津 use `pre: "DT"`)
  ome-line/           <- same shape (JR 青梅線 JC19 立川 – JC74 奥多摩 + 五日市線 branch JC81 熊川 – JC86 武蔵五日市 from 拝島 (`from`))
  hachiko-line/       <- same shape (JR 八高線 八王子 – 拝島 – 高麗川 – 高崎, unnumbered: `n: null`)
  kawagoe-line/       <- same shape (JR 川越線 大宮 (`pre: "JA"`) – 川越 – 高麗川, the rest unnumbered)
  tsurumi-line/       <- same shape (JR 鶴見線 JI01 鶴見 – JI10 扇町 + JI51–JI52 海芝浦 from 浅野 and JI61 大川 from 安善)
  sagami-line/        <- same shape (JR 相模線 茅ケ崎 – 橋本, unnumbered)
  nippori-toneri-liner/ <- same shape (日暮里・舎人ライナー NT01 日暮里 – NT13 見沼代親水公園)
  ikegami-line/       <- same shape (東急池上線 IK01 五反田 – IK15 蒲田)
  tokyu-tamagawa-line/ <- same shape (東急多摩川線 TM01 多摩川 – TM07 蒲田)
  setagaya-line/      <- same shape (東急世田谷線 SG01 三軒茶屋 – SG10 下高井戸)
  kodomonokuni-line/  <- same shape (東急こどもの国線 KD01 長津田 – KD03 こどもの国)
  odakyu-enoshima-line/ <- same shape (小田急江ノ島線 OH28 相模大野 (`pre: "OH"`) – OE16 片瀬江ノ島)
  odakyu-tama-line/   <- same shape (小田急多摩線 OH23 新百合ヶ丘 (`pre: "OH"`) – OT07 唐木田)
  keio-sagamihara-line/ <- same shape (京王相模原線 KO18 調布 – KO35 京王多摩川 … KO45 橋本)
  seibu-shinjuku-line/ <- same shape (西武新宿線 SS01 西武新宿 – SS29 本川越 + 拝島線 SS30–SS36 from 小平)
  seibu-kokubunji-line/ <- same shape (西武国分寺線 SK01 国分寺 – SK05 東村山)
  seibu-tamako-line/  <- same shape (西武多摩湖線 ST01 国分寺 – ST07 多摩湖)
  seibu-tamagawa-line/ <- same shape (西武多摩川線 SW01 武蔵境 – SW06 是政)
  tobu-skytree-line/  <- same shape (東武スカイツリーライン TS01 浅草 – TS30 東武動物公園 + TS03 押上 and 亀戸線 TS41–TS44 from 曳舟, 大師線 TS51 from 西新井)
  tobu-urban-park-line/ <- same shape (東武アーバンパークライン TD01 大宮 – TD35 船橋)
  tobu-ogose-line/    <- same shape (東武越生線 TJ26 坂戸 – TJ47 越生)
  keisei-chiba-line/  <- same shape (京成千葉線 KS26 京成津田沼 – KS60 千葉中央 + 千原線 to KS65 ちはら台)
  keisei-kanamachi-line/ <- same shape (京成金町線 KS10 京成高砂 – KS51 京成金町)
  keisei-matsudo-line/ <- same shape (京成松戸線 (ex-新京成) KS26 京成津田沼 – KS66 … KS88 松戸)
  hokuso-line/        <- same shape (北総線 KS10 京成高砂 – HS14 印旛日本医大 + 成田スカイアクセス線 KS43 成田湯川 – KS42 成田空港, per-station `pre`)
  keikyu-airport-line/ <- same shape (京急空港線 KK11 京急蒲田 – KK17 羽田空港第1・第2ターミナル)
  keikyu-daishi-line/ <- same shape (京急大師線 KK20 京急川崎 – KK26 小島新田)
  keikyu-zushi-line/  <- same shape (京急逗子線 KK50 金沢八景 – KK53 逗子・葉山)
  keikyu-kurihama-line/ <- same shape (京急久里浜線 KK61 堀ノ内 – KK72 三崎口)
  tama-monorail/      <- same shape (多摩モノレール TT01 多摩センター – TT19 上北台)
  saitama-railway/    <- same shape (埼玉高速鉄道線 SR19 赤羽岩淵 – SR26 浦和美園)
  toyo-rapid-line/    <- same shape (東葉高速線 TR01 西船橋 – TR09 東葉勝田台)
  kanazawa-seaside-line/ <- same shape (金沢シーサイドライン SL01 新杉田 – SL14 金沢八景)
  new-shuttle/        <- same shape (ニューシャトル NS01 大宮 – NS13 内宿)
  meitetsu-nagoya-line/ <- same shape (名鉄名古屋本線 NH01 豊橋 – NH36 名鉄名古屋 – NH60 名鉄岐阜)
  kintetsu-nagoya-line/ <- same shape (近鉄名古屋線 E01 近鉄名古屋 – E43 桃園 – E61 伊勢中川; 伊勢中川 is 61 on every line)
  chuo-main-line-nagoya/ <- same shape (JR東海 中央本線 CF00 名古屋 – CF19 中津川; not the Tokyo chuo-line/)
  hakodate-line/      <- same shape (JR北海道 函館本線 S15 小樽 – 01 札幌 – A28 旭川; 札幌 uses `pre: ""` for its bare "01")
  sanyo-line-okayama-hiroshima/ <- same shape (JR西日本 山陽本線 W01 岡山 – W14 福山 – X18 尾道 – G17 糸崎 – G01 広島,
                       per-station `pre`, announcements in ride order)
  hiroden-miyajima-line/ <- same shape (広島電鉄 2号線: 本線 M01 広島駅 (駅前大橋ルート, 2025) – M18 広電西広島 + 宮島線 – M38 広電宮島口)
  sapporo-streetcar/  <- same shape (札幌市電 SC01 西4丁目 – SC24 狸小路, a loop with a geo map like yamanote-line)
  yui-rail/           <- same shape (沖縄都市モノレール ゆいレール 1 那覇空港 – 19 てだこ浦西; no letter, so LINE.code is "")
  kinokuni-line/      <- same shape (JR西日本 紀勢本線 きのくに線 和歌山–白浜–串本–紀伊勝浦–新宮, the 特急くろしお coast; unnumbered)
  sanin-line-kyoto/   <- same shape (JR 嵯峨野線 E01 京都 – E16 園部, then 山陰本線 (unnumbered) via 福知山 to 城崎温泉)
  kyoto-tango-railway/ <- same shape (京都丹後鉄道: 宮福線 福知山–宮津 + 宮豊線 天橋立–豊岡, 宮舞線 to 西舞鶴 as a `from` branch)
  randen/             <- same shape (嵐電 嵐山本線 A1 四条大宮 – A13 嵐山 + 北野線 B1–B9 from 帷子ノ辻, `pre: "B"`)
  eizan-line/         <- same shape (叡山電車 E01 出町柳 – E06 宝ケ池 – 鞍馬線 E17 鞍馬 + E07–E08 八瀬比叡山口 branch)
  sagano-scenic-railway/ <- same shape (嵯峨野観光鉄道 トロッコ列車, トロッコ嵯峨 – トロッコ亀岡, 4 stations)
  hankyu-arashiyama-line/ <- same shape (阪急嵐山線 HK81 桂 – HK98 嵐山)
  nankai-koya-line/   <- same shape (南海高野線 NK01 なんば – NK06 岸里玉出 – NK51 帝塚山 … NK86 極楽橋)
  sitemap.xml, robots.txt, _headers, _redirects
tools/theme.py        <- re-tints the green theme for another line colour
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
3. Put new melody mp3s in `public/shared/melodies/` and announcements in
   `public/<line-name>/train announcement/NN - <en>.mp3`. Bump the `?v=NN` asset version in every page
   whenever audio is added, renamed or renumbered: app.js adds the same `?v=` to audio URLs, so browsers that cached
   an old copy (mp3s are cached for 7 days) fetch the new file. Missing files get `404.html` with a real 404 status.
4. In `index.html`: update the title, description, canonical URL, header texts, station counts and the
   ◀ / ▶ direction labels, then replace the `<style>` theme with the output of `python3 tools/theme.py <hue>`.
5. Add the line to `public/index.html`, `public/sitemap.xml`, and give it `page: "../<line-name>/"` in
   `shared/lines.js` so other lines' transfer chips link to it.
   Transfer links open the other page at the same station, matched by name (`findStation` in `shared/lines.js`).
   If a transfer station has a different name on the new line (e.g. 浜松町 / 大門), add both names to
   `STATION_GROUPS` there.

Map options for long lines (`LINE.map`): `even: 0..1` spreads stations more evenly (schematic, hides the km scale);
`hGap` hides phone labels closer than that many units, keeping the stations with most transfers; a station's
`side: "l" | "r" | "t" | "b"` moves its desktop label.

Per station: `old: "<file>"` adds a former melody. The page defaults to whichever of `mel` / `old` is more unique
(used by fewer stations on the line), and a ⇄ 別メロ button in the header plays the other one, and `ann: false` marks a station with no announcement recording.
Where `mel` / `old` are two directions rather than current / former (Tokyo Metro lines), set
`LINE.melTags: ["<mel tag> ", "<old tag> "]` so the melody label reads e.g. "▶ " / "◀ " (Tōzai) instead of "現行 " / "旧 ".

"6"-shaped lines (opt-in, used by 大江戸線): list the stations in riding order and set `LINE.loopTo` to the index of the
junction station; the last station is then also joined back to it (新宿 → 都庁前). Loop labels point away from the
loop; `LINE.map.rot` fixes the desktop turn in degrees, and a station's `hSide` moves its phone label.
A station's `back: "<file>"` is the melody for the ◀ direction (Toei lines play one tune per direction).

Branches (opt-in, used by 丸ノ内線): list the main line first, then each branch in riding order; the branch's first
station gets `from: <index of its junction>`. The map draws a "Y", ◀ / ▶ follow the track, and auto mode rides out
to each end and back. A station's `pre` replaces the line code on its number (Mb03), and on ordinary (non-loop)
lines `hSide: "t" | "b"` pins a slanted phone label above / below the line.

Limits: 25 MiB per file, 20,000 files per deploy.
