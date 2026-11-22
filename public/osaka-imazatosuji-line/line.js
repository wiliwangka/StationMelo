// 大阪メトロ今里筋線 I11 井高野 → I21 今里 (south-bound order). Read by ../shared/app.js. Coordinates are approximate.
// Transfers follow Osaka Metro's station table; walking-only links to stations under other names are left out,
// except where the two are joined underground (e.g. 梅田 / 東梅田 / 西梅田 / JR大阪 / 北新地). The Osaka Metro
// transfer keys (OMM, OMTN, OMYB, OMCH, OMSN, OMSK, OMNG, OMIM, OMPT) and the Kansai lines are in ../shared/lines.js.
window.LINE = {
  code: "I", ja: "今里筋線", key: "omi", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.8, H: 760, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../shared/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = I number (11 井高野 … 21 今里).
window.STATIONS = [
  { n: 11, ann: false, ja: "井高野",      en: "Itakano",             code: "", lat: 34.7585, lon: 135.5480, mel: null, tr: [] },
  { n: 12, ann: false, ja: "瑞光四丁目",    en: "Zuiko Yonchome",      code: "", lat: 34.7470, lon: 135.5480, mel: null, tr: [] },
  { n: 13, ann: false, ja: "だいどう豊里",   en: "Daido-Toyosato",      code: "", lat: 34.7380, lon: 135.5500, mel: null, tr: [] },
  { n: 14, ann: false, ja: "太子橋今市",    en: "Taishibashi-Imaichi", code: "", lat: 34.7270, lon: 135.5585, mel: null, tr: ["OMTN"] },
  { n: 15, ann: false, ja: "清水",       en: "Shimizu",             code: "", lat: 34.7175, lon: 135.5580, mel: null, tr: [] },
  { n: 16, ann: false, ja: "新森古市",     en: "Shinmori-Furuichi",   code: "", lat: 34.7100, lon: 135.5560, mel: null, tr: [] },
  { n: 17, ann: false, ja: "関目成育",     en: "Sekime-Seiiku",       code: "", lat: 34.7080, lon: 135.5470, mel: null, tr: [] },
  { n: 18, ann: false, ja: "蒲生四丁目",    en: "Gamo Yonchome",       code: "", lat: 34.7000, lon: 135.5450, mel: null, tr: ["OMNG"] },
  { n: 19, ann: false, ja: "鴫野",       en: "Shigino",             code: "", lat: 34.6885, lon: 135.5440, mel: null, tr: ["JWH", "JWF"] },
  { n: 20, ann: false, ja: "緑橋",       en: "Midoribashi",         code: "", lat: 34.6794, lon: 135.5468, mel: null, tr: ["OMCH"] },
  { n: 21, ann: false, ja: "今里",       en: "Imazato",             code: "", lat: 34.6663, lon: 135.5450, mel: null, tr: ["OMSN"] }
];
