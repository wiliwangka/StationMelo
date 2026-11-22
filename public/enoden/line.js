// 江ノ島電鉄線 (江ノ電) EN01 藤沢 → EN15 鎌倉. Read by ../shared/app.js. Coordinates are approximate.
window.LINE = {
  code: "EN", ja: "江ノ島電鉄線", key: "en", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.9, H: 700, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 58, hLabel: 80, hGap: 16 }
};

// Display names for melody files in ../shared/melodies/. None yet: no source found for an Enoden station melody
// (stations use a departure bell / the conductor's signal), so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = EN number (01 藤沢 … 15 鎌倉).
window.STATIONS = [
  { n: 1,  ann: false, ja: "藤沢",         en: "Fujisawa",           code: "", lat: 35.3389, lon: 139.4875, mel: null, tr: ["JT", "JS", "OE"] },
  { n: 2,  ann: false, ja: "石上",         en: "Ishigami",           code: "", lat: 35.3348, lon: 139.4834, mel: null, tr: [] },
  { n: 3,  ann: false, ja: "柳小路",       en: "Yanagikoji",         code: "", lat: 35.3297, lon: 139.4818, mel: null, tr: [] },
  { n: 4,  ann: false, ja: "鵠沼",         en: "Kugenuma",           code: "", lat: 35.3243, lon: 139.4803, mel: null, tr: [] },
  { n: 5,  ann: false, ja: "湘南海岸公園", en: "Shonan-kaigan-koen", code: "", lat: 35.3170, lon: 139.4826, mel: null, tr: [] },
  { n: 6,  ann: false, ja: "江ノ島",       en: "Enoshima",           code: "", lat: 35.3105, lon: 139.4894, mel: null, tr: ["SMR", "OE"] },
  { n: 7,  ann: false, ja: "腰越",         en: "Koshigoe",           code: "", lat: 35.3098, lon: 139.4950, mel: null, tr: [] },
  { n: 8,  ann: false, ja: "鎌倉高校前",   en: "Kamakura-kokomae",   code: "", lat: 35.3066, lon: 139.5004, mel: null, tr: [] },
  { n: 9,  ann: false, ja: "七里ヶ浜",     en: "Shichirigahama",     code: "", lat: 35.3070, lon: 139.5132, mel: null, tr: [] },
  { n: 10, ann: false, ja: "稲村ヶ崎",     en: "Inamuragasaki",      code: "", lat: 35.3062, lon: 139.5258, mel: null, tr: [] },
  { n: 11, ann: false, ja: "極楽寺",       en: "Gokurakuji",         code: "", lat: 35.3104, lon: 139.5310, mel: null, tr: [] },
  { n: 12, ann: false, ja: "長谷",         en: "Hase",               code: "", lat: 35.3124, lon: 139.5359, mel: null, tr: [] },
  { n: 13, ann: false, ja: "由比ヶ浜",     en: "Yuigahama",          code: "", lat: 35.3145, lon: 139.5418, mel: null, tr: [] },
  { n: 14, ann: false, ja: "和田塚",       en: "Wadazuka",           code: "", lat: 35.3163, lon: 139.5458, mel: null, tr: [] },
  { n: 15, ann: false, ja: "鎌倉",         en: "Kamakura",           code: "", lat: 35.3190, lon: 139.5505, mel: null, tr: ["JO", "JS"] }
];
