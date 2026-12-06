// 京王井の頭線 IN01 渋谷 → IN17 吉祥寺. Read by ../shared/app.js. Coordinates are approximate.
window.LINE = {
  code: "IN", ja: "京王井の頭線", key: "in", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 760, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 24 }
};

// Display names for the melody files in ../audio/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "../audio/announcements/inokashira-line/NN - <en>.mp3", NN = position in riding order (01 渋谷 … 17 吉祥寺).
window.STATIONS = [
  { n: 1,    ann: false, ja: "渋谷",      en: "Shibuya",           code: "SBY",  lat: 35.6588, lon: 139.6990, mel: null, tr: ["JY", "JA", "JS", "G", "Z", "F", "TY", "DT"] },
  { n: 2,    ann: false, ja: "神泉",      en: "Shinsen",           code: "",     lat: 35.6571, lon: 139.6935, mel: null, tr: [] },
  { n: 3,    ann: false, ja: "駒場東大前",   en: "Komaba-todaimae",   code: "",     lat: 35.6585, lon: 139.6843, mel: null, tr: [] },
  { n: 4,    ann: false, ja: "池ノ上",     en: "Ikenoue",           code: "",     lat: 35.6608, lon: 139.6732, mel: null, tr: [] },
  { n: 5,    ann: false, ja: "下北沢",     en: "Shimo-kitazawa",    code: "",     lat: 35.6613, lon: 139.6670, mel: null, tr: ["OH"] },
  { n: 6,    ann: false, ja: "新代田",     en: "Shindaita",         code: "",     lat: 35.6626, lon: 139.6606, mel: null, tr: [] },
  { n: 7,    ann: false, ja: "東松原",     en: "Higashi-matsubara", code: "",     lat: 35.6627, lon: 139.6556, mel: null, tr: [] },
  { n: 8,    ann: false, ja: "明大前",     en: "Meidaimae",         code: "",     lat: 35.6684, lon: 139.6504, mel: null, tr: ["KO"] },
  { n: 9,    ann: false, ja: "永福町",     en: "Eifukucho",         code: "",     lat: 35.6760, lon: 139.6430, mel: null, tr: [] },
  { n: 10,   ann: false, ja: "西永福",     en: "Nishi-eifuku",      code: "",     lat: 35.6788, lon: 139.6343, mel: null, tr: [] },
  { n: 11,   ann: false, ja: "浜田山",     en: "Hamadayama",        code: "",     lat: 35.6815, lon: 139.6273, mel: null, tr: [] },
  { n: 12,   ann: false, ja: "高井戸",     en: "Takaido",           code: "",     lat: 35.6833, lon: 139.6150, mel: null, tr: [] },
  { n: 13,   ann: false, ja: "富士見ヶ丘",   en: "Fujimigaoka",       code: "",     lat: 35.6851, lon: 139.6070, mel: null, tr: [] },
  { n: 14,   ann: false, ja: "久我山",     en: "Kugayama",          code: "",     lat: 35.6880, lon: 139.5995, mel: null, tr: [] },
  { n: 15,   ann: false, ja: "三鷹台",     en: "Mitakadai",         code: "",     lat: 35.6922, lon: 139.5888, mel: null, tr: [] },
  { n: 16,   ann: false, ja: "井の頭公園",   en: "Inokashira-koen",   code: "",     lat: 35.6975, lon: 139.5826, mel: null, tr: [] },
  { n: 17,   ann: false, ja: "吉祥寺",     en: "Kichijoji",         code: "KCJ",  lat: 35.7031, lon: 139.5798, mel: null, tr: ["JC", "JB"] }
];
