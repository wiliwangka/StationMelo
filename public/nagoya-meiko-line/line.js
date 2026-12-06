// 名古屋市営地下鉄名港線 E01 金山 → E07 名古屋港 (north → south). Read by ../shared/app.js. Coordinates are approximate.
// Station names follow the 2023 renamings (太閤通, 名古屋城, 熱田神宮伝馬町, 熱田神宮西). Transfers list the lines
// that share the station (栄 ↔ 名鉄瀬戸線 栄町 counts as one interchange).

window.LINE = {
  code: "E", ja: "名港線", key: "ngk", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.6, H: 700, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 60, hLabel: 80 }
};

// Display names for melody files in ../audio/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "../audio/announcements/nagoya-meiko-line/NN - <en>.mp3", NN = E number (金山 01 … 名古屋港 07).
window.STATIONS = [
  { n: 1,  ann: false, ja: "金山",      en: "Kanayama",         code: "", lat: 35.1430, lon: 136.9007, mel: null, tr: ["NMJ", "CA", "CFC", "MNH"], thru: ["NMJ"] },
  { n: 2,  ann: false, ja: "日比野",    en: "Hibino",           code: "", lat: 35.1328, lon: 136.8945, mel: null, tr: [] },
  { n: 3,  ann: false, ja: "六番町",    en: "Rokubancho",       code: "", lat: 35.1237, lon: 136.8900, mel: null, tr: [] },
  { n: 4,  ann: false, ja: "東海通",    en: "Tokai-dori",       code: "", lat: 35.1138, lon: 136.8869, mel: null, tr: [] },
  { n: 5,  ann: false, ja: "港区役所",  en: "Minato Kuyakusho", code: "", lat: 35.1068, lon: 136.8853, mel: null, tr: [] },
  { n: 6,  ann: false, ja: "築地口",    en: "Tsukijiguchi",     code: "", lat: 35.0956, lon: 136.8826, mel: null, tr: [] },
  { n: 7,  ann: false, ja: "名古屋港",  en: "Nagoyako",         code: "", lat: 35.0911, lon: 136.8820, mel: null, tr: [] }
];
