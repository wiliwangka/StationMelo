// 神戸市営地下鉄 西神・山手線 S02 新神戸 → S17 西神中央 (west-bound order). Trains run on from 新神戸 over the 北神線
// to S01 谷上 (7.5 km through the 六甲 tunnel), which is not on this page: 新神戸 draws it as a dotted line (`thru`). Read by ../shared/app.js. Coordinates are approximate.
window.LINE = {
  code: "S", ja: "西神・山手線", key: "kbs", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.85, H: 760, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../audio/melodies/. None yet: every `mel` is null.
window.MELODIES = window.MELODIES || {};

// Transfer lines only the two 神戸市営地下鉄 pages use (both pages define them, added only where missing).
// KBS (西神・山手線) is defined by the 東海道新幹線 block in ../shared/lines.js; its page is set there.
for (const [k, v] of Object.entries({
  KHS: { kind: "ring", code: "S",  color: "#00a85f", ja: "神戸市営地下鉄北神線",       en: "Kobe Subway Hokushin Line" },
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

// Announcements are in for every station.
// Announcements: "../audio/announcements/kobe-seishin-yamate-line/NN - <en>.mp3", NN = S number (02 新神戸 … 17 西神中央).
// Melodies (2026-12-13): William's departure-melody folder. `mel` is the tune heard riding ▶, `back` riding ◀ (where the two differ).
Object.assign(window.MELODIES, {
  "kbs-dcb8fd": "発車予告音 西神中央方面 (下り)",
  "kbs-56fd9d": "発車予告音 谷上方面 (上り)"
});
window.STATIONS = [
  { n: 2,  ja: "新神戸", side: "t",       en: "Shin-Kobe",         code: "", lat: 34.7066, lon: 135.1955, mel: "kbs-dcb8fd", tr: ["SKS", "KHS"], thru: ["KHS"] },
  { n: 3,  ja: "三宮",         en: "Sannomiya",         code: "", lat: 34.6946, lon: 135.1958, mel: "kbs-dcb8fd", back: "kbs-56fd9d", tr: ["KBK", "JWA", "HKKB", "HSM", "PL"] },
  { n: 4,  ja: "県庁前",       en: "Kenchomae",         code: "", lat: 34.6905, lon: 135.1840, mel: "kbs-dcb8fd", back: "kbs-56fd9d", tr: [] },
  { n: 5,  ja: "大倉山",       en: "Okurayama",         code: "", lat: 34.6838, lon: 135.1735, mel: "kbs-dcb8fd", back: "kbs-56fd9d", tr: [] },
  { n: 6,  ja: "湊川公園",     en: "Minatogawa-koen",   code: "", lat: 34.6797, lon: 135.1652, mel: "kbs-dcb8fd", back: "kbs-56fd9d", tr: ["SHT"] },
  { n: 7,  ja: "上沢",         en: "Kamisawa",          code: "", lat: 34.6745, lon: 135.1580, mel: "kbs-dcb8fd", back: "kbs-56fd9d", tr: [] },
  { n: 8,  ja: "長田",         en: "Nagata",            code: "", lat: 34.6680, lon: 135.1517, mel: "kbs-dcb8fd", back: "kbs-56fd9d", tr: ["KKO"] },
  { n: 9,  ja: "新長田",       en: "Shin-Nagata",       code: "", lat: 34.6583, lon: 135.1450, mel: "kbs-dcb8fd", back: "kbs-56fd9d", tr: ["KBK", "JWA"] },
  { n: 10, ja: "板宿",         en: "Itayado",           code: "", lat: 34.6595, lon: 135.1293, mel: "kbs-dcb8fd", back: "kbs-56fd9d", tr: ["SYM"] },
  { n: 11, ja: "妙法寺",       en: "Myohoji",           code: "", lat: 34.6733, lon: 135.1087, mel: "kbs-dcb8fd", back: "kbs-56fd9d", tr: [] },
  { n: 12, ja: "名谷",         en: "Myodani",           code: "", lat: 34.6745, lon: 135.0925, mel: "kbs-dcb8fd", back: "kbs-56fd9d", tr: [] },
  { n: 13, ja: "総合運動公園", en: "Sogo Undo Koen",    code: "", lat: 34.6797, lon: 135.0778, mel: "kbs-dcb8fd", back: "kbs-56fd9d", tr: [] },
  { n: 14, ja: "学園都市",     en: "Gakuen Toshi",      code: "", lat: 34.6870, lon: 135.0655, mel: "kbs-dcb8fd", back: "kbs-56fd9d", tr: [] },
  { n: 15, ja: "伊川谷",       en: "Ikawadani",         code: "", lat: 34.6887, lon: 135.0485, mel: "kbs-dcb8fd", back: "kbs-56fd9d", tr: [] },
  { n: 16, ja: "西神南",       en: "Seishin-minami",    code: "", lat: 34.6993, lon: 135.0337, mel: "kbs-dcb8fd", back: "kbs-56fd9d", tr: [] },
  { n: 17, ja: "西神中央", side: "b",     en: "Seishin-chuo",      code: "", lat: 34.7140, lon: 135.0285, mel: "kbs-56fd9d", tr: [] }
];
