// 京王井の頭線 IN01 渋谷 → IN17 吉祥寺. Read by ../shared/app.js. Coordinates are approximate.
window.LINE = {
  code: "IN", ja: "京王井の頭線", key: "in", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 760, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 24 }
};

// Display names for the melody files in ../audio/melodies/ (no recordings yet).
window.MELODIES = {};

// Announcements: William's final audio folder (2026-12-12), one for every station.
//
// Announcements: "../audio/announcements/inokashira-line/NN - <en>.mp3", NN = position in riding order (01 渋谷 … 17 吉祥寺).
// Melodies (2026-12-13): William's departure-melody folder. `mel` is the tune heard riding ▶, `back` riding ◀ (where the two differ).
Object.assign(window.MELODIES, {
  "in-4fa879": "京王汎用 接近メロディ (下り)",
  "in-e5ddc1": "京王汎用 接近メロディ (上り)",
  "in-b2e355": "ただ一つ (接近メロディ)",
  "in-69a4dc": "おはなしゆびさん (接近メロディ)"
});
window.STATIONS = [
  { n: 1,    ja: "渋谷",      en: "Shibuya",           code: "SBY",  lat: 35.6588, lon: 139.6990, mel: "in-4fa879", tr: ["JY", "JA", "JS", "G", "Z", "F", "TY", "DT"] },
  { n: 2,    ja: "神泉",      en: "Shinsen",           code: "",     lat: 35.6571, lon: 139.6935, mel: "in-4fa879", back: "in-e5ddc1", tr: [] },
  { n: 3,    ja: "駒場東大前",   en: "Komaba-todaimae",   code: "",     lat: 35.6585, lon: 139.6843, mel: "in-b2e355", tr: [] },
  { n: 4,    ja: "池ノ上",     en: "Ikenoue",           code: "",     lat: 35.6608, lon: 139.6732, mel: "in-4fa879", back: "in-e5ddc1", tr: [] },
  { n: 5,    ja: "下北沢",     en: "Shimo-kitazawa",    code: "",     lat: 35.6613, lon: 139.6670, mel: "in-4fa879", back: "in-e5ddc1", tr: ["OH"] },
  { n: 6,    ja: "新代田",     en: "Shindaita",         code: "",     lat: 35.6626, lon: 139.6606, mel: "in-4fa879", back: "in-e5ddc1", tr: [] },
  { n: 7,    ja: "東松原",     en: "Higashi-matsubara", code: "",     lat: 35.6627, lon: 139.6556, mel: "in-4fa879", back: "in-e5ddc1", tr: [] },
  { n: 8,    ja: "明大前",     en: "Meidaimae",         code: "",     lat: 35.6684, lon: 139.6504, mel: "in-4fa879", back: "in-e5ddc1", tr: ["KO"] },
  { n: 9,    ja: "永福町",     en: "Eifukucho",         code: "",     lat: 35.6760, lon: 139.6430, mel: "in-4fa879", back: "in-e5ddc1", tr: [] },
  { n: 10,   ja: "西永福",     en: "Nishi-eifuku",      code: "",     lat: 35.6788, lon: 139.6343, mel: "in-4fa879", back: "in-e5ddc1", tr: [] },
  { n: 11,   ja: "浜田山",     en: "Hamadayama",        code: "",     lat: 35.6815, lon: 139.6273, mel: "in-4fa879", back: "in-e5ddc1", tr: [] },
  { n: 12,   ja: "高井戸",     en: "Takaido",           code: "",     lat: 35.6833, lon: 139.6150, mel: "in-4fa879", back: "in-e5ddc1", tr: [] },
  { n: 13,   ja: "富士見ヶ丘",   en: "Fujimigaoka",       code: "",     lat: 35.6851, lon: 139.6070, mel: "in-4fa879", back: "in-e5ddc1", tr: [] },
  { n: 14,   ja: "久我山",     en: "Kugayama",          code: "",     lat: 35.6880, lon: 139.5995, mel: "in-69a4dc", tr: [] },
  { n: 15,   ja: "三鷹台",     en: "Mitakadai",         code: "",     lat: 35.6922, lon: 139.5888, mel: "in-4fa879", back: "in-e5ddc1", tr: [] },
  { n: 16,   ja: "井の頭公園",   en: "Inokashira-koen",   code: "",     lat: 35.6975, lon: 139.5826, mel: "in-4fa879", back: "in-e5ddc1", tr: [] },
  { n: 17,   ja: "吉祥寺",     en: "Kichijoji",         code: "KCJ",  lat: 35.7031, lon: 139.5798, mel: "in-e5ddc1", tr: ["JC", "JB"] }
];
