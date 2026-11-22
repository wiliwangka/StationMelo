// JR 相模線 茅ケ崎 → 橋本. No station numbers: `n: null`.
// Read by ../shared/app.js. Coordinates and station numbers from the station_database open data (rounded).
window.LINE = {
  code: "", ja: "相模線", key: "sagami", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 600, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 24 }
};

// Display names for the melody files in ../shared/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = position in riding order (01 茅ケ崎 … 18 橋本).
window.STATIONS = [
  { n: null, ann: false, ja: "茅ケ崎", en: "Chigasaki", code: "", lat: 35.3307, lon: 139.4072, mel: null, tr: ["JT", "JS"] },
  { n: null, ann: false, ja: "北茅ケ崎", en: "Kita-Chigasaki", code: "", lat: 35.3392, lon: 139.4076, mel: null, tr: [] },
  { n: null, ann: false, ja: "香川", en: "Kagawa", code: "", lat: 35.3565, lon: 139.4000, mel: null, tr: [] },
  { n: null, ann: false, ja: "寒川", en: "Samukawa", code: "", lat: 35.3676, lon: 139.3875, mel: null, tr: [] },
  { n: null, ann: false, ja: "宮山", en: "Miyayama", code: "", lat: 35.3823, lon: 139.3796, mel: null, tr: [] },
  { n: null, ann: false, ja: "倉見", en: "Kurami", code: "", lat: 35.3951, lon: 139.3784, mel: null, tr: [] },
  { n: null, ann: false, ja: "門沢橋", en: "Kadosawabashi", code: "", lat: 35.4068, lon: 139.3801, mel: null, tr: [] },
  { n: null, ann: false, ja: "社家", en: "Shake", code: "", lat: 35.4205, lon: 139.3773, mel: null, tr: [] },
  { n: null, ann: false, ja: "厚木", en: "Atsugi", code: "", lat: 35.4438, lon: 139.3786, mel: null, tr: ["OH"] },
  { n: null, ann: false, ja: "海老名", en: "Ebina", code: "", lat: 35.4543, lon: 139.3893, mel: null, tr: ["OH", "SO"] },
  { n: null, ann: false, ja: "入谷", en: "Iriya", code: "", lat: 35.4785, lon: 139.3919, mel: null, tr: [] },
  { n: null, ann: false, ja: "相武台下", en: "Sobudaishita", code: "", lat: 35.4927, lon: 139.3863, mel: null, tr: [] },
  { n: null, ann: false, ja: "下溝", en: "Shimomizo", code: "", lat: 35.5185, lon: 139.3804, mel: null, tr: [] },
  { n: null, ann: false, ja: "原当麻", en: "Harataima", code: "", lat: 35.5290, lon: 139.3754, mel: null, tr: [] },
  { n: null, ann: false, ja: "番田", en: "Banda", code: "", lat: 35.5454, lon: 139.3630, mel: null, tr: [] },
  { n: null, ann: false, ja: "上溝", en: "Kamimizo", code: "", lat: 35.5576, lon: 139.3631, mel: null, tr: [] },
  { n: null, ann: false, ja: "南橋本", en: "Minami-Hashimoto", code: "", lat: 35.5804, lon: 139.3525, mel: null, tr: [] },
  { n: null, ann: false, ja: "橋本", en: "Hashimoto", code: "", lat: 35.5950, lon: 139.3446, mel: null, tr: ["JH", "KOS"] }
];
