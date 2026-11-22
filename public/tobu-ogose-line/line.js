// 東武越生線 TJ26 坂戸 → TJ47 越生 (坂戸 is on the 東上線).
// Read by ../shared/app.js. Coordinates and station numbers from the station_database open data (rounded).
window.LINE = {
  code: "TJ", ja: "東武越生線", key: "tjo", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 600, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 16 }
};

// Display names for the melody files in ../shared/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = position in riding order (01 坂戸 … 08 越生).
window.STATIONS = [
  { n: 26,   ann: false, ja: "坂戸", en: "Sakado", code: "", lat: 35.9572, lon: 139.3940, mel: null, tr: ["TJ"] },
  { n: 41,   ann: false, ja: "一本松", en: "Ippommatsu", code: "", lat: 35.9401, lon: 139.3701, mel: null, tr: [] },
  { n: 42,   ann: false, ja: "西大家", en: "Nishi-oya", code: "", lat: 35.9317, lon: 139.3563, mel: null, tr: [] },
  { n: 43,   ann: false, ja: "川角", en: "Kawakado", code: "", lat: 35.9374, lon: 139.3464, mel: null, tr: [] },
  { n: 44,   ann: false, ja: "武州長瀬", en: "Bushu-nagase", code: "", lat: 35.9420, lon: 139.3256, mel: null, tr: [] },
  { n: 45,   ann: false, ja: "東毛呂", en: "Higashi-moro", code: "", lat: 35.9471, lon: 139.3153, mel: null, tr: [] },
  { n: 46,   ann: false, ja: "武州唐沢", en: "Bushu-karasawa", code: "", lat: 35.9521, lon: 139.3091, mel: null, tr: [] },
  { n: 47,   ann: false, ja: "越生", en: "Ogose", code: "", lat: 35.9626, lon: 139.2994, mel: null, tr: ["HC"] }
];
