// 名古屋市営地下鉄上飯田線 K01 上飯田 → K02 平安通 (north → south). Read by ../shared/app.js. Coordinates are approximate.
// Station names follow the 2023 renamings (太閤通, 名古屋城, 熱田神宮伝馬町, 熱田神宮西). Transfers list the lines
// that share the station (栄 ↔ 名鉄瀬戸線 栄町 counts as one interchange).

window.LINE = {
  code: "K", ja: "上飯田線", key: "ngi", loop: false, done: "全駅！",
  map: { type: "fit", even: 1, H: 520, padT: 60, padB: 80, padX: 150, side: "r", hW: 520, hPadX: 110, hLabel: 80 }
};

// Display names for melody files in ../audio/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "../audio/announcements/nagoya-kamiiida-line/NN - <en>.mp3", NN = K number (上飯田 01 … 平安通 02).
window.STATIONS = [
  { n: 1,  ann: false, ja: "上飯田",  en: "Kamiiida",   code: "", lat: 35.2086, lon: 136.9305, mel: null, tr: ["MKM"], thru: ["MKM"] },
  { n: 2,  ann: false, ja: "平安通",  en: "Heian-dori", code: "", lat: 35.2027, lon: 136.9268, mel: null, tr: ["NMJ"] }
];
