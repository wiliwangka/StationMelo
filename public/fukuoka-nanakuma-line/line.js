// 福岡市地下鉄七隈線 N01 橋本 → N18 博多 (east-bound order). Read by ../shared/app.js. Coordinates are approximate.
// 櫛田神社前 and 博多 opened on 2023-03-27 (extension from 天神南). 天神南 ↔ 空港線 天神 is an official walking
// transfer (STATION_GROUPS in ../shared/lines.js joins the two names); 薬院 and 天神南 are near 西鉄 薬院 / 西鉄福岡(天神).
window.LINE = {
  code: "N", ja: "七隈線", key: "fkn", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.85, H: 780, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../audio/melodies/. None yet: the audio folder has no melody for this line,
// so every `mel` is null.
window.MELODIES = {
  "fkn-4203ce": "七隈線 接近メロディ 博多方面",
  "fkn-907aa4": "七隈線 接近メロディ 橋本方面",};

// Transfer lines only the three 福岡市地下鉄 pages use (all three pages define them, added only where missing).
// The subway lines themselves (FKK, FKH, FKN) are in ../shared/lines.js.
for (const [k, v] of Object.entries({
  JCH: { kind: "jr",   code: "",   color: "#a8a39d", ja: "筑肥線",            en: "Chikuhi Line" },
  NNT: { kind: "fill", code: "T", color: "#d7003a", ja: "西鉄天神大牟田線",  en: "Nishitetsu Tenjin Ōmuta Line" },
  NNK: { kind: "fill", code: "",  color: "#d7003a", ja: "西鉄貝塚線",        en: "Nishitetsu Kaizuka Line" }
})) if (!window.LINES[k]) window.LINES[k] = v;

// Announcements are in for every station.
// Announcements: "../audio/announcements/fukuoka-nanakuma-line/NN - <en>.mp3", NN = N number (01 橋本 … 18 博多).
// Melodies (2026-12-13): William's departure-melody folder. `mel` is the tune heard riding ▶, `back` riding ◀ (where the two differ).
Object.assign(window.MELODIES, {
  "fkn-501e2f": "接近メロディ 橋本方面"
});
window.STATIONS = [
  { n: 1,  ja: "橋本",       en: "Hashimoto",         code: "", lat: 33.5593, lon: 130.3138, mel: "fkn-4203ce", back: "fkn-907aa4", tr: [] },
  { n: 2,  ja: "次郎丸",     en: "Jiromaru",          code: "", lat: 33.5616, lon: 130.3239, mel: "fkn-4203ce", back: "fkn-907aa4", tr: [] },
  { n: 3,  ja: "賀茂",       en: "Kamo",              code: "", lat: 33.5626, lon: 130.3326, mel: "fkn-4203ce", back: "fkn-907aa4", tr: [] },
  { n: 4,  ja: "野芥",       en: "Noke",              code: "", lat: 33.5645, lon: 130.3424, mel: "fkn-4203ce", back: "fkn-907aa4", tr: [] },
  { n: 5,  ja: "梅林",       en: "Umebayashi",        code: "", lat: 33.5615, lon: 130.3518, mel: "fkn-4203ce", back: "fkn-907aa4", tr: [] },
  { n: 6,  ja: "福大前",     en: "Fukudaimae",        code: "", lat: 33.5530, lon: 130.3622, mel: "fkn-4203ce", back: "fkn-907aa4", tr: [] },
  { n: 7,  ja: "七隈",       en: "Nanakuma",          code: "", lat: 33.5520, lon: 130.3698, mel: "fkn-4203ce", back: "fkn-907aa4", tr: [] },
  { n: 8,  ja: "金山",       en: "Kanayama",          code: "", lat: 33.5554, lon: 130.3756, mel: "fkn-4203ce", back: "fkn-907aa4", tr: [] },
  { n: 9,  ja: "茶山",       en: "Chayama",           code: "", lat: 33.5622, lon: 130.3793, mel: "fkn-4203ce", back: "fkn-907aa4", tr: [] },
  { n: 10, ja: "別府",       en: "Befu",              code: "", lat: 33.5698, lon: 130.3794, mel: "fkn-4203ce", back: "fkn-907aa4", tr: [] },
  { n: 11, ja: "六本松",     en: "Ropponmatsu",       code: "", lat: 33.5779, lon: 130.3787, mel: "fkn-4203ce", back: "fkn-907aa4", tr: [] },
  { n: 12, ja: "桜坂",       en: "Sakurazaka",        code: "", lat: 33.5834, lon: 130.3870, mel: "fkn-4203ce", back: "fkn-907aa4", tr: [] },
  { n: 13, ja: "薬院大通",   en: "Yakuin-odori",      code: "", lat: 33.5819, lon: 130.3946, mel: "fkn-4203ce", back: "fkn-907aa4", tr: [] },
  { n: 14, ja: "薬院",       en: "Yakuin",            code: "", lat: 33.5832, lon: 130.4020, mel: "fkn-4203ce", back: "fkn-907aa4", tr: ["NNT"] },
  { n: 15, ja: "渡辺通",     en: "Watanabe-dori",     code: "", lat: 33.5866, lon: 130.4030, mel: "fkn-4203ce", back: "fkn-907aa4", tr: [] },
  { n: 16, ja: "天神南",     en: "Tenjin-minami",     code: "", lat: 33.5878, lon: 130.4010, mel: "fkn-4203ce", back: "fkn-907aa4", tr: ["FKK", "NNT"] },
  { n: 17, ja: "櫛田神社前", en: "Kushidajinja-mae",  code: "", lat: 33.5911, lon: 130.4113, mel: "fkn-4203ce", back: "fkn-907aa4", tr: [] },
  { n: 18, ja: "博多",       en: "Hakata",            code: "", lat: 33.5897, lon: 130.4207, mel: "fkn-4203ce", back: "fkn-907aa4", tr: ["SKS", "SKK", "KGS", "FKY", "FKK"] }
];
