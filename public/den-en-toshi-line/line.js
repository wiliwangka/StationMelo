// 東急田園都市線 DT01 渋谷 → DT27 中央林間 (下り order). Read by ../shared/app.js. Coordinates are approximate.
// Trains run through from 渋谷 onto the 半蔵門線 (../hanzomon-line/). Transfers follow Tokyu's station list.
window.LINE = {
  code: "DT", ja: "東急田園都市線", key: "dt", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.85, H: 900, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 58, hLabel: 80, hAngle: 45, hGap: 24 }
};

// Display names for the melody files in ../audio/melodies/ (none on the site yet, see below).
window.MELODIES = {};

// What the platforms play (no audio on the site yet, so every `mel` is null and every `ann` is false):
// no per-station source found (Tokyu's 2025 向谷実 発車サイン音 release names the 東横線, not this line).
// Once William's files are in, set `mel` to the file name and drop `ann: false`.
// Announcements: "../audio/announcements/den-en-toshi-line/NN - <en>.mp3", NN = DT number (01 渋谷 … 27 中央林間).
window.STATIONS = [
  { n: 1,    ann: false, ja: "渋谷",            en: "Shibuya",                         code: "SBY",  lat: 35.6590, lon: 139.7016, mel: null, tr: ["JY", "JA", "JS", "G", "Z", "F", "TY", "IN"], thru: ["Z"] },
  { n: 2,    ann: false, ja: "池尻大橋",          en: "Ikejiri-ohashi",                  code: "",     lat: 35.6505, lon: 139.6844, mel: null, tr: [] },
  { n: 3,    ann: false, ja: "三軒茶屋",          en: "Sangen-jaya",                     code: "",     lat: 35.6436, lon: 139.6704, mel: null, tr: ["TSG"] },
  { n: 4,    ann: false, ja: "駒沢大学",          en: "Komazawa-daigaku",                code: "",     lat: 35.6334, lon: 139.6614, mel: null, tr: [] },
  { n: 5,    ann: false, ja: "桜新町",           en: "Sakura-shimmachi",                code: "",     lat: 35.6316, lon: 139.6448, mel: null, tr: [] },
  { n: 6,    ann: false, ja: "用賀",            en: "Yoga",                            code: "",     lat: 35.6264, lon: 139.6342, mel: null, tr: [] },
  { n: 7,    ann: false, ja: "二子玉川",          en: "Futako-tamagawa",                 code: "",     lat: 35.6118, lon: 139.6267, mel: null, tr: ["OMT"] },
  { n: 8,    ann: false, ja: "二子新地",          en: "Futako-shinchi",                  code: "",     lat: 35.6075, lon: 139.6227, mel: null, tr: ["OMT"] },
  { n: 9,    ann: false, ja: "高津",            en: "Takatsu",                         code: "",     lat: 35.6033, lon: 139.6176, mel: null, tr: ["OMT"] },
  { n: 10,   ann: false, ja: "溝の口",           en: "Mizonokuchi",                     code: "",     lat: 35.5998, lon: 139.6107, mel: null, tr: ["OMT", "JN"] },
  { n: 11,   ann: false, ja: "梶が谷",           en: "Kajigaya",                        code: "",     lat: 35.5939, lon: 139.6050, mel: null, tr: [] },
  { n: 12,   ann: false, ja: "宮崎台",           en: "Miyazakidai",                     code: "",     lat: 35.5871, lon: 139.5918, mel: null, tr: [] },
  { n: 13,   ann: false, ja: "宮前平",           en: "Miyamaedaira",                    code: "",     lat: 35.5853, lon: 139.5812, mel: null, tr: [] },
  { n: 14,   ann: false, ja: "鷺沼",            en: "Saginuma",                        code: "",     lat: 35.5789, lon: 139.5730, mel: null, tr: [] },
  { n: 15,   ann: false, ja: "たまプラーザ",        en: "Tama-plaza",                      code: "",     lat: 35.5776, lon: 139.5592, mel: null, tr: [] },
  { n: 16,   ann: false, ja: "あざみ野",          en: "Azamino",                         code: "",     lat: 35.5687, lon: 139.5534, mel: null, tr: ["YB"] },
  { n: 17,   ann: false, ja: "江田",            en: "Eda",                             code: "",     lat: 35.5606, lon: 139.5442, mel: null, tr: [] },
  { n: 18,   ann: false, ja: "市が尾",           en: "Ichigao",                         code: "",     lat: 35.5517, lon: 139.5414, mel: null, tr: [] },
  { n: 19,   ann: false, ja: "藤が丘",           en: "Fujigaoka",                       code: "",     lat: 35.5449, lon: 139.5276, mel: null, tr: [] },
  { n: 20,   ann: false, ja: "青葉台",           en: "Aobadai",                         code: "",     lat: 35.5428, lon: 139.5172, mel: null, tr: [] },
  { n: 21,   ann: false, ja: "田奈",            en: "Tana",                            code: "",     lat: 35.5338, lon: 139.5045, mel: null, tr: [] },
  { n: 22,   ann: false, ja: "長津田",           en: "Nagatsuta",                       code: "",     lat: 35.5323, lon: 139.4946, mel: null, tr: ["JH", "KD"] },
  { n: 23,   ann: false, ja: "つくし野",          en: "Tsukushino",                      code: "",     lat: 35.5267, lon: 139.4853, mel: null, tr: [] },
  { n: 24,   ann: false, ja: "すずかけ台",         en: "Suzukakedai",                     code: "",     lat: 35.5172, lon: 139.4817, mel: null, tr: [] },
  { n: 25,   ann: false, ja: "南町田グランベリーパーク",  en: "Minami-machida Grandberry Park",  code: "",     lat: 35.5115, lon: 139.4706, mel: null, tr: [] },
  { n: 26,   ann: false, ja: "つきみ野",          en: "Tsukimino",                       code: "",     lat: 35.5040, lon: 139.4600, mel: null, tr: [] },
  { n: 27,   ann: false, ja: "中央林間",          en: "Chuo-rinkan",                     code: "",     lat: 35.5079, lon: 139.4444, mel: null, tr: ["OE"] }
];
