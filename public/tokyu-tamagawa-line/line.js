// 東急多摩川線 TM01 多摩川 → TM07 蒲田.
// Read by ../shared/app.js. Coordinates and station numbers from the station_database open data (rounded).
window.LINE = {
  code: "TM", ja: "東急多摩川線", key: "tm", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 600, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 16 }
};

// Display names for the melody files in ../audio/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "../audio/announcements/tokyu-tamagawa-line/NN - <en>.mp3", NN = position in riding order (01 多摩川 … 07 蒲田).
window.STATIONS = [
  { n: 1,    ann: false, ja: "多摩川", en: "Tamagawa", code: "", lat: 35.5896, lon: 139.6687, mel: null, tr: ["TY", "MG"] },
  { n: 2,    ann: false, ja: "沼部", en: "Numabe", code: "", lat: 35.5825, lon: 139.6733, mel: null, tr: [] },
  { n: 3,    ann: false, ja: "鵜の木", en: "Unoki", code: "", lat: 35.5755, lon: 139.6806, mel: null, tr: [] },
  { n: 4,    ann: false, ja: "下丸子", en: "Shimomaruko", code: "", lat: 35.5714, lon: 139.6856, mel: null, tr: [] },
  { n: 5,    ann: false, ja: "武蔵新田", en: "Musashi-nitta", code: "", lat: 35.5678, lon: 139.6925, mel: null, tr: [] },
  { n: 6,    ann: false, ja: "矢口渡", en: "Yaguchi-no-watashi", code: "", lat: 35.5625, lon: 139.7004, mel: null, tr: [] },
  { n: 7,    ann: false, ja: "蒲田", en: "Kamata", code: "", lat: 35.5625, lon: 139.7160, mel: null, tr: ["JK", "IK"] }
];
