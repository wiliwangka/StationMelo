// 東京モノレール羽田空港線 MO01 モノレール浜松町 → MO11 羽田空港第2ターミナル. Read by ../shared/app.js. Coordinates are approximate.
window.LINE = {
  code: "MO", ja: "東京モノレール", key: "mo", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.6, H: 760, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 20 }
};

// Display names for the melody files in ../audio/melodies/ (no recordings yet).
window.MELODIES = {
};

// Announcements: William's final audio folder (2026-12-12), one for every station.
// No melody recordings for this line yet, so every `mel` is null.
// Announcements: "../audio/announcements/tokyo-monorail/NN - <en>.mp3", NN = position in riding order (01 モノレール浜松町 … 11 羽田空港第2ターミナル).
window.STATIONS = [
  { n: 1,    ja: "モノレール浜松町",      en: "Monorail Hamamatsucho",     code: "",     lat: 35.6556, lon: 139.7570, mel: false, tr: ["JY", "JK", "A", "E"] },
  { n: 2,    ja: "天王洲アイル",        en: "Tennozu Isle",              code: "",     lat: 35.6226, lon: 139.7503, mel: false, tr: ["R"] },
  { n: 3,    ja: "大井競馬場前",        en: "Oi Keibajo-mae",            code: "",     lat: 35.5951, lon: 139.7471, mel: false, tr: [] },
  { n: 4,    ja: "流通センター",        en: "Ryutsu Center",             code: "",     lat: 35.5816, lon: 139.7488, mel: false, tr: [] },
  { n: 5,    ja: "昭和島",           en: "Showajima",                 code: "",     lat: 35.5717, lon: 139.7493, mel: false, tr: [] },
  { n: 6,    ja: "整備場",           en: "Seibijo",                   code: "",     lat: 35.5596, lon: 139.7533, mel: false, tr: [] },
  { n: 7,    ja: "天空橋",           en: "Tenkubashi",                code: "",     lat: 35.5494, lon: 139.7543, mel: false, tr: ["KKA"] },
  { n: 8,    ja: "羽田空港第3ターミナル",   en: "Haneda Airport Terminal 3", code: "",     lat: 35.5444, lon: 139.7686, mel: false, tr: ["KKA"] },
  { n: 9,    ja: "新整備場",          en: "Shin-seibijo",              code: "",     lat: 35.5547, lon: 139.7745, mel: false, tr: [] },
  { n: 10,   ja: "羽田空港第1ターミナル",   en: "Haneda Airport Terminal 1", code: "",     lat: 35.5491, lon: 139.7845, mel: false, tr: ["KKA"] },
  { n: 11,   ja: "羽田空港第2ターミナル",   en: "Haneda Airport Terminal 2", code: "",     lat: 35.5505, lon: 139.7883, mel: false, tr: ["KKA"] }
];
