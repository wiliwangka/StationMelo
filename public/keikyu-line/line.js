// 京急本線 泉岳寺 (A07) → KK01 品川 → KK37 横浜 → KK64 浦賀, 下り order (the whole main line). Read by ../shared/app.js. Coordinates are approximate.
// Station numbers and transfers follow rosen-zu.net (KK12–KK17 are the 空港線, KK21–KK26 the 大師線, KK51–KK53 the
// 逗子線, so the main line skips them). 泉岳寺 is a Toei station (A07) where the main line starts; it keeps its A number.
window.LINE = {
  code: "KK", ja: "京急本線", key: "kk", loop: false, done: "全駅！",
  map: { type: "fit", even: 1, H: 1100, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 58, hLabel: 80, hAngle: 45, hGap: 30 }
};

// Transfer lines only this page uses.
for (const [k, v] of Object.entries({
  KKA: { kind: "fill", code: "KK", color: "#00a3d9", ja: "京急空港線", en: "Keikyū Airport Line" },
  KKD: { kind: "fill", code: "KK", color: "#00a3d9", ja: "京急大師線", en: "Keikyū Daishi Line" },
  KKZ: { kind: "fill", code: "KK", color: "#00a3d9", ja: "京急逗子線", en: "Keikyū Zushi Line" },
  KKK: { kind: "fill", code: "KK", color: "#00a3d9", ja: "京急久里浜線", en: "Keikyū Kurihama Line" },
  KSL: { kind: "fill", code: "SL", color: "#00a4c9", ja: "金沢シーサイドライン", en: "Kanazawa Seaside Line" }
})) if (!window.LINES[k]) window.LINES[k] = v;

// Display names for the melody files in ../audio/melodies/ (none on the site yet, see below).
window.MELODIES = {
  akaidensha: "赤い電車 (くるり)", jinseiiroiro: "人生いろいろ", kusakeiba: "草競馬", iiyudana: "いい湯だな",
  yumedeaetara: "夢で逢えたら", uewomuitekk: "上を向いて歩こう (京急川崎)", newyorknewyork: "ニューヨーク・ニューヨーク",
  bluelightyokohama: "ブルー・ライト・ヨコハマ", sakurakk: "さくら (ケツメイシ)", natsuiro: "夏色 (ゆず)",
  myhometown: "MY HOME TOWN (小田和正)", michiexile: "道 (EXILE)", atsukihoshikk: "熱き星たちよ (追浜)",
  yokosukastory: "横須賀ストーリー", kamomegatonda: "かもめが飛んだ日", godzilla: "ゴジラのテーマ"
};

// Keikyu's station melodies are 接近メロディ (they play as a train approaches), not departure melodies; the other
// stations play the standard Keikyu chime. Titles per Keikyu's release of 16 Nov 2020 (and the 2008 launch news):
// 品川 赤い電車, 青物横丁 人生いろいろ, 立会川 草競馬, 平和島 いい湯だな, 京急蒲田 夢で逢えたら, 京急川崎 上を向いて歩こう,
// 生麦 ニューヨーク・ニューヨーク (2012), 横浜 ブルー・ライト・ヨコハマ, 井土ヶ谷 さくら (2015), 上大岡 夏色, 金沢文庫
// MY HOME TOWN, 金沢八景 道, 追浜 熱き星たちよ (2018), 横須賀中央 横須賀ストーリー, 堀ノ内 かもめが飛んだ日, 浦賀 ゴジラのテーマ. No audio on the site yet, so every `mel` is
// null and every `ann` is false. Once William's files are in, set `mel` and drop `ann: false`.
// Announcements: "../audio/announcements/keikyu-line/NN - <en>.mp3", NN = position in riding order (01 泉岳寺, 02 品川 … 26 横浜 … 50 浦賀).
window.STATIONS = [
  { n: 7,  ann: false, pre: "A", ja: "泉岳寺", en: "Sengakuji",          code: "",    lat: 35.6386, lon: 139.7401, mel: null, tr: ["A"], thru: ["A"] },
  { n: 1,  ann: false, ja: "品川",         en: "Shinagawa",          code: "SGW", lat: 35.6285, lon: 139.7387, mel: null, tr: ["SKT", "JY", "JK", "JT", "JO"] },
  { n: 2,  ann: false, ja: "北品川",       en: "Kita-shinagawa",     code: "",    lat: 35.6224, lon: 139.7392, mel: null, tr: [] },
  { n: 3,  ann: false, ja: "新馬場",       en: "Shimbamba",          code: "",    lat: 35.6176, lon: 139.7418, mel: null, tr: [] },
  { n: 4,  ann: false, ja: "青物横丁",     en: "Aomono-yokocho",     code: "",    lat: 35.6094, lon: 139.7429, mel: null, tr: [] },
  { n: 5,  ann: false, ja: "鮫洲",         en: "Samezu",             code: "",    lat: 35.6051, lon: 139.7426, mel: null, tr: [] },
  { n: 6,  ann: false, ja: "立会川",       en: "Tachiaigawa",        code: "",    lat: 35.5985, lon: 139.7389, mel: null, tr: [] },
  { n: 7,  ann: false, ja: "大森海岸",     en: "Omorikaigan",        code: "",    lat: 35.5878, lon: 139.7356, mel: null, tr: [] },
  { n: 8,  ann: false, ja: "平和島",       en: "Heiwajima",          code: "",    lat: 35.5788, lon: 139.7349, mel: null, tr: [] },
  { n: 9,  ann: false, ja: "大森町",       en: "Omorimachi",         code: "",    lat: 35.5723, lon: 139.7322, mel: null, tr: [] },
  { n: 10, ann: false, ja: "梅屋敷",       en: "Umeyashiki",         code: "",    lat: 35.5667, lon: 139.7284, mel: null, tr: [] },
  { n: 11, ann: false, ja: "京急蒲田",     en: "Keikyu-kamata",      code: "",    lat: 35.5608, lon: 139.7239, mel: null, tr: ["KKA"] },
  { n: 18, ann: false, ja: "雑色",         en: "Zoshiki",            code: "",    lat: 35.5498, lon: 139.7148, mel: null, tr: [] },
  { n: 19, ann: false, ja: "六郷土手",     en: "Rokugodote",         code: "",    lat: 35.5407, lon: 139.7077, mel: null, tr: [] },
  { n: 20, ann: false, ja: "京急川崎",     en: "Keikyu-kawasaki",    code: "",    lat: 35.5326, lon: 139.7008, mel: null, tr: ["KKD", "JK", "JT", "JN"] },
  { n: 27, ann: false, ja: "八丁畷",       en: "Hatchonawate",       code: "",    lat: 35.5238, lon: 139.6900, mel: null, tr: ["JN"] },
  { n: 28, ann: false, ja: "鶴見市場",     en: "Tsurumi-ichiba",     code: "",    lat: 35.5180, lon: 139.6845, mel: null, tr: [] },
  { n: 29, ann: false, ja: "京急鶴見",     en: "Keikyu-tsurumi",     code: "",    lat: 35.5076, lon: 139.6779, mel: null, tr: ["JK", "JI"] },
  { n: 30, ann: false, ja: "花月総持寺",   en: "Kagetsu-sojiji",     code: "",    lat: 35.5017, lon: 139.6729, mel: null, tr: [] },
  { n: 31, ann: false, ja: "生麦",         en: "Namamugi",           code: "",    lat: 35.4946, lon: 139.6681, mel: null, tr: [] },
  { n: 32, ann: false, ja: "京急新子安",   en: "Keikyu-shinkoyasu",  code: "",    lat: 35.4867, lon: 139.6543, mel: null, tr: ["JK"] },
  { n: 33, ann: false, ja: "子安",         en: "Koyasu",             code: "",    lat: 35.4831, lon: 139.6450, mel: null, tr: [] },
  { n: 34, ann: false, ja: "神奈川新町",   en: "Kanagawa-shimmachi", code: "",    lat: 35.4808, lon: 139.6386, mel: null, tr: [] },
  { n: 35, ann: false, ja: "京急東神奈川", en: "Keikyu-higashi-kanagawa", code: "", lat: 35.4776, lon: 139.6331, mel: null, tr: ["JK", "JH"] },
  { n: 36, ann: false, ja: "神奈川",       en: "Kanagawa",           code: "",    lat: 35.4715, lon: 139.6274, mel: null, tr: [] },
  { n: 37, ann: false, ja: "横浜",         en: "Yokohama",           code: "YHM", lat: 35.4658, lon: 139.6223, mel: null, tr: ["JK", "JT", "JO", "JS", "JH", "TY", "MM", "SO", "YB"] },
  { n: 38, ann: false, ja: "戸部",           en: "Tobe",                code: "",    lat: 35.4559, lon: 139.6195, mel: null, tr: [] },
  { n: 39, ann: false, ja: "日ノ出町",       en: "Hinodecho",           code: "",    lat: 35.4477, lon: 139.6256, mel: null, tr: [] },
  { n: 40, ann: false, ja: "黄金町",         en: "Koganecho",           code: "",    lat: 35.4420, lon: 139.6215, mel: null, tr: [] },
  { n: 41, ann: false, ja: "南太田",         en: "Minami-ota",          code: "",    lat: 35.4356, lon: 139.6136, mel: null, tr: [] },
  { n: 42, ann: false, ja: "井土ヶ谷",       en: "Idogaya",             code: "",    lat: 35.4293, lon: 139.6031, mel: null, tr: [] },
  { n: 43, ann: false, ja: "弘明寺",         en: "Gumyoji",             code: "",    lat: 35.4241, lon: 139.5973, mel: null, tr: [] },
  { n: 44, ann: false, ja: "上大岡",         en: "Kami-ooka",           code: "",    lat: 35.4093, lon: 139.5967, mel: null, tr: ["YB"] },
  { n: 45, ann: false, ja: "屏風浦",         en: "Byobugaura",          code: "",    lat: 35.3934, lon: 139.6125, mel: null, tr: [] },
  { n: 46, ann: false, ja: "杉田",           en: "Sugita",              code: "",    lat: 35.3846, lon: 139.6174, mel: null, tr: [] },
  { n: 47, ann: false, ja: "京急富岡",       en: "Keikyu-tomioka",      code: "",    lat: 35.3682, lon: 139.6278, mel: null, tr: [] },
  { n: 48, ann: false, ja: "能見台",         en: "Nokendai",            code: "",    lat: 35.3611, lon: 139.6290, mel: null, tr: [] },
  { n: 49, ann: false, ja: "金沢文庫",       en: "Kanazawa-bunko",      code: "",    lat: 35.3441, lon: 139.6219, mel: null, tr: [] },
  { n: 50, ann: false, ja: "金沢八景",       en: "Kanazawa-hakkei",     code: "",    lat: 35.3312, lon: 139.6206, mel: null, tr: ["KKZ", "KSL"] },
  { n: 54, ann: false, ja: "追浜",           en: "Oppama",              code: "",    lat: 35.3149, lon: 139.6246, mel: null, tr: [] },
  { n: 55, ann: false, ja: "京急田浦",       en: "Keikyu-taura",        code: "",    lat: 35.3002, lon: 139.6246, mel: null, tr: [] },
  { n: 56, ann: false, side: "b", ja: "安針塚",         en: "Anjinzuka",           code: "",    lat: 35.2948, lon: 139.6372, mel: null, tr: [] },
  { n: 57, ann: false, ja: "逸見",           en: "Hemi",                code: "",    lat: 35.2867, lon: 139.6488, mel: null, tr: [] },
  { n: 58, ann: false, side: "b", ja: "汐入",           en: "Shioiri",             code: "",    lat: 35.2820, lon: 139.6626, mel: null, tr: [] },
  { n: 59, ann: false, ja: "横須賀中央",     en: "Yokosuka-chuo",       code: "",    lat: 35.2782, lon: 139.6696, mel: null, tr: [] },
  { n: 60, ann: false, ja: "県立大学",       en: "Kenritsudaigaku",     code: "",    lat: 35.2703, lon: 139.6764, mel: null, tr: [] },
  { n: 61, ann: false, side: "l", ja: "堀ノ内",         en: "Horinouchi",          code: "",    lat: 35.2593, lon: 139.6833, mel: null, tr: ["KKK"] },
  { n: 62, ann: false, side: "b", ja: "京急大津",       en: "Keikyu-otsu",         code: "",    lat: 35.2560, lon: 139.6914, mel: null, tr: [] },
  { n: 63, ann: false, side: "t", ja: "馬堀海岸",       en: "Maborikaigan",        code: "",    lat: 35.2472, lon: 139.7022, mel: null, tr: [] },
  { n: 64, ann: false, ja: "浦賀",           en: "Uraga",               code: "",    lat: 35.2508, lon: 139.7154, mel: null, tr: [] }
];
window.LINE.annNo = (s) => window.STATIONS.indexOf(s) + 1;
