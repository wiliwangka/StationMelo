// つくばエクスプレス TX01 秋葉原 → TX20 つくば. Read by ../shared/app.js. Coordinates are approximate.
window.LINE = {
  code: "TX", ja: "つくばエクスプレス", key: "tx", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.85, H: 900, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for the melody files in ../audio/melodies/ (no recordings yet).
window.MELODIES = {};

// Announcements: William's final audio folder (2026-12-12), one for every station.
//
// Announcements: "../audio/announcements/tsukuba-express/NN - <en>.mp3", NN = position in riding order (01 秋葉原 … 20 つくば).
// Melodies (2026-12-13): William's departure-melody folder. `mel` is the tune heard riding ▶, `back` riding ◀ (where the two differ).
Object.assign(window.MELODIES, {
  "tx-117943": "TX標準1",
  "tx-3c8901": "TX標準2",
  "tx-e3396a": "TX標準3"
});
window.STATIONS = [
  { n: 1,    ja: "秋葉原",          en: "Akihabara",              code: "AKB",  lat: 35.6987, lon: 139.7743, mel: "tx-117943", tr: ["JY", "JK", "JB", "H", "S"] },
  { n: 2,    ja: "新御徒町",         en: "Shin-okachimachi",       code: "",     lat: 35.7070, lon: 139.7814, mel: "tx-117943", back: "tx-3c8901", tr: ["E"] },
  { n: 3,    ja: "浅草",           en: "Asakusa",                code: "",     lat: 35.7138, lon: 139.7924, mel: "tx-117943", back: "tx-3c8901", tr: [] },
  { n: 4,    ja: "南千住",          en: "Minami-senju",           code: "",     lat: 35.7323, lon: 139.7983, mel: "tx-117943", back: "tx-3c8901", tr: ["JJ", "H"] },
  { n: 5,    ja: "北千住",          en: "Kita-senju",             code: "",     lat: 35.7497, lon: 139.8049, mel: "tx-117943", back: "tx-3c8901", tr: ["JJ", "JL", "H", "C", "TSK"] },
  { n: 6,    ja: "青井",           en: "Aoi",                    code: "",     lat: 35.7718, lon: 139.8205, mel: "tx-117943", back: "tx-3c8901", tr: [] },
  { n: 7,    ja: "六町",           en: "Rokucho",                code: "",     lat: 35.7849, lon: 139.8217, mel: "tx-117943", back: "tx-3c8901", tr: [] },
  { n: 8,    ja: "八潮",           en: "Yashio",                 code: "",     lat: 35.8079, lon: 139.8443, mel: "tx-117943", back: "tx-e3396a", tr: [] },
  { n: 9,    ja: "三郷中央",         en: "Misato-chuo",            code: "",     lat: 35.8238, lon: 139.8780, mel: "tx-117943", back: "tx-3c8901", tr: [] },
  { n: 10,   ja: "南流山",          en: "Minami-nagareyama",      code: "",     lat: 35.8384, lon: 139.9035, mel: "tx-117943", back: "tx-3c8901", tr: ["JM"] },
  { n: 11,   ja: "流山セントラルパーク",   en: "Nagareyama-centralpark", code: "",     lat: 35.8543, lon: 139.9134, mel: "tx-117943", back: "tx-3c8901", tr: [] },
  { n: 12,   ja: "流山おおたかの森",     en: "Nagareyama-otakanomori", code: "",     lat: 35.8714, lon: 139.9252, mel: "tx-117943", back: "tx-e3396a", tr: ["TD"] },
  { n: 13,   ja: "柏の葉キャンパス",     en: "Kashiwanoha-campus",     code: "",     lat: 35.8935, lon: 139.9524, mel: "tx-117943", back: "tx-3c8901", tr: [] },
  { n: 14,   ja: "柏たなか",         en: "Kashiwa-tanaka",         code: "",     lat: 35.9137, lon: 139.9586, mel: "tx-117943", back: "tx-3c8901", tr: [] },
  { n: 15,   ja: "守谷",           en: "Moriya",                 code: "",     lat: 35.9502, lon: 139.9919, mel: "tx-117943", back: "tx-e3396a", tr: ["KTD"] },
  { n: 16,   ja: "みらい平",         en: "Miraidaira",             code: "",     lat: 35.9930, lon: 140.0373, mel: "tx-117943", back: "tx-3c8901", tr: [] },
  { n: 17,   ja: "みどりの",         en: "Midorino",               code: "",     lat: 36.0303, lon: 140.0574, mel: "tx-117943", back: "tx-3c8901", tr: [] },
  { n: 18,   ja: "万博記念公園",       en: "Bampaku-kinenkoen",      code: "",     lat: 36.0607, lon: 140.0605, mel: "tx-117943", back: "tx-3c8901", tr: [] },
  { n: 19,   ja: "研究学園",         en: "Kenkyu-gakuen",          code: "",     lat: 36.0815, lon: 140.0827, mel: "tx-117943", back: "tx-3c8901", tr: [] },
  { n: 20,   ja: "つくば",          en: "Tsukuba",                code: "",     lat: 36.0828, lon: 140.1110, mel: "tx-117943", tr: [] }
];
