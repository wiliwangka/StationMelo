// 京王相模原線 KO18 調布 → KO45 橋本 (KO35–KO45; 調布 is on the 京王線).
// Read by ../shared/app.js. Coordinates and station numbers from the station_database open data (rounded).
window.LINE = {
  code: "KO", ja: "京王相模原線", key: "kos", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 600, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hAngle: 45, hGap: 16 }
};

// Display names for the melody files in ../shared/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = position in riding order (01 調布 … 12 橋本).
window.STATIONS = [
  { n: 18,   ann: false, ja: "調布", en: "Chofu", code: "", lat: 35.6522, lon: 139.5440, mel: null, tr: ["KO"] },
  { n: 35,   ann: false, ja: "京王多摩川", en: "Keio-tamagawa", code: "", lat: 35.6445, lon: 139.5366, mel: null, tr: [] },
  { n: 36,   ann: false, ja: "京王稲田堤", en: "Keio-inadazutsumi", code: "", lat: 35.6339, lon: 139.5311, mel: null, tr: [] },
  { n: 37,   ann: false, ja: "京王よみうりランド", en: "Keio-yomiuri-land", code: "", lat: 35.6329, lon: 139.5176, mel: null, tr: [] },
  { n: 38,   ann: false, ja: "稲城", en: "Inagi", code: "", lat: 35.6362, lon: 139.5004, mel: null, tr: [] },
  { n: 39,   ann: false, ja: "若葉台", en: "Wakabadai", code: "", lat: 35.6193, lon: 139.4722, mel: null, tr: [] },
  { n: 40,   ann: false, ja: "京王永山", en: "Keio-nagayama", code: "", lat: 35.6301, lon: 139.4482, mel: null, tr: ["OT"] },
  { n: 41,   ann: false, ja: "京王多摩センター", en: "Keio-tama-center", code: "", lat: 35.6252, lon: 139.4240, mel: null, tr: ["OT", "TT"] },
  { n: 42,   ann: false, ja: "京王堀之内", en: "Keio-horinouchi", code: "", lat: 35.6244, lon: 139.4003, mel: null, tr: [] },
  { n: 43,   ann: false, ja: "南大沢", en: "Minami-osawa", code: "", lat: 35.6141, lon: 139.3798, mel: null, tr: [] },
  { n: 44,   ann: false, ja: "多摩境", en: "Tamasakai", code: "", lat: 35.6018, lon: 139.3670, mel: null, tr: [] },
  { n: 45,   ann: false, ja: "橋本", en: "Hashimoto", code: "", lat: 35.5950, lon: 139.3446, mel: null, tr: ["JH", "SG"] }
];
