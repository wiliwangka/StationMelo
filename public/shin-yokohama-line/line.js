// 東急新横浜線 日吉 → SH02 新綱島 → SH01 新横浜 (the way the 目黒線 / 東横線 trains run on from 日吉). 日吉 is the
// 東急目黒線 / 東横線 station (no SH number), shown with its MG number. At 新横浜 trains run on over the 相鉄新横浜線
// (not on this page): it draws that as a dotted line (`thru`). Read by ../shared/app.js. Coordinates are approximate.
window.LINE = {
  code: "SH", ja: "東急新横浜線", key: "tsh", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.6, H: 600, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 16 }
};

// Display names for the melody files in ../audio/melodies/ (no recordings yet).
window.MELODIES = {};

// Announcements: William's final audio folder (2026-12-12); 日吉 has none (`ann: false`).
// Announcements: "../audio/announcements/shin-yokohama-line/NN - <en>.mp3", NN = position in riding order (01 日吉 … 03 新横浜).
// Melodies (2026-12-13): William's departure-melody folder. `mel` is the tune heard riding ▶, `back` riding ◀ (where the two differ).
Object.assign(window.MELODIES, { tymukaiya: "東横線 発車サイン音 (向谷実)", "ty-f26866": "東横線発車サイン音 (上り)" });
window.STATIONS = [
  { n: 13,   pre: "MG", ann: false, ja: "日吉",   en: "Hiyoshi",       code: "", lat: 35.5535, lon: 139.6466, mel: null, tr: ["TY", "MG", "YG"], thru: ["MG"] },
  { n: 2,    ja: "新綱島", en: "Shin-tsunashima", code: "", lat: 35.5376, lon: 139.6346, mel: "ty-f26866", back: "tymukaiya", tr: ["TY"] },
  { n: 1,    ja: "新横浜", en: "Shin-yokohama",   code: "", lat: 35.5075, lon: 139.6171, mel: "ty-f26866", tr: ["SKT", "YB", "JH", "SO"], thru: ["SO"] }
];
