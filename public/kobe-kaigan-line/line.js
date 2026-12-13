// 神戸市営地下鉄海岸線 (夢かもめ) K01 三宮・花時計前 → K10 新長田 (west-bound order, along the port).
// Read by ../shared/app.js. Coordinates are approximate. Not the 京都市営地下鉄烏丸線 (also "K").
window.LINE = {
  code: "K", ja: "海岸線", key: "kbk", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.85, H: 760, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../audio/melodies/. None yet: the audio folder has no melody for this line,
// so every `mel` is null.
window.MELODIES = {};

// Transfer lines only the two 神戸市営地下鉄 pages use (both pages define them, added only where missing).
// KBS (西神・山手線) is defined by the 東海道新幹線 block in ../shared/lines.js; its page is set there.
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

// Announcements are in for every station.
// Announcements: "../audio/announcements/kobe-kaigan-line/NN - <en>.mp3", NN = K number (01 三宮・花時計前 … 10 新長田).
// Melodies (2026-12-13): William's departure-melody folder. `mel` is the tune heard riding ▶, `back` riding ◀ (where the two differ).
Object.assign(window.MELODIES, {
  "kbk-ab334f": "発車予告音 新長田方面 (official 上り)",
  "kbk-38946f": "発車予告音 三宮・花時計前方面 (official 下り)"
});
window.STATIONS = [
  { n: 1,  ja: "三宮・花時計前",   en: "Sannomiya-Hanadokeimae",   code: "", lat: 34.6907, lon: 135.1957, mel: "kbk-ab334f", tr: ["KBS", "JWA", "HKKB", "HSM", "PL"] },
  { n: 2,  ja: "旧居留地・大丸前", en: "Kyukyoryuchi-Daimarumae",  code: "", lat: 34.6884, lon: 135.1882, mel: "kbk-ab334f", back: "kbk-38946f", tr: ["JWA", "HSM"] },
  { n: 3,  ja: "みなと元町",       en: "Minato Motomachi",         code: "", lat: 34.6857, lon: 135.1805, mel: "kbk-ab334f", back: "kbk-38946f", tr: [] },
  { n: 4,  ja: "ハーバーランド",   en: "Harborland",               code: "", lat: 34.6793, lon: 135.1800, mel: "kbk-ab334f", back: "kbk-38946f", tr: ["JWA", "KKO"] },
  { n: 5,  ja: "中央市場前",       en: "Chuo Ichiba-mae",          code: "", lat: 34.6718, lon: 135.1722, mel: "kbk-ab334f", back: "kbk-38946f", tr: [] },
  { n: 6,  ja: "和田岬",           en: "Wadamisaki",               code: "", lat: 34.6603, lon: 135.1712, mel: "kbk-ab334f", back: "kbk-38946f", tr: ["WDM"] },
  { n: 7,  ja: "御崎公園",         en: "Misaki-koen",              code: "", lat: 34.6573, lon: 135.1640, mel: "kbk-ab334f", back: "kbk-38946f", tr: [] },
  { n: 8,  ja: "苅藻",             en: "Karumo",                   code: "", lat: 34.6553, lon: 135.1558, mel: "kbk-ab334f", back: "kbk-38946f", tr: [] },
  { n: 9,  ja: "駒ヶ林",           en: "Komagabayashi",            code: "", lat: 34.6533, lon: 135.1480, mel: "kbk-ab334f", back: "kbk-38946f", tr: [] },
  { n: 10, ja: "新長田", side: "l",           en: "Shin-Nagata",              code: "", lat: 34.6575, lon: 135.1445, mel: "kbk-38946f", tr: ["KBS", "JWA"] }
];
