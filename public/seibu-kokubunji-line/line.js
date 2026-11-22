// 西武国分寺線 SK01 国分寺 → SK05 東村山.
// Read by ../shared/app.js. Coordinates and station numbers from the station_database open data (rounded).
window.LINE = {
  code: "SK", ja: "西武国分寺線", key: "sk", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.6, H: 600, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 16 }
};

// Display names for the melody files in ../shared/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = position in riding order (01 国分寺 … 05 東村山).
window.STATIONS = [
  { n: 1,    ann: false, ja: "国分寺", en: "Kokubunji", code: "", lat: 35.7001, lon: 139.4808, mel: null, tr: ["JC", "ST"] },
  { n: 2,    ann: false, ja: "恋ヶ窪", en: "Koigakubo", code: "", lat: 35.7114, lon: 139.4639, mel: null, tr: [] },
  { n: 3,    ann: false, ja: "鷹の台", en: "Takanodai", code: "", lat: 35.7231, lon: 139.4612, mel: null, tr: [] },
  { n: 4,    ann: false, ja: "小川", en: "Ogawa", code: "", lat: 35.7376, lon: 139.4635, mel: null, tr: ["SSH"] },
  { n: 5,    ann: false, ja: "東村山", en: "Higashi-Murayama", code: "", lat: 35.7601, lon: 139.4658, mel: null, tr: ["SS", "SSE"] }
];
