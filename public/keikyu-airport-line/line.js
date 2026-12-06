// 京急空港線 KK11 京急蒲田 → KK17 羽田空港第1・第2ターミナル.
// Read by ../shared/app.js. Coordinates and station numbers from the station_database open data (rounded).
window.LINE = {
  code: "KK", ja: "京急空港線", key: "kka", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", sceneWarp: 0, even: 0.8, H: 600, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 16 }
};

// Display names for the melody files in ../audio/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "../audio/announcements/keikyu-airport-line/NN - <en>.mp3", NN = position in riding order (01 京急蒲田 … 07 羽田空港第1・第2ターミナル).
window.STATIONS = [
  { n: 11,   ann: false, ja: "京急蒲田", en: "Keikyu-kamata", code: "", lat: 35.5608, lon: 139.7237, mel: null, tr: ["KK"], thru: ["KK"] },
  { n: 12,   ann: false, ja: "糀谷", en: "Kojiya", code: "", lat: 35.5545, lon: 139.7296, mel: null, tr: [] },
  { n: 13,   ann: false, ja: "大鳥居", en: "Otorii", code: "", lat: 35.5525, lon: 139.7394, mel: null, tr: [] },
  { n: 14,   ann: false, ja: "穴守稲荷", en: "Anamori-Inari", code: "", lat: 35.5503, lon: 139.7467, mel: null, tr: [] },
  { n: 15,   ann: false, ja: "天空橋", en: "Tenkubashi", code: "", lat: 35.5489, lon: 139.7542, mel: null, tr: ["MO"] },
  { n: 16,   ann: false, ja: "羽田空港第3ターミナル", en: "Haneda Airport Terminal 3", code: "", lat: 35.5449, lon: 139.7672, mel: null, tr: ["MO"] },
  { n: 17,   ann: false, ja: "羽田空港第1・第2ターミナル", en: "Haneda Airport Terminal 1\u00b72", code: "", lat: 35.5498, lon: 139.7860, mel: null, tr: ["MO"] }
];
