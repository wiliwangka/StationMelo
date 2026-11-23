// 福岡市地下鉄空港線 K01 姪浜 → K13 福岡空港 (east-bound order), plus the 箱崎線 (H02 呉服町 → H07 貝塚) as a branch
// from K09 / H01 中洲川端: one page, since 箱崎線 trains run through onto the 空港線 (天神, 姪浜 and the JR筑肥線).
// The branch stations come last; `from: 8` joins 呉服町 to 中洲川端 (index 8), so the map draws a "Y" and ◀ / ▶ and
// auto mode follow the track (out to 福岡空港, back to 中洲川端, out to 貝塚, back home to 姪浜). `pre: "H"` shows
// their own numbers. The old /fukuoka-hakozaki-line/ URL redirects here (_redirects). Read by ../shared/app.js.
// Coordinates are approximate. `rot: -110` stands the map up with 姪浜 at the bottom so the "Y" opens upwards (箱崎線
// left, 博多 side right); the stations past 中洲川端 set `side: "l"`, which the turned-round map shows on the right.
// 天神 ↔ 七隈線 天神南 is an official walking transfer (STATION_GROUPS in ../shared/lines.js joins the two names).
window.LINE = {
  code: "K", ja: "空港線・箱崎線", key: "fkk", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.85, rot: -110, H: 760, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../shared/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// Transfer lines only the three 福岡市地下鉄 pages use (all three pages define them, added only where missing).
// The subway lines themselves (FKK, FKH, FKN) are in ../shared/lines.js.
for (const [k, v] of Object.entries({
  JCH: { kind: "jr",   code: "",   color: "#a8a39d", ja: "筑肥線",            en: "Chikuhi Line" },
  NNT: { kind: "fill", code: "T", color: "#d7003a", ja: "西鉄天神大牟田線",  en: "Nishitetsu Tenjin Ōmuta Line" },
  NNK: { kind: "fill", code: "",  color: "#d7003a", ja: "西鉄貝塚線",        en: "Nishitetsu Kaizuka Line" }
})) if (!window.LINES[k]) window.LINES[k] = v;

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = K number (01 姪浜 … 13 福岡空港); 箱崎線 stations would need
// LINE.annNo (their H numbers clash with the K numbers).
window.STATIONS = [
  { n: 1,  ann: false, ja: "姪浜",       en: "Meinohama",       code: "", lat: 33.5838, lon: 130.3243, mel: null, tr: ["JCH"] },
  { n: 2,  ann: false, ja: "室見",       en: "Muromi",          code: "", lat: 33.5826, lon: 130.3393, mel: null, tr: [] },
  { n: 3,  ann: false, ja: "藤崎",       en: "Fujisaki",        code: "", lat: 33.5823, lon: 130.3488, mel: null, tr: [] },
  { n: 4,  ann: false, ja: "西新",       en: "Nishijin",        code: "", lat: 33.5832, lon: 130.3594, mel: null, tr: [] },
  { n: 5,  ann: false, ja: "唐人町",     en: "Tojinmachi",      code: "", lat: 33.5865, lon: 130.3727, mel: null, tr: [] },
  { n: 6,  ann: false, ja: "大濠公園",   en: "Ohorikoen",       code: "", lat: 33.5881, lon: 130.3810, mel: null, tr: [] },
  { n: 7,  ann: false, ja: "赤坂",       en: "Akasaka",         code: "", lat: 33.5896, lon: 130.3918, mel: null, tr: [] },
  { n: 8,  ann: false, ja: "天神",       en: "Tenjin",          code: "", lat: 33.5913, lon: 130.3988, mel: null, tr: ["FKN", "NNT"] },
  { n: 9,  ann: false, ja: "中洲川端",   en: "Nakasu-Kawabata", code: "", lat: 33.5947, lon: 130.4057, mel: null, tr: [] },
  { n: 10, ann: false, side: "l", ja: "祇園",       en: "Gion",            code: "", lat: 33.5925, lon: 130.4147, mel: null, tr: [] },
  { n: 11, ann: false, side: "l", ja: "博多",       en: "Hakata",          code: "", lat: 33.5897, lon: 130.4207, mel: null, tr: ["SKT", "SKK", "KGS", "FKY", "FKN"] },
  { n: 12, ann: false, side: "l", ja: "東比恵",     en: "Higashi-Hie",     code: "", lat: 33.5859, lon: 130.4318, mel: null, tr: [] },
  { n: 13, ann: false, side: "l", ja: "福岡空港",   en: "Fukuokakuko",     code: "", lat: 33.5856, lon: 130.4505, mel: null, tr: [] },
  // 箱崎線, riding out from 中洲川端
  { n: 2,  ann: false, pre: "H", from: 8, ja: "呉服町",         en: "Gofukumachi",             code: "", lat: 33.5967, lon: 130.4116, mel: null, tr: [] },
  { n: 3,  ann: false, pre: "H", ja: "千代県庁口",     en: "Chiyo-Kenchoguchi",       code: "", lat: 33.6030, lon: 130.4182, mel: null, tr: [] },
  { n: 4,  ann: false, pre: "H", ja: "馬出九大病院前", en: "Maidashi-Kyudaibyoinmae", code: "", lat: 33.6097, lon: 130.4207, mel: null, tr: [] },
  { n: 5,  ann: false, pre: "H", ja: "箱崎宮前",       en: "Hakozakimiyamae",         code: "", lat: 33.6155, lon: 130.4237, mel: null, tr: [] },
  { n: 6,  ann: false, pre: "H", ja: "箱崎九大前",     en: "Hakozaki-Kyudaimae",      code: "", lat: 33.6217, lon: 130.4265, mel: null, tr: [] },
  { n: 7,  ann: false, pre: "H", ja: "貝塚",           en: "Kaizuka",                 code: "", lat: 33.6277, lon: 130.4312, mel: null, tr: ["NNK"] }
];
