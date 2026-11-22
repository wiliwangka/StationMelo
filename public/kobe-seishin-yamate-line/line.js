// 神戸市営地下鉄 北神線 + 西神・山手線, one through page: S01 谷上 → S02 新神戸 → S17 西神中央 (west-bound order).
// Trains run through 谷上 – 新神戸 – 西神中央, so the 北神線 (谷上–新神戸, 7.5 km through the 六甲 tunnel) is not a
// separate page. Read by ../shared/app.js. Coordinates are approximate.
window.LINE = {
  code: "S", ja: "西神・山手線", key: "kbs", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.85, H: 760, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../shared/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// Transfer lines only the two 神戸市営地下鉄 pages use (both pages define them, added only where missing).
// KBS (西神・山手線) is defined by the 東海道・山陽新幹線 block in ../shared/lines.js; its page is set there.
for (const [k, v] of Object.entries({
  KBS: { kind: "ring", code: "S",  color: "#00a85f", ja: "神戸市営地下鉄西神・山手線", en: "Kobe Subway Seishin-Yamate Line", page: "../kobe-seishin-yamate-line/" },
  KBK: { kind: "ring", code: "K",  color: "#1e78c8", ja: "神戸市営地下鉄海岸線",       en: "Kobe Subway Kaigan Line", page: "../kobe-kaigan-line/" },
  JWA: { kind: "jr",   code: "A",  color: "#0072bc", ja: "JR京都・神戸線 / 琵琶湖線",  en: "JR Kyōto / Kōbe / Biwako Line" },
  HKKB:{ kind: "fill", code: "HK", color: "#8c1d2f", ja: "阪急神戸線",                 en: "Hankyū Kōbe Line" },
  HSM: { kind: "fill", code: "HS", color: "#0067b0", ja: "阪神本線",                   en: "Hanshin Main Line" },
  KKO: { kind: "fill", code: "",   color: "#7a7a7a", ja: "神戸高速線",                 en: "Kōbe Kōsoku Line" },
  PL:  { kind: "fill", code: "P",  color: "#1e8fd4", ja: "ポートライナー",             en: "Port Liner" },
  SHT: { kind: "fill", code: "KB", color: "#e8541c", ja: "神戸電鉄有馬線",             en: "Shintetsu Arima Line" },
  SYM: { kind: "fill", code: "SY", color: "#e60012", ja: "山陽電鉄本線",               en: "San'yō Electric Railway Main Line" },
  WDM: { kind: "jr",   code: "",   color: "#a8a39d", ja: "和田岬線",                   en: "Wadamisaki Line" }
})) if (!window.LINES[k]) window.LINES[k] = v;

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = S number (01 谷上 … 17 西神中央).
window.STATIONS = [
  { n: 1,  ann: false, ja: "谷上", side: "l",         en: "Tanigami",          code: "", lat: 34.7595, lon: 135.1772, mel: null, tr: ["SHT"] },
  { n: 2,  ann: false, ja: "新神戸", side: "t",       en: "Shin-Kobe",         code: "", lat: 34.7066, lon: 135.1955, mel: null, tr: ["SKT"] },
  { n: 3,  ann: false, ja: "三宮",         en: "Sannomiya",         code: "", lat: 34.6946, lon: 135.1958, mel: null, tr: ["KBK", "JWA", "HKKB", "HSM", "PL"] },
  { n: 4,  ann: false, ja: "県庁前",       en: "Kenchomae",         code: "", lat: 34.6905, lon: 135.1840, mel: null, tr: [] },
  { n: 5,  ann: false, ja: "大倉山",       en: "Okurayama",         code: "", lat: 34.6838, lon: 135.1735, mel: null, tr: [] },
  { n: 6,  ann: false, ja: "湊川公園",     en: "Minatogawa-koen",   code: "", lat: 34.6797, lon: 135.1652, mel: null, tr: ["SHT"] },
  { n: 7,  ann: false, ja: "上沢",         en: "Kamisawa",          code: "", lat: 34.6745, lon: 135.1580, mel: null, tr: [] },
  { n: 8,  ann: false, ja: "長田",         en: "Nagata",            code: "", lat: 34.6680, lon: 135.1517, mel: null, tr: ["KKO"] },
  { n: 9,  ann: false, ja: "新長田",       en: "Shin-Nagata",       code: "", lat: 34.6583, lon: 135.1450, mel: null, tr: ["KBK", "JWA"] },
  { n: 10, ann: false, ja: "板宿",         en: "Itayado",           code: "", lat: 34.6595, lon: 135.1293, mel: null, tr: ["SYM"] },
  { n: 11, ann: false, ja: "妙法寺",       en: "Myohoji",           code: "", lat: 34.6733, lon: 135.1087, mel: null, tr: [] },
  { n: 12, ann: false, ja: "名谷",         en: "Myodani",           code: "", lat: 34.6745, lon: 135.0925, mel: null, tr: [] },
  { n: 13, ann: false, ja: "総合運動公園", en: "Sogo Undo Koen",    code: "", lat: 34.6797, lon: 135.0778, mel: null, tr: [] },
  { n: 14, ann: false, ja: "学園都市",     en: "Gakuen Toshi",      code: "", lat: 34.6870, lon: 135.0655, mel: null, tr: [] },
  { n: 15, ann: false, ja: "伊川谷",       en: "Ikawadani",         code: "", lat: 34.6887, lon: 135.0485, mel: null, tr: [] },
  { n: 16, ann: false, ja: "西神南",       en: "Seishin-minami",    code: "", lat: 34.6993, lon: 135.0337, mel: null, tr: [] },
  { n: 17, ann: false, ja: "西神中央", side: "b",     en: "Seishin-chuo",      code: "", lat: 34.7140, lon: 135.0285, mel: null, tr: [] }
];
