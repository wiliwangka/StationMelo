// 大阪メトロ今里筋線 I11 井高野 → I21 今里 (south-bound order). Read by ../shared/app.js. Coordinates are approximate.
// Transfers follow Osaka Metro's station table; walking-only links to stations under other names are left out,
// except where the two are joined underground (e.g. 梅田 / 東梅田 / 西梅田 / JR大阪 / 北新地). The Osaka Metro
// transfer keys (OMM, OMTN, OMYB, OMCH, OMSN, OMSK, OMNG, OMIM, OMPT) and the Kansai lines are in ../shared/lines.js.
window.LINE = {
  code: "I", ja: "今里筋線", key: "omi", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.8, H: 760, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../audio/melodies/. None yet: the audio folder has no melody for this line,
// so every `mel` is null.
window.MELODIES = {};

// Announcements are in for every station.
// Announcements: "../audio/announcements/osaka-imazatosuji-line/NN - <en>.mp3", NN = I number (11 井高野 … 21 今里).
// Melodies (2026-12-13): William's departure-melody folder. `mel` is the tune heard riding ▶, `back` riding ◀ (where the two differ).
Object.assign(window.MELODIES, {
  "omi-3b436c": "発車メロディ 南行 (汎用)",
  "omi-24f2f0": "発車メロディ 北行 (汎用)"
});
window.STATIONS = [
  { n: 11, ja: "井高野",      en: "Itakano",             code: "", lat: 34.7585, lon: 135.5480, mel: "omi-3b436c", tr: [] },
  { n: 12, ja: "瑞光四丁目",    en: "Zuiko Yonchome",      code: "", lat: 34.7470, lon: 135.5480, mel: "omi-3b436c", back: "omi-24f2f0", tr: [] },
  { n: 13, ja: "だいどう豊里",   en: "Daido-Toyosato",      code: "", lat: 34.7380, lon: 135.5500, mel: "omi-3b436c", back: "omi-24f2f0", tr: [] },
  { n: 14, ja: "太子橋今市",    en: "Taishibashi-Imaichi", code: "", lat: 34.7270, lon: 135.5585, mel: "omi-3b436c", back: "omi-24f2f0", tr: ["OMTN"] },
  { n: 15, ja: "清水",       en: "Shimizu",             code: "", lat: 34.7175, lon: 135.5580, mel: "omi-3b436c", back: "omi-24f2f0", tr: [] },
  { n: 16, ja: "新森古市",     en: "Shinmori-Furuichi",   code: "", lat: 34.7100, lon: 135.5560, mel: "omi-3b436c", back: "omi-24f2f0", tr: [] },
  { n: 17, ja: "関目成育",     en: "Sekime-Seiiku",       code: "", lat: 34.7080, lon: 135.5470, mel: "omi-3b436c", back: "omi-24f2f0", tr: [] },
  { n: 18, ja: "蒲生四丁目",    en: "Gamo Yonchome",       code: "", lat: 34.7000, lon: 135.5450, mel: "omi-3b436c", back: "omi-24f2f0", tr: ["OMNG"] },
  { n: 19, ja: "鴫野",       en: "Shigino",             code: "", lat: 34.6885, lon: 135.5440, mel: "omi-3b436c", back: "omi-24f2f0", tr: ["JWH", "JWF"] },
  { n: 20, ja: "緑橋",       en: "Midoribashi",         code: "", lat: 34.6794, lon: 135.5468, mel: "omi-3b436c", back: "omi-24f2f0", tr: ["OMCH"] },
  { n: 21, ja: "今里",       en: "Imazato",             code: "", lat: 34.6663, lon: 135.5450, mel: "omi-24f2f0", tr: ["OMSN"] }
];
