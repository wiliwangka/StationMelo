// 西武多摩湖線 ST01 国分寺 → ST07 多摩湖 (renamed from 西武遊園地 in 2021).
// Read by ../shared/app.js. Coordinates and station numbers from the station_database open data (rounded).
window.LINE = {
  code: "ST", ja: "西武多摩湖線", key: "st", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 600, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 16 }
};

// Display names for the melody files in ../shared/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = position in riding order (01 国分寺 … 07 多摩湖).
window.STATIONS = [
  { n: 1,    ann: false, ja: "国分寺", en: "Kokubunji", code: "", lat: 35.7001, lon: 139.4808, mel: null, tr: ["JC", "SKO"] },
  { n: 2,    ann: false, ja: "一橋学園", en: "Hitotsubashi-Gakuen", code: "", lat: 35.7222, lon: 139.4800, mel: null, tr: [] },
  { n: 3,    ann: false, ja: "青梅街道", en: "Ome-Kaido", code: "", lat: 35.7310, lon: 139.4766, mel: null, tr: [] },
  { n: 4,    ann: false, ja: "萩山", en: "Hagiyama", code: "", lat: 35.7408, lon: 139.4769, mel: null, tr: ["SSH"] },
  { n: 5,    ann: false, ja: "八坂", en: "Yasaka", code: "", lat: 35.7449, lon: 139.4677, mel: null, tr: [] },
  { n: 6,    ann: false, ja: "武蔵大和", en: "Musashi-Yamato", code: "", lat: 35.7564, lon: 139.4440, mel: null, tr: [] },
  { n: 7,    ann: false, ja: "多摩湖", en: "Tamako", code: "", lat: 35.7659, lon: 139.4427, mel: null, tr: ["SYG"] }
];
