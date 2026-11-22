// 京急逗子線 KK50 金沢八景 → KK53 逗子・葉山.
// Read by ../shared/app.js. Coordinates and station numbers from the station_database open data (rounded).
window.LINE = {
  code: "KK", ja: "京急逗子線", key: "kkz", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.6, H: 600, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hAngle: 45, hGap: 16 }
};

// Display names for the melody files in ../shared/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = position in riding order (01 金沢八景 … 04 逗子・葉山).
window.STATIONS = [
  { n: 50,   ann: false, ja: "金沢八景", en: "Kanazawa-hakkei", code: "", lat: 35.3312, lon: 139.6202, mel: null, tr: ["KK", "KSL"] },
  { n: 51,   ann: false, ja: "六浦", en: "Mutsuura", code: "", lat: 35.3227, lon: 139.6115, mel: null, tr: [] },
  { n: 52,   ann: false, ja: "神武寺", en: "Jimmuji", code: "", lat: 35.3062, lon: 139.5929, mel: null, tr: [] },
  { n: 53,   ann: false, ja: "逗子・葉山", en: "Zushi\u00b7Hayama", code: "", lat: 35.2942, lon: 139.5804, mel: null, tr: ["JO", "JS"] }
];
