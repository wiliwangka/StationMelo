// 小田急多摩線 OH23 新百合ヶ丘 → OT07 唐木田 (新百合ヶ丘 is on the 小田原線, `pre: "OH"`).
// Read by ../shared/app.js. Coordinates and station numbers from the station_database open data (rounded).
window.LINE = {
  code: "OT", ja: "小田急多摩線", key: "ot", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 600, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 16 }
};

// Display names for the melody files in ../shared/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = position in riding order (01 新百合ヶ丘 … 08 唐木田).
window.STATIONS = [
  { n: 23,   ann: false, pre: "OH", ja: "新百合ヶ丘", en: "Shin-yurigaoka", code: "", lat: 35.6037, lon: 139.5076, mel: null, tr: ["OH"] },
  { n: 1,    ann: false, ja: "五月台", en: "Satsukidai", code: "", lat: 35.6002, lon: 139.4935, mel: null, tr: [] },
  { n: 2,    ann: false, ja: "栗平", en: "Kurihira", code: "", lat: 35.6057, lon: 139.4813, mel: null, tr: [] },
  { n: 3,    ann: false, ja: "黒川", en: "Kurokawa", code: "", lat: 35.6132, lon: 139.4707, mel: null, tr: [] },
  { n: 4,    ann: false, ja: "はるひ野", en: "Haruhino", code: "", lat: 35.6189, lon: 139.4645, mel: null, tr: [] },
  { n: 5,    ann: false, ja: "小田急永山", en: "Odakyu-Nagayama", code: "", lat: 35.6300, lon: 139.4479, mel: null, tr: ["KOS"] },
  { n: 6,    ann: false, ja: "小田急多摩センター", en: "Odakyu Tama Center", code: "", lat: 35.6249, lon: 139.4243, mel: null, tr: ["KOS", "TT"] },
  { n: 7,    ann: false, ja: "唐木田", en: "Karakida", code: "", lat: 35.6167, lon: 139.4116, mel: null, tr: [] }
];
