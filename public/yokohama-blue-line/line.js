// 横浜市営地下鉄ブルーライン B01 湘南台 → B32 あざみ野 (riding order, 戸塚 / 上大岡 / 横浜 / 新横浜 on the way).
// Read by ../shared/app.js. Coordinates are approximate. Transfers follow the Yokohama City Transportation Bureau's
// station table (walking-only links to differently named stations, e.g. 高島町 ↔ 新高島, are left out).
window.LINE = {
  code: "B", ja: "ブルーライン", key: "yb", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.9, H: 1000, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 58, hLabel: 80, hGap: 28 }
};

// Display names for melody files in ../audio/melodies/. None yet: the audio folder has no melody for this line,
// so every `mel` is null.
window.MELODIES = {};

// Transfer lines the two 横浜市営地下鉄 pages use (both pages define them, added only where missing).
for (const [k, v] of Object.entries({
  YG:  { kind: "ring", code: "G",  color: "#00a352", ja: "横浜市営地下鉄グリーンライン", en: "Yokohama Subway Green Line", page: "../yokohama-green-line/" },
  TSH: { kind: "fill", code: "SH", color: "#00a0e9", ja: "東急新横浜線",   en: "Tōkyū Shin-Yokohama Line" },
  SOI: { kind: "fill", code: "SO", color: "#0a3d8f", ja: "相鉄いずみ野線", en: "Sōtetsu Izumino Line" }
})) if (!window.LINES[k]) window.LINES[k] = v;

// Announcements: William's final audio folder (2026-12-12), one for every station.
// Announcements: "../audio/announcements/yokohama-blue-line/NN - <en>.mp3", NN = B number (01 湘南台 … 32 あざみ野).
// Melodies (2026-12-13): William's departure-melody folder. `mel` is the tune heard riding ▶, `back` riding ◀ (where the two differ).
Object.assign(window.MELODIES, {
  "yb-a457cd": "発車メロディ あざみ野・日吉方面 (line-wide)",
  "yb-598a61": "発車メロディ 湘南台・中山方面 (line-wide)",
  "yb-0f913d": "We are F・Marinos ver.B",
  "yb-179357": "We are F・Marinos ver.A"
});
window.STATIONS = [
  { n: 1,  ja: "湘南台",         en: "Shonandai",           code: "", lat: 35.3965, lon: 139.4668, mel: "yb-a457cd", tr: ["OE", "SOI"] },
  { n: 2,  ja: "下飯田",         en: "Shimoiida",           code: "", lat: 35.4118, lon: 139.4893, mel: "yb-a457cd", back: "yb-598a61", tr: [] },
  { n: 3,  ja: "立場",           en: "Tateba",              code: "", lat: 35.4178, lon: 139.5001, mel: "yb-a457cd", back: "yb-598a61", tr: [] },
  { n: 4,  ja: "中田",           en: "Nakada", side: "b",              code: "", lat: 35.4134, lon: 139.5135, mel: "yb-a457cd", back: "yb-598a61", tr: [] },
  { n: 5,  ja: "踊場",           en: "Odoriba", side: "t",             code: "", lat: 35.4080, lon: 139.5239, mel: "yb-a457cd", back: "yb-598a61", tr: [] },
  { n: 6,  ja: "戸塚",           en: "Totsuka", side: "t",             code: "", lat: 35.4011, lon: 139.5343, mel: "yb-a457cd", back: "yb-598a61", tr: ["JT", "JO", "JS"] },
  { n: 7,  ja: "舞岡",           en: "Maioka", side: "l",              code: "", lat: 35.3956, lon: 139.5578, mel: "yb-a457cd", back: "yb-598a61", tr: [] },
  { n: 8,  ja: "下永谷",         en: "Shimonagaya",         code: "", lat: 35.4004, lon: 139.5698, mel: "yb-a457cd", back: "yb-598a61", tr: [] },
  { n: 9,  ja: "上永谷",         en: "Kaminagaya",          code: "", lat: 35.4041, lon: 139.5812, mel: "yb-a457cd", back: "yb-598a61", tr: [] },
  { n: 10, ja: "港南中央",       en: "Konan-Chuo",          code: "", lat: 35.4036, lon: 139.5904, mel: "yb-a457cd", back: "yb-598a61", tr: [] },
  { n: 11, ja: "上大岡",         en: "Kami-Ooka",           code: "", lat: 35.4093, lon: 139.5967, mel: "yb-a457cd", back: "yb-598a61", tr: [] },
  { n: 12, ja: "弘明寺",         en: "Gumyoji",             code: "", lat: 35.4213, lon: 139.5981, mel: "yb-a457cd", back: "yb-598a61", tr: [] },
  { n: 13, ja: "蒔田",           en: "Maita",               code: "", lat: 35.4280, lon: 139.6064, mel: "yb-a457cd", back: "yb-598a61", tr: [] },
  { n: 14, ja: "吉野町",         en: "Yoshinocho",          code: "", lat: 35.4361, lon: 139.6170, mel: "yb-a457cd", back: "yb-598a61", tr: [] },
  { n: 15, ja: "阪東橋",         en: "Bandobashi",          code: "", lat: 35.4386, lon: 139.6241, mel: "yb-a457cd", back: "yb-598a61", tr: [] },
  { n: 16, ja: "伊勢佐木長者町", en: "Isezaki-Chojamachi",  code: "", lat: 35.4419, lon: 139.6303, mel: "yb-a457cd", back: "yb-598a61", tr: [] },
  { n: 17, ja: "関内",           en: "Kannai",              code: "", lat: 35.4447, lon: 139.6352, mel: "yb-a457cd", back: "yb-598a61", tr: ["JK"] },
  { n: 18, ja: "桜木町",         en: "Sakuragicho",         code: "", lat: 35.4513, lon: 139.6302, mel: "yb-a457cd", back: "yb-598a61", tr: ["JK"] },
  { n: 19, ja: "高島町",         en: "Takashimacho",        code: "", lat: 35.4580, lon: 139.6260, mel: "yb-a457cd", back: "yb-598a61", tr: [] },
  { n: 20, ja: "横浜",           en: "Yokohama",            code: "", lat: 35.4658, lon: 139.6223, mel: "yb-a457cd", back: "yb-598a61", tr: ["JT", "JO", "JK", "JS", "JH", "TY", "MM", "KK", "SO"] },
  { n: 21, ja: "三ツ沢下町",     en: "Mitsuzawa-Shimocho",  code: "", lat: 35.4730, lon: 139.6161, mel: "yb-a457cd", back: "yb-598a61", tr: [] },
  { n: 22, ja: "三ツ沢上町",     en: "Mitsuzawa-Kamicho",   code: "", lat: 35.4791, lon: 139.6106, mel: "yb-a457cd", back: "yb-598a61", tr: [] },
  { n: 23, ja: "片倉町",         en: "Katakuracho",         code: "", lat: 35.4927, lon: 139.6129, mel: "yb-a457cd", back: "yb-598a61", tr: [] },
  { n: 24, ja: "岸根公園",       en: "Kishine-Koen",        code: "", lat: 35.4991, lon: 139.6150, mel: "yb-a457cd", back: "yb-598a61", tr: [] },
  { n: 25, ja: "新横浜",         en: "Shin-Yokohama",       code: "", lat: 35.5077, lon: 139.6170, mel: "yb-0f913d", back: "yb-179357", tr: ["SKT", "JH", "SO", "TSH"] },
  { n: 26, ja: "北新横浜",       en: "Kita-Shin-Yokohama",  code: "", lat: 35.5178, lon: 139.6018, mel: "yb-a457cd", back: "yb-598a61", tr: [] },
  { n: 27, ja: "新羽",           en: "Nippa",               code: "", lat: 35.5264, lon: 139.5965, mel: "yb-a457cd", back: "yb-598a61", tr: [] },
  { n: 28, ja: "仲町台",         en: "Nakamachidai", side: "l",        code: "", lat: 35.5431, lon: 139.5850, mel: "yb-a457cd", back: "yb-598a61", tr: [] },
  { n: 29, ja: "センター南",     en: "Center-Minami",       code: "", lat: 35.5455, lon: 139.5739, mel: "yb-a457cd", back: "yb-598a61", tr: ["YG"] },
  { n: 30, ja: "センター北",     en: "Center-Kita",         code: "", lat: 35.5564, lon: 139.5782, mel: "yb-a457cd", back: "yb-598a61", tr: ["YG"] },
  { n: 31, ja: "中川",           en: "Nakagawa", side: "l",            code: "", lat: 35.5669, lon: 139.5702, mel: "yb-a457cd", back: "yb-598a61", tr: [] },
  { n: 32, ja: "あざみ野",       en: "Azamino",             code: "", lat: 35.5687, lon: 139.5534, mel: "yb-598a61", tr: ["DT"] }
];
