// 東急こどもの国線 KD01 長津田 → KD03 こどもの国.
// Read by ../shared/app.js. Coordinates and station numbers from the station_database open data (rounded).
window.LINE = {
  code: "KD", ja: "東急こどもの国線", key: "kd", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.6, H: 600, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 16 }
};

// Display names for the melody files in ../audio/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "../audio/announcements/kodomonokuni-line/NN - <en>.mp3", NN = position in riding order (01 長津田 … 03 こどもの国).
window.STATIONS = [
  { n: 1,    ann: false, ja: "長津田", en: "Nagatsuta", code: "", lat: 35.5317, lon: 139.4947, mel: null, tr: ["JH", "DT"] },
  { n: 2,    ann: false, ja: "恩田", en: "Onda", code: "", lat: 35.5455, lon: 139.4921, mel: null, tr: [] },
  { n: 3,    ann: false, ja: "こどもの国", en: "Kodomonokuni", code: "", lat: 35.5580, lon: 139.4867, mel: null, tr: [] }
];
