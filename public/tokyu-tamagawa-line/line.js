// 東急多摩川線 TM01 多摩川 → TM07 蒲田.
// Read by ../shared/app.js. Coordinates and station numbers from the station_database open data (rounded).
window.LINE = {
  code: "TM", ja: "東急多摩川線", key: "tm", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 600, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 16 }
};

// Display names for the melody files in ../audio/melodies/ (no recordings yet).
window.MELODIES = {
  "tm-ff923e": "多摩川 5番線 発車ベル",
  "tm-f6a90c": "蒲田 3・4番線 発車ベル",};

// Announcements: William's final audio folder (2026-12-12), one for every station.
// No melody recordings for this line yet, so every `mel` is null.
// Announcements: "../audio/announcements/tokyu-tamagawa-line/NN - <en>.mp3", NN = position in riding order (01 多摩川 … 07 蒲田).
window.STATIONS = [
  { n: 1,    ja: "多摩川", en: "Tamagawa", code: "", lat: 35.5896, lon: 139.6687, mel: "tm-ff923e", tr: ["TY", "MG"] },
  { n: 2,    ja: "沼部", en: "Numabe", code: "", lat: 35.5825, lon: 139.6733, mel: null, tr: [] },
  { n: 3,    ja: "鵜の木", en: "Unoki", code: "", lat: 35.5755, lon: 139.6806, mel: null, tr: [] },
  { n: 4,    ja: "下丸子", en: "Shimomaruko", code: "", lat: 35.5714, lon: 139.6856, mel: null, tr: [] },
  { n: 5,    ja: "武蔵新田", en: "Musashi-nitta", code: "", lat: 35.5678, lon: 139.6925, mel: null, tr: [] },
  { n: 6,    ja: "矢口渡", en: "Yaguchi-no-watashi", code: "", lat: 35.5625, lon: 139.7004, mel: null, tr: [] },
  { n: 7,    ja: "蒲田", en: "Kamata", code: "", lat: 35.5625, lon: 139.7160, mel: "tm-f6a90c", tr: ["JK", "IK"] }
];
