// 西武多摩川線 SW01 武蔵境 → SW06 是政.
// Read by ../shared/app.js. Coordinates and station numbers from the station_database open data (rounded).
window.LINE = {
  code: "SW", ja: "西武多摩川線", key: "sw", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.6, H: 600, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hAngle: 45, hGap: 16 }
};

// Display names for the melody files in ../shared/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = position in riding order (01 武蔵境 … 06 是政).
window.STATIONS = [
  { n: 1,    ann: false, ja: "武蔵境", en: "Musashi-Sakai", code: "", lat: 35.7021, lon: 139.5434, mel: null, tr: ["JC"] },
  { n: 2,    ann: false, ja: "新小金井", en: "Shin-Koganei", code: "", lat: 35.6959, lon: 139.5266, mel: null, tr: [] },
  { n: 3,    ann: false, ja: "多磨", en: "Tama", code: "", lat: 35.6768, lon: 139.5171, mel: null, tr: [] },
  { n: 4,    ann: false, ja: "白糸台", en: "Shiraitodai", code: "", lat: 35.6665, lon: 139.5099, mel: null, tr: [] },
  { n: 5,    ann: false, ja: "競艇場前", en: "Kyoteijo-Mae", code: "", lat: 35.6562, lon: 139.4997, mel: null, tr: [] },
  { n: 6,    ann: false, ja: "是政", en: "Koremasa", code: "", lat: 35.6562, lon: 139.4886, mel: null, tr: [] }
];
