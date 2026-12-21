// 東急こどもの国線 KD01 長津田 → KD03 こどもの国.
// Read by ../shared/app.js. Coordinates and station numbers from the station_database open data (rounded).
window.LINE = {
  code: "KD", ja: "東急こどもの国線", key: "kd", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.6, H: 600, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 16 }
};

// Display names for the melody files in ../audio/melodies/ (no recordings yet).
window.MELODIES = {
};

// Announcements: William's final audio folder (2026-12-12), one for every station.
// No melody recordings for this line yet, so every `mel` is null.
// Announcements: "../audio/announcements/kodomonokuni-line/NN - <en>.mp3", NN = position in riding order (01 長津田 … 03 こどもの国).
window.STATIONS = [
  { n: 1,    ja: "長津田", en: "Nagatsuta", code: "", lat: 35.5317, lon: 139.4947, mel: false, tr: ["JH", "DT"] },
  { n: 2,    ja: "恩田", en: "Onda", code: "", lat: 35.5455, lon: 139.4921, mel: false, tr: [] },
  { n: 3,    ja: "こどもの国", en: "Kodomonokuni", code: "", lat: 35.5580, lon: 139.4867, mel: false, tr: [] }
];
