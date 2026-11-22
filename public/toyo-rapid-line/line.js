// 東葉高速線 TR01 西船橋 → TR09 東葉勝田台. Trains run through from the 東西線 (../tozai-line/).
// Read by ../shared/app.js. Coordinates and station numbers from the station_database open data (rounded).
window.LINE = {
  code: "TR", ja: "東葉高速線", key: "tr", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 600, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 16 }
};

// Display names for the melody files in ../shared/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = position in riding order (01 西船橋 … 09 東葉勝田台).
window.STATIONS = [
  { n: 1,    ann: false, ja: "西船橋", en: "Nishi-Funabashi", code: "NFB", lat: 35.7073, lon: 139.9595, mel: null, tr: ["JM", "JB", "T", "JE"] },
  { n: 2,    ann: false, ja: "東海神", en: "Higashi-Kaijin", code: "", lat: 35.7059, lon: 139.9803, mel: null, tr: [] },
  { n: 3,    ann: false, ja: "飯山満", en: "Hasama", code: "", lat: 35.7141, lon: 140.0223, mel: null, tr: [] },
  { n: 4,    ann: false, ja: "北習志野", en: "Kita-Narashino", code: "", lat: 35.7213, lon: 140.0422, mel: null, tr: ["KSMT"] },
  { n: 5,    ann: false, ja: "船橋日大前", en: "Funabashi-Nichidaimae", code: "", lat: 35.7269, lon: 140.0590, mel: null, tr: [] },
  { n: 6,    ann: false, ja: "八千代緑が丘", en: "Yachiyo-Midorigaoka", code: "", lat: 35.7289, lon: 140.0735, mel: null, tr: [] },
  { n: 7,    ann: false, ja: "八千代中央", en: "Yachiyo-Chuo", code: "", lat: 35.7278, lon: 140.1037, mel: null, tr: [] },
  { n: 8,    ann: false, ja: "村上", en: "Murakami", code: "", lat: 35.7237, lon: 140.1184, mel: null, tr: [] },
  { n: 9,    ann: false, ja: "東葉勝田台", en: "Toyo-Katsutadai", code: "", lat: 35.7169, lon: 140.1257, mel: null, tr: [] }
];
