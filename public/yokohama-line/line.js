// JR 横浜線 JH13 東神奈川 → JH32 八王子. Read by ../shared/app.js. Coordinates are approximate.
// Many trains run on from 東神奈川 over the 京浜東北・根岸線 to 横浜 / 桜木町 (../keihin-tohoku-line/).
window.LINE = {
  code: "JH", ja: "横浜線", key: "jh", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.85, H: 900, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hAngle: 45, hGap: 26 }
};

// Display names for the melody files in ../audio/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "../audio/announcements/yokohama-line/NN - <en>.mp3", NN = position in riding order (01 東神奈川 … 20 八王子).
window.STATIONS = [
  { n: 13,   ann: false, ja: "東神奈川",      en: "Higashi-kanagawa",  code: "",     lat: 35.4779, lon: 139.6327, mel: null, tr: ["JK", "KK"], thru: ["NGS"] },
  { n: 14,   ann: false, ja: "大口",        en: "Oguchi",            code: "",     lat: 35.4934, lon: 139.6338, mel: null, tr: [] },
  { n: 15,   ann: false, ja: "菊名",        en: "Kikuna",            code: "",     lat: 35.5096, lon: 139.6306, mel: null, tr: ["TY"] },
  { n: 16,   ann: false, ja: "新横浜",       en: "Shin-yokohama",     code: "SYH",  lat: 35.5075, lon: 139.6176, mel: null, tr: ["SKT", "YB", "SO", "TSH"] },
  { n: 17,   ann: false, ja: "小机",        en: "Kozukue",           code: "",     lat: 35.5091, lon: 139.5996, mel: null, tr: [] },
  { n: 18,   ann: false, ja: "鴨居",        en: "Kamoi",             code: "",     lat: 35.5113, lon: 139.5658, mel: null, tr: [] },
  { n: 19,   ann: false, ja: "中山",        en: "Nakayama",          code: "",     lat: 35.5146, lon: 139.5390, mel: null, tr: ["YG"] },
  { n: 20,   ann: false, ja: "十日市場",      en: "Tokaichiba",        code: "",     lat: 35.5256, lon: 139.5170, mel: null, tr: [] },
  { n: 21,   ann: false, ja: "長津田",       en: "Nagatsuta",         code: "",     lat: 35.5323, lon: 139.4946, mel: null, tr: ["DT", "KD"] },
  { n: 22,   ann: false, ja: "成瀬",        en: "Naruse",            code: "",     lat: 35.5361, lon: 139.4725, mel: null, tr: [] },
  { n: 23,   ann: false, ja: "町田",        en: "Machida",           code: "",     lat: 35.5420, lon: 139.4455, mel: null, tr: ["OH"] },
  { n: 24,   ann: false, ja: "古淵",        en: "Kobuchi",           code: "",     lat: 35.5617, lon: 139.4176, mel: null, tr: [] },
  { n: 25,   ann: false, ja: "淵野辺",       en: "Fuchinobe",         code: "",     lat: 35.5689, lon: 139.3946, mel: null, tr: [] },
  { n: 26,   ann: false, ja: "矢部",        en: "Yabe",              code: "",     lat: 35.5762, lon: 139.3842, mel: null, tr: [] },
  { n: 27,   ann: false, ja: "相模原",       en: "Sagamihara",        code: "",     lat: 35.5848, lon: 139.3711, mel: null, tr: [] },
  { n: 28,   ann: false, ja: "橋本",        en: "Hashimoto",         code: "",     lat: 35.5946, lon: 139.3450, mel: null, tr: ["SG", "KOS"] },
  { n: 29,   ann: false, ja: "相原",        en: "Aihara",            code: "",     lat: 35.6067, lon: 139.3315, mel: null, tr: [] },
  { n: 30,   ann: false, ja: "八王子みなみ野",   en: "Hachioji-minamino", code: "",     lat: 35.6328, lon: 139.3318, mel: null, tr: [] },
  { n: 31,   ann: false, ja: "片倉",        en: "Katakura",          code: "",     lat: 35.6390, lon: 139.3412, mel: null, tr: [] },
  { n: 32,   ann: false, ja: "八王子",       en: "Hachioji",          code: "HJJ",  lat: 35.6556, lon: 139.3389, mel: null, tr: ["JC", "HC", "KO"] }
];
