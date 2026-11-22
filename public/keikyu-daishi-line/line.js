// 京急大師線 KK20 京急川崎 → KK26 小島新田.
// Read by ../shared/app.js. Coordinates and station numbers from the station_database open data (rounded).
window.LINE = {
  code: "KK", ja: "京急大師線", key: "kkd", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 600, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 16 }
};

// Display names for the melody files in ../shared/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = position in riding order (01 京急川崎 … 07 小島新田).
window.STATIONS = [
  { n: 20,   ann: false, ja: "京急川崎", en: "Keikyu-kawasaki", code: "", lat: 35.5329, lon: 139.7009, mel: null, tr: ["KK", "JK", "JT", "JN"] },
  { n: 21,   ann: false, ja: "港町", en: "Minatocho", code: "", lat: 35.5350, lon: 139.7126, mel: null, tr: [] },
  { n: 22,   ann: false, ja: "鈴木町", en: "Suzukicho", code: "", lat: 35.5354, lon: 139.7207, mel: null, tr: [] },
  { n: 23,   ann: false, ja: "川崎大師", en: "Kawasakidaishi", code: "", lat: 35.5357, lon: 139.7259, mel: null, tr: [] },
  { n: 24,   ann: false, ja: "東門前", en: "Higashimonzen", code: "", lat: 35.5366, lon: 139.7343, mel: null, tr: [] },
  { n: 25,   ann: false, ja: "大師橋", en: "Daishibashi", code: "", lat: 35.5366, lon: 139.7404, mel: null, tr: [] },
  { n: 26,   ann: false, ja: "小島新田", en: "Kojimashinden", code: "", lat: 35.5348, lon: 139.7476, mel: null, tr: [] }
];
