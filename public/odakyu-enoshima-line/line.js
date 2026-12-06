// 小田急江ノ島線 OH28 相模大野 → OE16 片瀬江ノ島 (相模大野 is on the 小田原線, `pre: "OH"`).
// Read by ../shared/app.js. Coordinates and station numbers from the station_database open data (rounded).
window.LINE = {
  code: "OE", ja: "小田急江ノ島線", key: "oe", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 600, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 24 }
};

// Display names for the melody files in ../audio/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "../audio/announcements/odakyu-enoshima-line/NN - <en>.mp3", NN = position in riding order (01 相模大野 … 17 片瀬江ノ島).
window.STATIONS = [
  { n: 28,   ann: false, pre: "OH", ja: "相模大野", en: "Sagami-ono", code: "", lat: 35.5322, lon: 139.4378, mel: null, tr: ["OH"], thru: ["OH"] },
  { n: 1,    ann: false, ja: "東林間", en: "Higashi-Rinkan", code: "", lat: 35.5205, lon: 139.4389, mel: null, tr: [] },
  { n: 2,    ann: false, ja: "中央林間", en: "Chuo-rinkan", code: "", lat: 35.5081, lon: 139.4441, mel: null, tr: ["DT"] },
  { n: 3,    ann: false, ja: "南林間", en: "Minami-Rinkan", code: "", lat: 35.4956, lon: 139.4479, mel: null, tr: [] },
  { n: 4,    ann: false, ja: "鶴間", en: "Tsuruma", code: "", lat: 35.4906, lon: 139.4506, mel: null, tr: [] },
  { n: 5,    ann: false, ja: "大和", en: "Yamato", code: "", lat: 35.4697, lon: 139.4616, mel: null, tr: ["SO"] },
  { n: 6,    ann: false, ja: "桜ヶ丘", en: "Sakuragaoka", code: "", lat: 35.4505, lon: 139.4657, mel: null, tr: [] },
  { n: 7,    ann: false, ja: "高座渋谷", en: "Koza-Shibuya", code: "", lat: 35.4325, lon: 139.4649, mel: null, tr: [] },
  { n: 8,    ann: false, ja: "長後", en: "Chogo", code: "", lat: 35.4126, lon: 139.4653, mel: null, tr: [] },
  { n: 9,    ann: false, ja: "湘南台", en: "Shonandai", code: "", lat: 35.3965, lon: 139.4665, mel: null, tr: ["SOI", "YB"] },
  { n: 10,   ann: false, ja: "六会日大前", en: "Mutsuai-Nichidai-Mae", code: "", lat: 35.3838, lon: 139.4707, mel: null, tr: [] },
  { n: 11,   ann: false, ja: "善行", en: "Zengyo", code: "", lat: 35.3629, lon: 139.4732, mel: null, tr: [] },
  { n: 12,   ann: false, ja: "藤沢本町", en: "Fujisawa-Hommachi", code: "", lat: 35.3482, lon: 139.4760, mel: null, tr: [] },
  { n: 13,   ann: false, ja: "藤沢", en: "Fujisawa", code: "FJS", lat: 35.3389, lon: 139.4873, mel: null, tr: ["JT", "EN"] },
  { n: 14,   ann: false, ja: "本鵠沼", en: "Hon-Kugenuma", code: "", lat: 35.3311, lon: 139.4754, mel: null, tr: [] },
  { n: 15,   ann: false, ja: "鵠沼海岸", en: "Kugenuma-Kaigan", code: "", lat: 35.3207, lon: 139.4712, mel: null, tr: [] },
  { n: 16,   ann: false, ja: "片瀬江ノ島", en: "Katase-Enoshima", code: "", lat: 35.3093, lon: 139.4829, mel: null, tr: ["EN", "SMR"] }
];
