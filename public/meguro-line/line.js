// 東急目黒線 MG01 目黒 → MG13 日吉, then on over the 東急新横浜線 to SH01 新綱島 and SH02 新横浜 (`pre: "SH"`).
// Trains run through from 目黒 onto the 南北線 / 三田線. Read by ../shared/app.js. Coordinates are approximate.
window.LINE = {
  code: "MG", ja: "東急目黒線", key: "mg", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 800, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hAngle: 45, hGap: 24 }
};

// Display names for the melody files in ../shared/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = position in riding order (01 目黒 … 15 新横浜).
window.STATIONS = [
  { n: 1,    ann: false, ja: "目黒",     en: "Meguro",          code: "",     lat: 35.6337, lon: 139.7158, mel: null, tr: ["JY", "N", "I"], thru: ["N", "I"] },
  { n: 2,    ann: false, ja: "不動前",    en: "Fudomae",         code: "",     lat: 35.6257, lon: 139.7133, mel: null, tr: [] },
  { n: 3,    ann: false, ja: "武蔵小山",   en: "Musashi-koyama",  code: "",     lat: 35.6206, lon: 139.7043, mel: null, tr: [] },
  { n: 4,    ann: false, ja: "西小山",    en: "Nishi-koyama",    code: "",     lat: 35.6157, lon: 139.6990, mel: null, tr: [] },
  { n: 5,    ann: false, ja: "洗足",     en: "Senzoku",         code: "",     lat: 35.6105, lon: 139.6942, mel: null, tr: [] },
  { n: 6,    ann: false, ja: "大岡山",    en: "Ookayama",        code: "",     lat: 35.6075, lon: 139.6858, mel: null, tr: ["OMT"] },
  { n: 7,    ann: false, ja: "奥沢",     en: "Okusawa",         code: "",     lat: 35.6036, lon: 139.6724, mel: null, tr: [] },
  { n: 8,    ann: false, ja: "田園調布",   en: "Den-en-chofu",    code: "",     lat: 35.5968, lon: 139.6672, mel: null, tr: ["TY"] },
  { n: 9,    ann: false, ja: "多摩川",    en: "Tamagawa",        code: "",     lat: 35.5895, lon: 139.6688, mel: null, tr: ["TY", "TM"] },
  { n: 10,   ann: false, ja: "新丸子",    en: "Shin-maruko",     code: "",     lat: 35.5806, lon: 139.6618, mel: null, tr: ["TY"] },
  { n: 11,   ann: false, ja: "武蔵小杉",   en: "Musashi-kosugi",  code: "",     lat: 35.5763, lon: 139.6596, mel: null, tr: ["TY", "JN", "JO", "JS"] },
  { n: 12,   ann: false, ja: "元住吉",    en: "Motosumiyoshi",   code: "",     lat: 35.5643, lon: 139.6537, mel: null, tr: ["TY"] },
  { n: 13,   ann: false, ja: "日吉",     en: "Hiyoshi",         code: "",     lat: 35.5535, lon: 139.6466, mel: null, tr: ["TY", "YG"] },
  { n: 1,    ann: false, pre: "SH", ja: "新綱島",    en: "Shin-tsunashima", code: "",     lat: 35.5375, lon: 139.6355, mel: null, tr: ["TY"] },
  { n: 2,    ann: false, pre: "SH", ja: "新横浜",    en: "Shin-yokohama",   code: "SYH",  lat: 35.5075, lon: 139.6176, mel: null, tr: ["SKT", "JH", "YB", "SO"], thru: ["SO"] }
];
