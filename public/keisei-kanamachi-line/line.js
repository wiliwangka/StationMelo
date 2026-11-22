// 京成金町線 KS10 京成高砂 → KS51 京成金町.
// Read by ../shared/app.js. Coordinates and station numbers from the station_database open data (rounded).
window.LINE = {
  code: "KS", ja: "京成金町線", key: "kskm", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.6, H: 600, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 16 }
};

// Display names for the melody files in ../shared/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = position in riding order (01 京成高砂 … 03 京成金町).
window.STATIONS = [
  { n: 10,   ann: false, ja: "京成高砂", en: "Keisei Takasago", code: "", lat: 35.7509, lon: 139.8669, mel: null, tr: ["KS", "KSOS", "KSSA", "KSHS"] },
  { n: 50,   ann: false, ja: "柴又", en: "Shibamata", code: "", lat: 35.7563, lon: 139.8752, mel: null, tr: [] },
  { n: 51,   ann: false, ja: "京成金町", en: "Keisei-Kanamachi", code: "", lat: 35.7685, lon: 139.8704, mel: null, tr: [] }
];
