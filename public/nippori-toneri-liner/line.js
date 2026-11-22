// 都営 日暮里・舎人ライナー NT01 日暮里 → NT13 見沼代親水公園.
// Read by ../shared/app.js. Coordinates and station numbers from the station_database open data (rounded).
window.LINE = {
  code: "NT", ja: "日暮里・舎人ライナー", key: "nt", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 600, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 24 }
};

// Display names for the melody files in ../shared/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = position in riding order (01 日暮里 … 13 見沼代親水公園).
window.STATIONS = [
  { n: 1,    ann: false, ja: "日暮里", en: "Nippori", code: "NPR", lat: 35.7279, lon: 139.7713, mel: null, tr: ["JY", "JJ", "JK", "KS", "KSSA"] },
  { n: 2,    ann: false, ja: "西日暮里", en: "Nishi-Nippori", code: "", lat: 35.7320, lon: 139.7669, mel: null, tr: ["JY", "JK", "C"] },
  { n: 3,    ann: false, ja: "赤土小学校前", en: "Akado-shogakkomae", code: "", lat: 35.7425, lon: 139.7690, mel: null, tr: [] },
  { n: 4,    ann: false, ja: "熊野前", en: "Kumanomae", code: "", lat: 35.7492, lon: 139.7692, mel: null, tr: ["SA"] },
  { n: 5,    ann: false, ja: "足立小台", en: "Adachi-odai", code: "", lat: 35.7547, lon: 139.7704, mel: null, tr: [] },
  { n: 6,    ann: false, ja: "扇大橋", en: "Ogi-ohashi", code: "", lat: 35.7639, lon: 139.7708, mel: null, tr: [] },
  { n: 7,    ann: false, ja: "高野", en: "Koya", code: "", lat: 35.7684, lon: 139.7707, mel: null, tr: [] },
  { n: 8,    ann: false, ja: "江北", en: "Kohoku", code: "", lat: 35.7740, lon: 139.7703, mel: null, tr: [] },
  { n: 9,    ann: false, ja: "西新井大師西", en: "Nishiaraidaishi-nishi", code: "", lat: 35.7815, lon: 139.7701, mel: null, tr: [] },
  { n: 10,   ann: false, ja: "谷在家", en: "Yazaike", code: "", lat: 35.7888, lon: 139.7700, mel: null, tr: [] },
  { n: 11,   ann: false, ja: "舎人公園", en: "Toneri-koen", code: "", lat: 35.7962, lon: 139.7702, mel: null, tr: [] },
  { n: 12,   ann: false, ja: "舎人", en: "Toneri", code: "", lat: 35.8057, lon: 139.7701, mel: null, tr: [] },
  { n: 13,   ann: false, ja: "見沼代親水公園", en: "Minumadai-shinsuikoen", code: "", lat: 35.8145, lon: 139.7707, mel: null, tr: [] }
];
