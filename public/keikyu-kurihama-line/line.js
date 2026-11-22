// 京急久里浜線 KK61 堀ノ内 → KK72 三崎口 (KK62–KK64 are 本線 stations to 浦賀).
// Read by ../shared/app.js. Coordinates and station numbers from the station_database open data (rounded).
window.LINE = {
  code: "KK", ja: "京急久里浜線", key: "kkk", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 600, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hAngle: 45, hGap: 16 }
};

// Display names for the melody files in ../shared/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = position in riding order (01 堀ノ内 … 09 三崎口).
window.STATIONS = [
  { n: 61,   ann: false, ja: "堀ノ内", en: "Horinouchi", code: "", lat: 35.2632, lon: 139.6869, mel: null, tr: ["KK"] },
  { n: 65,   ann: false, ja: "新大津", en: "Shin-otsu", code: "", lat: 35.2570, lon: 139.6902, mel: null, tr: [] },
  { n: 66,   ann: false, ja: "北久里浜", en: "Kitakurihama", code: "", lat: 35.2494, lon: 139.6864, mel: null, tr: [] },
  { n: 67,   ann: false, ja: "京急久里浜", en: "Keikyu Kurihama", code: "", lat: 35.2313, lon: 139.7021, mel: null, tr: ["JO"] },
  { n: 68,   ann: false, ja: "YRP野比", en: "YRP Nobi", code: "", lat: 35.2122, lon: 139.6851, mel: null, tr: [] },
  { n: 69,   ann: false, ja: "京急長沢", en: "Keikyu Nagasawa", code: "", lat: 35.2055, lon: 139.6740, mel: null, tr: [] },
  { n: 70,   ann: false, ja: "津久井浜", en: "Tsukuihama", code: "", lat: 35.1984, lon: 139.6653, mel: null, tr: [] },
  { n: 71,   ann: false, ja: "三浦海岸", en: "Miurakaigan", code: "", lat: 35.1881, lon: 139.6531, mel: null, tr: [] },
  { n: 72,   ann: false, ja: "三崎口", en: "Misakiguchi", code: "", lat: 35.1775, lon: 139.6332, mel: null, tr: [] }
];
