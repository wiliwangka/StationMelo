// ゆりかもめ (東京臨海新交通臨海線) U01 新橋 → U16 豊洲. Read by ../shared/app.js. Coordinates are approximate.
window.LINE = {
  code: "U", ja: "ゆりかもめ", key: "u", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.7, H: 760, padT: 40, padB: 60, padX: 150, rot: 0, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 24 }
};

// Display names for the melody files in ../audio/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "../audio/announcements/yurikamome/NN - <en>.mp3", NN = position in riding order (01 新橋 … 16 豊洲).
window.STATIONS = [
  { n: 1,    ann: false, ja: "新橋",              en: "Shimbashi",                           code: "SMB",  lat: 35.6658, lon: 139.7597, mel: null, tr: ["JY", "JK", "JT", "JO", "G", "A"] },
  { n: 2,    ann: false, ja: "汐留",              en: "Shiodome",                            code: "",     lat: 35.6630, lon: 139.7622, mel: null, tr: ["E"] },
  { n: 3,    ann: false, ja: "竹芝",              en: "Takeshiba",                           code: "",     lat: 35.6565, lon: 139.7620, mel: null, tr: [] },
  { n: 4,    ann: false, ja: "日の出",             en: "Hinode",                              code: "",     lat: 35.6520, lon: 139.7600, mel: null, tr: [] },
  { n: 5,    ann: false, ja: "芝浦ふ頭",            en: "Shibaura-futo",                       code: "",     lat: 35.6430, lon: 139.7575, mel: null, tr: [] },
  { n: 6,    ann: false, ja: "お台場海浜公園",         en: "Odaiba-kaihinkoen",                   code: "",     lat: 35.6297, lon: 139.7787, mel: null, tr: [] },
  { n: 7,    ann: false, ja: "台場",              en: "Daiba",                               code: "",     lat: 35.6258, lon: 139.7714, mel: null, tr: [] },
  { n: 8,    ann: false, ja: "東京国際クルーズターミナル",   en: "Tokyo International Cruise Terminal", code: "",     lat: 35.6188, lon: 139.7713, mel: null, tr: [] },
  { n: 9,    ann: false, ja: "テレコムセンター",        en: "Telecom Center",                      code: "",     lat: 35.6176, lon: 139.7795, mel: null, tr: [] },
  { n: 10,   ann: false, ja: "青海",              en: "Aomi",                                code: "",     lat: 35.6243, lon: 139.7813, mel: null, tr: [] },
  { n: 11,   ann: false, ja: "東京ビッグサイト",        en: "Tokyo Big Sight",                     code: "",     lat: 35.6302, lon: 139.7900, mel: null, tr: [] },
  { n: 12,   ann: false, ja: "有明",              en: "Ariake",                              code: "",     lat: 35.6340, lon: 139.7930, mel: null, tr: [] },
  { n: 13,   ann: false, ja: "有明テニスの森",         en: "Ariake-tennis-no-mori",               code: "",     lat: 35.6406, lon: 139.7899, mel: null, tr: [] },
  { n: 14,   ann: false, ja: "市場前",             en: "Shijo-mae",                           code: "",     lat: 35.6458, lon: 139.7856, mel: null, tr: [] },
  { n: 15,   ann: false, ja: "新豊洲",             en: "Shin-toyosu",                         code: "",     lat: 35.6488, lon: 139.7893, mel: null, tr: [] },
  { n: 16,   ann: false, ja: "豊洲",              en: "Toyosu",                              code: "",     lat: 35.6547, lon: 139.7965, mel: null, tr: ["Y"] }
];
