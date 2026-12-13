// 大阪メトロ四つ橋線 Y11 西梅田 → Y21 住之江公園 (south-bound order). Read by ../shared/app.js. Coordinates are approximate.
// Transfers follow Osaka Metro's station table; walking-only links to stations under other names are left out,
// except where the two are joined underground (e.g. 梅田 / 東梅田 / 西梅田 / JR大阪 / 北新地). The Osaka Metro
// transfer keys (OMM, OMTN, OMYB, OMCH, OMSN, OMSK, OMNG, OMIM, OMPT) and the Kansai lines are in ../shared/lines.js.
window.LINE = {
  code: "Y", ja: "四つ橋線", key: "omy", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.8, H: 760, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../audio/melodies/. None yet: the audio folder has no melody for this line,
// so every `mel` is null.
window.MELODIES = {};

// Announcements are in for every station.
// Announcements: "../audio/announcements/osaka-yotsubashi-line/NN - <en>.mp3", NN = Y number (11 西梅田 … 21 住之江公園).
window.STATIONS = [
  { n: 11, ja: "西梅田",     en: "Nishi-Umeda", code: "", lat: 34.6998, lon: 135.4955, mel: null, tr: ["OMM", "OMTN", "JWA", "JWO", "JWG", "JWH", "HKU", "HSM"] },
  { n: 12, ja: "肥後橋",     en: "Higobashi",   code: "", lat: 34.6916, lon: 135.4963, mel: null, tr: ["KHN"] },
  { n: 13, ja: "本町",      en: "Hommachi",    code: "", lat: 34.6826, lon: 135.4972, mel: null, tr: ["OMM", "OMCH"] },
  { n: 14, ja: "四ツ橋",     en: "Yotsubashi",  code: "", lat: 34.6745, lon: 135.4970, mel: null, tr: ["OMM", "OMNG"] },
  { n: 15, ja: "なんば",     en: "Namba",       code: "", lat: 34.6655, lon: 135.4980, mel: null, tr: ["OMM", "OMSN", "NAN", "KNB", "HNB", "JWQ"] },
  { n: 16, ja: "大国町",     en: "Daikokucho",  code: "", lat: 34.6527, lon: 135.4972, mel: null, tr: ["OMM"] },
  { n: 17, ja: "花園町",     en: "Hanazonocho", code: "", lat: 34.6420, lon: 135.4935, mel: null, tr: [] },
  { n: 18, ja: "岸里",      en: "Kishinosato", code: "", lat: 34.6330, lon: 135.4930, mel: null, tr: ["NAN"] },
  { n: 19, ja: "玉出",      en: "Tamade",      code: "", lat: 34.6240, lon: 135.4920, mel: null, tr: [] },
  { n: 20, ja: "北加賀屋",    en: "Kitakagaya",  code: "", lat: 34.6160, lon: 135.4845, mel: null, tr: [] },
  { n: 21, ja: "住之江公園",   en: "Suminoekoen", code: "", lat: 34.6090, lon: 135.4810, mel: null, tr: ["OMPT"] }
];
