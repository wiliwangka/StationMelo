// JR 川越線 大宮 → 川越 → 高麗川. 大宮–川越 trains run through from the 埼京線 (../saikyo-line/). Only 大宮 (JA26) has a number.
// Read by ../shared/app.js. Coordinates and station numbers from the station_database open data (rounded).
window.LINE = {
  code: "", ja: "川越線", key: "kawagoe", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 600, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hAngle: 45, hGap: 16 }
};

// Display names for the melody files in ../shared/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = position in riding order (01 大宮 … 11 高麗川).
window.STATIONS = [
  { n: 26,   ann: false, pre: "JA", ja: "大宮", en: "Omiya", code: "OMY", lat: 35.9064, lon: 139.6241, mel: null, tr: ["SKH", "SKJ", "JU", "JA", "JK", "JS", "TD", "NS", "SKR", "SKY", "SKA"] },
  { n: null, ann: false, ja: "日進", en: "Nisshin", code: "", lat: 35.9316, lon: 139.6061, mel: null, tr: [] },
  { n: null, ann: false, ja: "西大宮", en: "Nishi-Omiya", code: "", lat: 35.9223, lon: 139.5798, mel: null, tr: [] },
  { n: null, ann: false, ja: "指扇", en: "Sashiogi", code: "", lat: 35.9170, lon: 139.5650, mel: null, tr: [] },
  { n: null, ann: false, ja: "南古谷", en: "Minami-Furuya", code: "", lat: 35.9033, lon: 139.5191, mel: null, tr: [] },
  { n: null, ann: false, ja: "川越", en: "Kawagoe", code: "", lat: 35.9067, lon: 139.4831, mel: null, tr: ["TJ"] },
  { n: null, ann: false, ja: "西川越", en: "Nishi-Kawagoe", code: "", lat: 35.9191, lon: 139.4597, mel: null, tr: [] },
  { n: null, ann: false, ja: "的場", en: "Matoba", code: "", lat: 35.9175, lon: 139.4354, mel: null, tr: [] },
  { n: null, ann: false, ja: "笠幡", en: "Kasahata", code: "", lat: 35.9076, lon: 139.4062, mel: null, tr: [] },
  { n: null, ann: false, ja: "武蔵高萩", en: "Musashi-Takahagi", code: "", lat: 35.9017, lon: 139.3711, mel: null, tr: [] },
  { n: null, ann: false, ja: "高麗川", en: "Komagawa", code: "", lat: 35.8963, lon: 139.3381, mel: null, tr: ["HC"] }
];
