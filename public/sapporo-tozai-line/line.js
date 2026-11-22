// 札幌市営地下鉄東西線 T01 宮の沢 → T19 新さっぽろ (east-bound order). Not the 東京メトロ東西線 (../tozai-line/, key tozai),
// the 京都市営地下鉄東西線 (../kyoto-tozai-line/) or the 仙台市地下鉄東西線 (../sendai-tozai-line/, key sdt).
// Read by ../shared/app.js. Coordinates are approximate. Transfers follow the 札幌市交通局 station table: 大通 joins
// the 南北線 / 東豊線 and the 市電 (西4丁目), 西11丁目 the 市電 (中央区役所前), 新さっぽろ the JR千歳線 (新札幌).
window.LINE = {
  code: "T", ja: "東西線", key: "spt", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.95, H: 640, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../shared/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = T number (01 宮の沢 … 19 新さっぽろ).
// SPN / SPT / SPH (the three 札幌市営地下鉄 lines), SPS (市電) and the JR keys come from ../shared/lines.js.
window.STATIONS = [
  { n: 1,  ann: false, ja: "宮の沢",         en: "Miyanosawa",      code: "", lat: 43.0896, lon: 141.2775, mel: null, tr: [] },
  { n: 2,  ann: false, ja: "発寒南",         en: "Hassamu-minami",  code: "", lat: 43.0834, lon: 141.2885, mel: null, tr: [] },
  { n: 3,  ann: false, ja: "琴似",           en: "Kotoni",          code: "", lat: 43.0785, lon: 141.3016, mel: null, tr: [] },
  { n: 4,  ann: false, ja: "二十四軒",       en: "Nijuyon-ken",     code: "", lat: 43.0717, lon: 141.3104, mel: null, tr: [] },
  { n: 5,  ann: false, ja: "西28丁目",     en: "Nishi-28-chome",  code: "", lat: 43.0614, lon: 141.3117, side: "l", mel: null, tr: [] },
  { n: 6,  ann: false, ja: "円山公園",       en: "Maruyama-koen",   code: "", lat: 43.0570, lon: 141.3190, mel: null, tr: [] },
  { n: 7,  ann: false, ja: "西18丁目",     en: "Nishi-18-chome",  code: "", lat: 43.0576, lon: 141.3305, mel: null, tr: ["SPS"] },
  { n: 8,  ann: false, ja: "西11丁目",     en: "Nishi-11-chome",  code: "", lat: 43.0583, lon: 141.3428, mel: null, tr: ["SPS"] },
  { n: 9,  ann: false, ja: "大通",           en: "Odori",           code: "", lat: 43.0600, lon: 141.3545, mel: null, tr: ["SPN", "SPH", "SPS"] },
  { n: 10, ann: false, ja: "バスセンター前", en: "Bus Center-mae",  code: "", lat: 43.0609, lon: 141.3631, mel: null, tr: [] },
  { n: 11, ann: false, ja: "菊水",           en: "Kikusui",         code: "", lat: 43.0578, lon: 141.3747, mel: null, tr: [] },
  { n: 12, ann: false, ja: "東札幌",         en: "Higashi-Sapporo", code: "", lat: 43.0500, lon: 141.3837, mel: null, tr: [] },
  { n: 13, ann: false, ja: "白石",           en: "Shiroishi",       code: "", lat: 43.0454, lon: 141.3930, mel: null, tr: [] },
  { n: 14, ann: false, ja: "南郷7丁目",     en: "Nango-7-chome",   code: "", lat: 43.0412, lon: 141.4029, mel: null, tr: [] },
  { n: 15, ann: false, ja: "南郷13丁目",   en: "Nango-13-chome",  code: "", lat: 43.0369, lon: 141.4131, mel: null, tr: [] },
  { n: 16, ann: false, ja: "南郷18丁目",   en: "Nango-18-chome",  code: "", lat: 43.0330, lon: 141.4238, mel: null, tr: [] },
  { n: 17, ann: false, ja: "大谷地",         en: "Oyachi",          code: "", lat: 43.0302, lon: 141.4360, mel: null, tr: [] },
  { n: 18, ann: false, ja: "ひばりが丘",     en: "Hibarigaoka",     code: "", lat: 43.0340, lon: 141.4581, mel: null, tr: [] },
  { n: 19, ann: false, ja: "新さっぽろ",     en: "Shin-Sapporo",    code: "", lat: 43.0388, lon: 141.4730, mel: null, tr: ["CTL"] }
];
