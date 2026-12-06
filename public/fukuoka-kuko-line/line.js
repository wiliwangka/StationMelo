// 福岡市地下鉄空港線 K01 姪浜 → K13 福岡空港 (east-bound order). Read by ../shared/app.js. Coordinates are approximate.
// The 箱崎線 (H01 中洲川端 → H07 貝塚) has its own page (../fukuoka-hakozaki-line/); its trains run through onto this
// line at 中洲川端, which shows it as a transfer chip. `rot: -110` stands the map up with 姪浜 at the bottom; the
// stations past 中洲川端 set `side: "l"`, which the turned-round map shows on the right.
// 天神 ↔ 七隈線 天神南 is an official walking transfer (STATION_GROUPS in ../shared/lines.js joins the two names).
window.LINE = {
  code: "K", ja: "空港線", key: "fkk", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.85, rot: -110, H: 760, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../audio/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// Transfer lines only the three 福岡市地下鉄 pages use (all three pages define them, added only where missing).
// The subway lines themselves (FKK, FKH, FKN) are in ../shared/lines.js.
for (const [k, v] of Object.entries({
  JCH: { kind: "jr",   code: "",   color: "#a8a39d", ja: "筑肥線",            en: "Chikuhi Line" },
  NNT: { kind: "fill", code: "T", color: "#d7003a", ja: "西鉄天神大牟田線",  en: "Nishitetsu Tenjin Ōmuta Line" },
  NNK: { kind: "fill", code: "",  color: "#d7003a", ja: "西鉄貝塚線",        en: "Nishitetsu Kaizuka Line" }
})) if (!window.LINES[k]) window.LINES[k] = v;

// Announcements are in for every station.
// Announcements: "../audio/announcements/fukuoka-kuko-line/NN - <en>.mp3", NN = K number (01 姪浜 … 13 福岡空港).
window.STATIONS = [
  { n: 1,  ja: "姪浜",       en: "Meinohama",       code: "", lat: 33.5838, lon: 130.3243, mel: null, tr: ["JCH"], thru: ["JCH"] },
  { n: 2,  ja: "室見",       en: "Muromi",          code: "", lat: 33.5826, lon: 130.3393, mel: null, tr: [] },
  { n: 3,  ja: "藤崎",       en: "Fujisaki",        code: "", lat: 33.5823, lon: 130.3488, mel: null, tr: [] },
  { n: 4,  ja: "西新",       en: "Nishijin",        code: "", lat: 33.5832, lon: 130.3594, mel: null, tr: [] },
  { n: 5,  ja: "唐人町",     en: "Tojinmachi",      code: "", lat: 33.5865, lon: 130.3727, mel: null, tr: [] },
  { n: 6,  ja: "大濠公園",   en: "Ohorikoen",       code: "", lat: 33.5881, lon: 130.3810, mel: null, tr: [] },
  { n: 7,  ja: "赤坂",       en: "Akasaka",         code: "", lat: 33.5896, lon: 130.3918, mel: null, tr: [] },
  { n: 8,  ja: "天神",       en: "Tenjin",          code: "", lat: 33.5913, lon: 130.3988, mel: null, tr: ["FKN", "NNT"] },
  { n: 9,  ja: "中洲川端",   en: "Nakasu-Kawabata", code: "", lat: 33.5947, lon: 130.4057, mel: null, tr: ["FKH"] },
  { n: 10, side: "l", ja: "祇園",       en: "Gion",            code: "", lat: 33.5925, lon: 130.4147, mel: null, tr: [] },
  { n: 11, side: "l", ja: "博多",       en: "Hakata",          code: "", lat: 33.5897, lon: 130.4207, mel: null, tr: ["SKS", "SKK", "KGS", "FKY", "FKN"] },
  { n: 12, side: "l", ja: "東比恵",     en: "Higashi-Hie",     code: "", lat: 33.5859, lon: 130.4318, mel: null, tr: [] },
  { n: 13, side: "l", ja: "福岡空港",   en: "Fukuokakuko",     code: "", lat: 33.5856, lon: 130.4505, mel: null, tr: [] }
];
