// 東急田園都市線 DT01 渋谷 → DT27 中央林間 (下り order). Read by ../shared/app.js. Coordinates are approximate.
// Trains run through from 渋谷 onto the 半蔵門線 (../hanzomon-line/). Transfers follow Tokyu's station list.
window.LINE = {
  code: "DT", ja: "東急田園都市線", key: "dt", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.85, H: 900, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 58, hLabel: 80, hAngle: 45, hGap: 24 }
};

// Display names for the melody files in ../audio/melodies/.
window.MELODIES = {
  "dt-be4430": "発車ベル 渋谷 下り",
  "dt-1e380a": "発車ベル 493-605 Hz",
  "dt-932304": "発車ベル 894-1127 Hz",
  "dt-bd483b": "発車ベル 三軒茶屋 下り",
  "dt-6369d2": "発車ベル 501-601 Hz",
  "dt-2628d6": "発車ベル 652-812 Hz",
  "dt-d30ea8": "発車ベル 484-605 Hz",
  "dt-8d6310": "発車ベル 493-614 Hz",
  "dt-cbc04f": "発車ベル 梶が谷 下り",
  "dt-44af65": "発車ベル 梶が谷 上り",
  "dt-59711b": "発車ベル 宮崎台 下り",
  "dt-a01036": "発車ベル 宮崎台 上り",
  "dt-3cb7f9": "発車ベル 宮前平 下り",
  "dt-38ebea": "発車ベル 宮前平 上り",
  "dt-f3c5af": "発車ベル 鷺沼 下り",
  "dt-dc00dc": "発車ベル 鷺沼 上り",
  "dt-c87620": "発車ベル あざみ野 下り",
  "dt-f23708": "発車ベル あざみ野 上り",
  "dt-1f8a48": "発車ベル 市が尾 下り",
  "dt-9108e4": "発車ベル 市が尾 上り",
  "dt-f97f99": "発車ベル 藤が丘 下り",
  "dt-206f10": "発車ベル 藤が丘 上り",
  "dt-a52ef5": "発車ベル 田奈 下り",
  "dt-20069b": "発車ベル 田奈 上り",
  "dt-726265": "発車ベル 長津田 下り",
  "dt-d0b6a3": "発車ベル 長津田 上り",
  "dt-e73ee0": "発車ベル つくし野 下り",
  "dt-7be468": "発車ベル つくし野 上り",
  "dt-1c3337": "発車ベル すずかけ台 下り",
  "dt-61b2d0": "発車ベル すずかけ台 上り",
  "dt-ff0fdc": "Promised Land Ver.B",
  "dt-48f56d": "発車ベル つきみ野 下り",
  "dt-e7fd73": "発車ベル つきみ野 上り",
  "dt-ea887e": "発車ベル 中央林間 上り",
  promisedlandvera: "Promised Land Ver.A",
};

// What the platforms play (announcements are in, from William's final audio folder (2026-12-12); `mel` stays null where no recording is in yet):
// no per-station source found (Tokyu's 2025 向谷実 発車サイン音 release names the 東横線, not this line).
// Melodies: from the same folder (ekimero.com station recordings, or YouTube cuts where ekimero has none); `mel` plays riding ▶, `back` riding ◀. Announcements: William's final audio folder (2026-12-12), one for every station.
// Announcements: "../audio/announcements/den-en-toshi-line/NN - <en>.mp3", NN = DT number (01 渋谷 … 27 中央林間).
window.STATIONS = [
  { n: 1,    ja: "渋谷",            en: "Shibuya",                         code: "SBY",  lat: 35.6590, lon: 139.7016, mel: "dt-be4430", tr: ["JY", "JA", "JS", "G", "Z", "F", "TY", "IN"], thru: ["Z"] },
  { n: 2,    ja: "池尻大橋",          en: "Ikejiri-ohashi",                  code: "",     lat: 35.6505, lon: 139.6844, mel: "dt-1e380a", back: "dt-932304", tr: [] },
  { n: 3,    ja: "三軒茶屋",          en: "Sangen-jaya",                     code: "",     lat: 35.6436, lon: 139.6704, mel: "dt-bd483b", back: "dt-932304", tr: ["TSG"] },
  { n: 4,    ja: "駒沢大学",          en: "Komazawa-daigaku",                code: "",     lat: 35.6334, lon: 139.6614, mel: "dt-1e380a", back: "dt-932304", tr: [] },
  { n: 5,    ja: "桜新町",           en: "Sakura-shimmachi",                code: "",     lat: 35.6316, lon: 139.6448, mel: "dt-6369d2", back: "dt-2628d6", tr: [] },
  { n: 6,    ja: "用賀",            en: "Yoga",                            code: "",     lat: 35.6264, lon: 139.6342, mel: "dt-6369d2", back: "dt-2628d6", tr: [] },
  { n: 7,    ja: "二子玉川",          en: "Futako-tamagawa",                 code: "",     lat: 35.6118, lon: 139.6267, mel: "dt-1e380a", back: "dt-932304", tr: ["OMT"] },
  { n: 8,    ja: "二子新地",          en: "Futako-shinchi",                  code: "",     lat: 35.6075, lon: 139.6227, mel: "dt-d30ea8", back: "dt-932304", tr: ["OMT"] },
  { n: 9,    ja: "高津",            en: "Takatsu",                         code: "",     lat: 35.6033, lon: 139.6176, mel: "dt-8d6310", back: "dt-932304", tr: ["OMT"] },
  { n: 10,   ja: "溝の口",           en: "Mizonokuchi",                     code: "",     lat: 35.5998, lon: 139.6107, mel: "dt-8d6310", back: "dt-932304", tr: ["OMT", "JN"] },
  { n: 11,   ja: "梶が谷",           en: "Kajigaya",                        code: "",     lat: 35.5939, lon: 139.6050, mel: "dt-cbc04f", back: "dt-44af65", tr: [] },
  { n: 12,   ja: "宮崎台",           en: "Miyazakidai",                     code: "",     lat: 35.5871, lon: 139.5918, mel: "dt-59711b", back: "dt-a01036", tr: [] },
  { n: 13,   ja: "宮前平",           en: "Miyamaedaira",                    code: "",     lat: 35.5853, lon: 139.5812, mel: "dt-3cb7f9", back: "dt-38ebea", tr: [] },
  { n: 14,   ja: "鷺沼",            en: "Saginuma",                        code: "",     lat: 35.5789, lon: 139.5730, mel: "dt-f3c5af", back: "dt-dc00dc", tr: [] },
  { n: 15,   ja: "たまプラーザ",        en: "Tama-plaza",                      code: "",     lat: 35.5776, lon: 139.5592, mel: "dt-d30ea8", back: "dt-932304", tr: [] },
  { n: 16,   ja: "あざみ野",          en: "Azamino",                         code: "",     lat: 35.5687, lon: 139.5534, mel: "dt-c87620", back: "dt-f23708", tr: ["YB"] },
  { n: 17,   ja: "江田",            en: "Eda",                             code: "",     lat: 35.5606, lon: 139.5442, mel: "dt-1e380a", back: "dt-932304", tr: [] },
  { n: 18,   ja: "市が尾",           en: "Ichigao",                         code: "",     lat: 35.5517, lon: 139.5414, mel: "dt-1f8a48", back: "dt-9108e4", tr: [] },
  { n: 19,   ja: "藤が丘",           en: "Fujigaoka",                       code: "",     lat: 35.5449, lon: 139.5276, mel: "dt-f97f99", back: "dt-206f10", tr: [] },
  { n: 20,   ja: "青葉台",           en: "Aobadai",                         code: "",     lat: 35.5428, lon: 139.5172, mel: "dt-1e380a", back: "dt-932304", tr: [] },
  { n: 21,   ja: "田奈",            en: "Tana",                            code: "",     lat: 35.5338, lon: 139.5045, mel: "dt-a52ef5", back: "dt-20069b", tr: [] },
  { n: 22,   ja: "長津田",           en: "Nagatsuta",                       code: "",     lat: 35.5323, lon: 139.4946, mel: "dt-726265", back: "dt-d0b6a3", tr: ["JH", "KD"] },
  { n: 23,   ja: "つくし野",          en: "Tsukushino",                      code: "",     lat: 35.5267, lon: 139.4853, mel: "dt-e73ee0", back: "dt-7be468", tr: [] },
  { n: 24,   ja: "すずかけ台",         en: "Suzukakedai",                     code: "",     lat: 35.5172, lon: 139.4817, mel: "dt-1c3337", back: "dt-61b2d0", tr: [] },
  { n: 25,   ja: "南町田グランベリーパーク",  en: "Minami-machida Grandberry Park",  code: "",     lat: 35.5115, lon: 139.4706, mel: "promisedlandvera", back: "dt-ff0fdc", tr: [] },
  { n: 26,   ja: "つきみ野",          en: "Tsukimino",                       code: "",     lat: 35.5040, lon: 139.4600, mel: "dt-48f56d", back: "dt-e7fd73", tr: [] },
  { n: 27,   ja: "中央林間",          en: "Chuo-rinkan",                     code: "",     lat: 35.5079, lon: 139.4444, mel: "dt-ea887e", tr: ["OE"] }
];
