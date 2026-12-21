// 東急田園都市線 DT01 渋谷 → DT27 中央林間 (下り order). Read by ../shared/app.js. Coordinates are approximate.
// Trains run through from 渋谷 onto the 半蔵門線 (../hanzomon-line/). Transfers follow Tokyu's station list.
window.LINE = {
  code: "DT", ja: "東急田園都市線", key: "dt", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.85, H: 900, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 58, hLabel: 80, hAngle: 45, hGap: 24 }
};

// Display names for the melody files in ../audio/melodies/.
window.MELODIES = {
  "dt-ff0fdc": "Promised Land Ver.B",
  promisedlandvera: "Promised Land Ver.A",
};

// What the platforms play (announcements are in, from William's final audio folder (2026-12-12); `mel` stays null where no recording is in yet):
// no per-station source found (Tokyu's 2025 向谷実 発車サイン音 release names the 東横線, not this line).
// Melodies: from the same folder (ekimero.com station recordings, or YouTube cuts where ekimero has none); `mel` plays riding ▶, `back` riding ◀. Announcements: William's final audio folder (2026-12-12), one for every station.
// Announcements: "../audio/announcements/den-en-toshi-line/NN - <en>.mp3", NN = DT number (01 渋谷 … 27 中央林間).
window.STATIONS = [
  { n: 1,    ja: "渋谷",            en: "Shibuya",                         code: "SBY",  lat: 35.6590, lon: 139.7016, mel: false, tr: ["JY", "JA", "JS", "G", "Z", "F", "TY", "IN"], thru: ["Z"] },
  { n: 2,    ja: "池尻大橋",          en: "Ikejiri-ohashi",                  code: "",     lat: 35.6505, lon: 139.6844, mel: false, tr: [] },
  { n: 3,    ja: "三軒茶屋",          en: "Sangen-jaya",                     code: "",     lat: 35.6436, lon: 139.6704, mel: false, tr: ["TSG"] },
  { n: 4,    ja: "駒沢大学",          en: "Komazawa-daigaku",                code: "",     lat: 35.6334, lon: 139.6614, mel: false, tr: [] },
  { n: 5,    ja: "桜新町",           en: "Sakura-shimmachi",                code: "",     lat: 35.6316, lon: 139.6448, mel: false, tr: [] },
  { n: 6,    ja: "用賀",            en: "Yoga",                            code: "",     lat: 35.6264, lon: 139.6342, mel: false, tr: [] },
  { n: 7,    ja: "二子玉川",          en: "Futako-tamagawa",                 code: "",     lat: 35.6118, lon: 139.6267, mel: false, tr: ["OMT"] },
  { n: 8,    ja: "二子新地",          en: "Futako-shinchi",                  code: "",     lat: 35.6075, lon: 139.6227, mel: false, tr: ["OMT"] },
  { n: 9,    ja: "高津",            en: "Takatsu",                         code: "",     lat: 35.6033, lon: 139.6176, mel: false, tr: ["OMT"] },
  { n: 10,   ja: "溝の口",           en: "Mizonokuchi",                     code: "",     lat: 35.5998, lon: 139.6107, mel: false, tr: ["OMT", "JN"] },
  { n: 11,   ja: "梶が谷",           en: "Kajigaya",                        code: "",     lat: 35.5939, lon: 139.6050, mel: false, tr: [] },
  { n: 12,   ja: "宮崎台",           en: "Miyazakidai",                     code: "",     lat: 35.5871, lon: 139.5918, mel: false, tr: [] },
  { n: 13,   ja: "宮前平",           en: "Miyamaedaira",                    code: "",     lat: 35.5853, lon: 139.5812, mel: false, tr: [] },
  { n: 14,   ja: "鷺沼",            en: "Saginuma",                        code: "",     lat: 35.5789, lon: 139.5730, mel: false, tr: [] },
  { n: 15,   ja: "たまプラーザ",        en: "Tama-plaza",                      code: "",     lat: 35.5776, lon: 139.5592, mel: false, tr: [] },
  { n: 16,   ja: "あざみ野",          en: "Azamino",                         code: "",     lat: 35.5687, lon: 139.5534, mel: false, tr: ["YB"] },
  { n: 17,   ja: "江田",            en: "Eda",                             code: "",     lat: 35.5606, lon: 139.5442, mel: false, tr: [] },
  { n: 18,   ja: "市が尾",           en: "Ichigao",                         code: "",     lat: 35.5517, lon: 139.5414, mel: false, tr: [] },
  { n: 19,   ja: "藤が丘",           en: "Fujigaoka",                       code: "",     lat: 35.5449, lon: 139.5276, mel: false, tr: [] },
  { n: 20,   ja: "青葉台",           en: "Aobadai",                         code: "",     lat: 35.5428, lon: 139.5172, mel: false, tr: [] },
  { n: 21,   ja: "田奈",            en: "Tana",                            code: "",     lat: 35.5338, lon: 139.5045, mel: false, tr: [] },
  { n: 22,   ja: "長津田",           en: "Nagatsuta",                       code: "",     lat: 35.5323, lon: 139.4946, mel: false, tr: ["JH", "KD"] },
  { n: 23,   ja: "つくし野",          en: "Tsukushino",                      code: "",     lat: 35.5267, lon: 139.4853, mel: false, tr: [] },
  { n: 24,   ja: "すずかけ台",         en: "Suzukakedai",                     code: "",     lat: 35.5172, lon: 139.4817, mel: false, tr: [] },
  { n: 25,   ja: "南町田グランベリーパーク",  en: "Minami-machida Grandberry Park",  code: "",     lat: 35.5115, lon: 139.4706, mel: "promisedlandvera", back: "dt-ff0fdc", tr: [] },
  { n: 26,   ja: "つきみ野",          en: "Tsukimino",                       code: "",     lat: 35.5040, lon: 139.4600, mel: false, tr: [] },
  { n: 27,   ja: "中央林間",          en: "Chuo-rinkan",                     code: "",     lat: 35.5079, lon: 139.4444, mel: false, tr: ["OE"] }
];
