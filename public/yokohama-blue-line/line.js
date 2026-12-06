// 横浜市営地下鉄ブルーライン B01 湘南台 → B32 あざみ野 (riding order, 戸塚 / 上大岡 / 横浜 / 新横浜 on the way).
// Read by ../shared/app.js. Coordinates are approximate. Transfers follow the Yokohama City Transportation Bureau's
// station table (walking-only links to differently named stations, e.g. 高島町 ↔ 新高島, are left out).
window.LINE = {
  code: "B", ja: "ブルーライン", key: "yb", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.9, H: 1000, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 58, hLabel: 80, hGap: 28 }
};

// Display names for melody files in ../audio/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// Transfer lines the two 横浜市営地下鉄 pages use (both pages define them, added only where missing).
for (const [k, v] of Object.entries({
  YG:  { kind: "ring", code: "G",  color: "#00a352", ja: "横浜市営地下鉄グリーンライン", en: "Yokohama Subway Green Line", page: "../yokohama-green-line/" },
  TSH: { kind: "fill", code: "SH", color: "#00a0e9", ja: "東急新横浜線",   en: "Tōkyū Shin-Yokohama Line" },
  SOI: { kind: "fill", code: "SO", color: "#0a3d8f", ja: "相鉄いずみ野線", en: "Sōtetsu Izumino Line" }
})) if (!window.LINES[k]) window.LINES[k] = v;

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "../audio/announcements/yokohama-blue-line/NN - <en>.mp3", NN = B number (01 湘南台 … 32 あざみ野).
window.STATIONS = [
  { n: 1,  ann: false, ja: "湘南台",         en: "Shonandai",           code: "", lat: 35.3965, lon: 139.4668, mel: null, tr: ["OE", "SOI"] },
  { n: 2,  ann: false, ja: "下飯田",         en: "Shimoiida",           code: "", lat: 35.4118, lon: 139.4893, mel: null, tr: [] },
  { n: 3,  ann: false, ja: "立場",           en: "Tateba",              code: "", lat: 35.4178, lon: 139.5001, mel: null, tr: [] },
  { n: 4,  ann: false, ja: "中田",           en: "Nakada", side: "b",              code: "", lat: 35.4134, lon: 139.5135, mel: null, tr: [] },
  { n: 5,  ann: false, ja: "踊場",           en: "Odoriba", side: "t",             code: "", lat: 35.4080, lon: 139.5239, mel: null, tr: [] },
  { n: 6,  ann: false, ja: "戸塚",           en: "Totsuka", side: "t",             code: "", lat: 35.4011, lon: 139.5343, mel: null, tr: ["JT", "JO", "JS"] },
  { n: 7,  ann: false, ja: "舞岡",           en: "Maioka", side: "l",              code: "", lat: 35.3956, lon: 139.5578, mel: null, tr: [] },
  { n: 8,  ann: false, ja: "下永谷",         en: "Shimonagaya",         code: "", lat: 35.4004, lon: 139.5698, mel: null, tr: [] },
  { n: 9,  ann: false, ja: "上永谷",         en: "Kaminagaya",          code: "", lat: 35.4041, lon: 139.5812, mel: null, tr: [] },
  { n: 10, ann: false, ja: "港南中央",       en: "Konan-Chuo",          code: "", lat: 35.4036, lon: 139.5904, mel: null, tr: [] },
  { n: 11, ann: false, ja: "上大岡",         en: "Kami-Ooka",           code: "", lat: 35.4093, lon: 139.5967, mel: null, tr: ["KK"] },
  { n: 12, ann: false, ja: "弘明寺",         en: "Gumyoji",             code: "", lat: 35.4213, lon: 139.5981, mel: null, tr: [] },
  { n: 13, ann: false, ja: "蒔田",           en: "Maita",               code: "", lat: 35.4280, lon: 139.6064, mel: null, tr: [] },
  { n: 14, ann: false, ja: "吉野町",         en: "Yoshinocho",          code: "", lat: 35.4361, lon: 139.6170, mel: null, tr: [] },
  { n: 15, ann: false, ja: "阪東橋",         en: "Bandobashi",          code: "", lat: 35.4386, lon: 139.6241, mel: null, tr: [] },
  { n: 16, ann: false, ja: "伊勢佐木長者町", en: "Isezaki-Chojamachi",  code: "", lat: 35.4419, lon: 139.6303, mel: null, tr: [] },
  { n: 17, ann: false, ja: "関内",           en: "Kannai",              code: "", lat: 35.4447, lon: 139.6352, mel: null, tr: ["JK"] },
  { n: 18, ann: false, ja: "桜木町",         en: "Sakuragicho",         code: "", lat: 35.4513, lon: 139.6302, mel: null, tr: ["JK"] },
  { n: 19, ann: false, ja: "高島町",         en: "Takashimacho",        code: "", lat: 35.4580, lon: 139.6260, mel: null, tr: [] },
  { n: 20, ann: false, ja: "横浜",           en: "Yokohama",            code: "", lat: 35.4658, lon: 139.6223, mel: null, tr: ["JT", "JO", "JK", "JS", "JH", "TY", "MM", "KK", "SO"] },
  { n: 21, ann: false, ja: "三ツ沢下町",     en: "Mitsuzawa-Shimocho",  code: "", lat: 35.4730, lon: 139.6161, mel: null, tr: [] },
  { n: 22, ann: false, ja: "三ツ沢上町",     en: "Mitsuzawa-Kamicho",   code: "", lat: 35.4791, lon: 139.6106, mel: null, tr: [] },
  { n: 23, ann: false, ja: "片倉町",         en: "Katakuracho",         code: "", lat: 35.4927, lon: 139.6129, mel: null, tr: [] },
  { n: 24, ann: false, ja: "岸根公園",       en: "Kishine-Koen",        code: "", lat: 35.4991, lon: 139.6150, mel: null, tr: [] },
  { n: 25, ann: false, ja: "新横浜",         en: "Shin-Yokohama",       code: "", lat: 35.5077, lon: 139.6170, mel: null, tr: ["SKT", "JH", "SO", "TSH"] },
  { n: 26, ann: false, ja: "北新横浜",       en: "Kita-Shin-Yokohama",  code: "", lat: 35.5178, lon: 139.6018, mel: null, tr: [] },
  { n: 27, ann: false, ja: "新羽",           en: "Nippa",               code: "", lat: 35.5264, lon: 139.5965, mel: null, tr: [] },
  { n: 28, ann: false, ja: "仲町台",         en: "Nakamachidai", side: "l",        code: "", lat: 35.5431, lon: 139.5850, mel: null, tr: [] },
  { n: 29, ann: false, ja: "センター南",     en: "Center-Minami",       code: "", lat: 35.5455, lon: 139.5739, mel: null, tr: ["YG"] },
  { n: 30, ann: false, ja: "センター北",     en: "Center-Kita",         code: "", lat: 35.5564, lon: 139.5782, mel: null, tr: ["YG"] },
  { n: 31, ann: false, ja: "中川",           en: "Nakagawa", side: "l",            code: "", lat: 35.5669, lon: 139.5702, mel: null, tr: [] },
  { n: 32, ann: false, ja: "あざみ野",       en: "Azamino",             code: "", lat: 35.5687, lon: 139.5534, mel: null, tr: ["DT"] }
];
