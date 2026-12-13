// 東急目黒線 MG01 目黒 → MG13 日吉. Trains run on from 日吉 over the 東急新横浜線 (新綱島, 新横浜), which is not on
// this page: 日吉 draws it as a dotted line (`thru`).
// Trains run through from 目黒 onto the 南北線 / 三田線. Read by ../shared/app.js. Coordinates are approximate.
window.LINE = {
  code: "MG", ja: "東急目黒線", key: "mg", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 800, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hAngle: 45, hGap: 24 }
};

// Display names for the melody files in ../audio/melodies/ (no recordings yet).
window.MELODIES = {};

// Announcements: William's final audio folder (2026-12-12), one for every station.
//
// Announcements: "../audio/announcements/meguro-line/NN - <en>.mp3", NN = position in riding order (01 目黒 … 13 日吉).
// Melodies (2026-12-13): William's departure-melody folder. `mel` is the tune heard riding ▶, `back` riding ◀ (where the two differ).
Object.assign(window.MELODIES, {
  "mg-9c3553": "目黒線系統発車サイン音 (下り)",
  "mg-86797d": "目黒線系統発車サイン音 (上り)"
});
window.STATIONS = [
  { n: 1,    ja: "目黒",     en: "Meguro",          code: "",     lat: 35.6337, lon: 139.7158, mel: "mg-9c3553", tr: ["JY", "N", "I"], thru: ["N", "I"] },
  { n: 2,    ja: "不動前",    en: "Fudomae",         code: "",     lat: 35.6257, lon: 139.7133, mel: "mg-9c3553", back: "mg-86797d", tr: [] },
  { n: 3,    ja: "武蔵小山",   en: "Musashi-koyama",  code: "",     lat: 35.6206, lon: 139.7043, mel: "mg-9c3553", back: "mg-86797d", tr: [] },
  { n: 4,    ja: "西小山",    en: "Nishi-koyama",    code: "",     lat: 35.6157, lon: 139.6990, mel: "mg-9c3553", back: "mg-86797d", tr: [] },
  { n: 5,    ja: "洗足",     en: "Senzoku",         code: "",     lat: 35.6105, lon: 139.6942, mel: "mg-9c3553", back: "mg-86797d", tr: [] },
  { n: 6,    ja: "大岡山",    en: "Ookayama",        code: "",     lat: 35.6075, lon: 139.6858, mel: "mg-9c3553", back: "mg-86797d", tr: ["OMT"] },
  { n: 7,    ja: "奥沢",     en: "Okusawa",         code: "",     lat: 35.6036, lon: 139.6724, mel: "mg-9c3553", back: "mg-86797d", tr: [] },
  { n: 8,    ja: "田園調布",   en: "Den-en-chofu",    code: "",     lat: 35.5968, lon: 139.6672, mel: "mg-9c3553", back: "mg-86797d", tr: ["TY"] },
  { n: 9,    ja: "多摩川",    en: "Tamagawa",        code: "",     lat: 35.5895, lon: 139.6688, mel: "mg-9c3553", back: "mg-86797d", tr: ["TY", "TM"] },
  { n: 10,   ja: "新丸子",    en: "Shin-maruko",     code: "",     lat: 35.5806, lon: 139.6618, mel: "mg-9c3553", back: "mg-86797d", tr: ["TY"] },
  { n: 11,   ja: "武蔵小杉",   en: "Musashi-kosugi",  code: "",     lat: 35.5763, lon: 139.6596, mel: "mg-9c3553", back: "mg-86797d", tr: ["TY", "JN", "JO", "JS"] },
  { n: 12,   ja: "元住吉",    en: "Motosumiyoshi",   code: "",     lat: 35.5643, lon: 139.6537, mel: "mg-9c3553", back: "mg-86797d", tr: ["TY"] },
  { n: 13,   ja: "日吉",     en: "Hiyoshi",         code: "",     lat: 35.5535, lon: 139.6466, mel: "mg-86797d", tr: ["TY", "TSH", "YG"], thru: ["TSH"] }
];
