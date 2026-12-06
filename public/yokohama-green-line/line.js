// 横浜市営地下鉄グリーンライン G01 中山 → G10 日吉 (riding order). Read by ../shared/app.js. Coordinates are approximate.
// Transfers follow the Yokohama City Transportation Bureau's station table; センター南 / センター北 join the ブルーライン.
window.LINE = {
  code: "G", ja: "グリーンライン", key: "yg", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.9, H: 640, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../audio/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// Transfer lines the two 横浜市営地下鉄 pages use (both pages define them, added only where missing).
for (const [k, v] of Object.entries({
  YG:  { kind: "ring", code: "G",  color: "#00a352", ja: "横浜市営地下鉄グリーンライン", en: "Yokohama Subway Green Line", page: "../yokohama-green-line/" },
  TSH: { kind: "fill", code: "SH", color: "#00a0e9", ja: "東急新横浜線",   en: "Tōkyū Shin-Yokohama Line" },
  SOI: { kind: "fill", code: "SO", color: "#0a3d8f", ja: "相鉄いずみ野線", en: "Sōtetsu Izumino Line" }
})) if (!window.LINES[k]) window.LINES[k] = v;

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "../audio/announcements/yokohama-green-line/NN - <en>.mp3", NN = G number (01 中山 … 10 日吉).
window.STATIONS = [
  { n: 1,  ann: false, ja: "中山",             en: "Nakayama",              code: "", lat: 35.5146, lon: 139.5397, mel: null, tr: ["JH"] },
  { n: 2,  ann: false, ja: "川和町",           en: "Kawawacho",             code: "", lat: 35.5259, lon: 139.5541, mel: null, tr: [] },
  { n: 3,  ann: false, ja: "都筑ふれあいの丘", en: "Tsuzuki-Fureai-no-Oka", code: "", lat: 35.5385, lon: 139.5644, mel: null, tr: [] },
  { n: 4,  ann: false, ja: "センター南",       en: "Center-Minami",         code: "", lat: 35.5455, lon: 139.5739, mel: null, tr: ["YB"] },
  { n: 5,  ann: false, ja: "センター北",       en: "Center-Kita",           code: "", lat: 35.5564, lon: 139.5782, mel: null, tr: ["YB"] },
  { n: 6,  ann: false, ja: "北山田",           en: "Kita-Yamata",           code: "", lat: 35.5618, lon: 139.5926, mel: null, tr: [] },
  { n: 7,  ann: false, ja: "東山田",           en: "Higashi-Yamata",        code: "", lat: 35.5600, lon: 139.6088, mel: null, tr: [] },
  { n: 8,  ann: false, ja: "高田",             en: "Takata",                code: "", lat: 35.5557, lon: 139.6219, mel: null, tr: [] },
  { n: 9,  ann: false, ja: "日吉本町",         en: "Hiyoshi-Honcho",        code: "", lat: 35.5543, lon: 139.6340, mel: null, tr: [] },
  { n: 10, ann: false, ja: "日吉",             en: "Hiyoshi",               code: "", lat: 35.5535, lon: 139.6466, mel: null, tr: ["TY", "MG", "TSH"] }
];
