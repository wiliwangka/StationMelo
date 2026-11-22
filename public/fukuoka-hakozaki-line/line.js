// 福岡市地下鉄箱崎線 H01 中洲川端 → H07 貝塚 (north-bound order). Read by ../shared/app.js. Coordinates are approximate.
// Most trains run through from 中洲川端 onto the 空港線 (天神, 姪浜, and on to the JR筑肥線).
window.LINE = {
  code: "H", ja: "箱崎線", key: "fkh", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.7, H: 700, padT: 40, padB: 60, padX: 160, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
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
// Announcements: "train announcement/NN - <en>.mp3", NN = H number (01 中洲川端 … 07 貝塚).
window.STATIONS = [
  { n: 1, ann: false, ja: "中洲川端",       en: "Nakasu-Kawabata",        code: "", lat: 33.5947, lon: 130.4057, mel: null, tr: ["FKK"] },
  { n: 2, ann: false, ja: "呉服町",         en: "Gofukumachi",            code: "", lat: 33.5967, lon: 130.4116, mel: null, tr: [] },
  { n: 3, ann: false, ja: "千代県庁口",     en: "Chiyo-Kenchoguchi",      code: "", lat: 33.6030, lon: 130.4182, mel: null, tr: [] },
  { n: 4, ann: false, ja: "馬出九大病院前", en: "Maidashi-Kyudaibyoinmae", code: "", lat: 33.6097, lon: 130.4207, mel: null, tr: [] },
  { n: 5, ann: false, ja: "箱崎宮前",       en: "Hakozakimiyamae",        code: "", lat: 33.6155, lon: 130.4237, mel: null, tr: [] },
  { n: 6, ann: false, ja: "箱崎九大前",     en: "Hakozaki-Kyudaimae",     code: "", lat: 33.6217, lon: 130.4265, mel: null, tr: [] },
  { n: 7, ann: false, ja: "貝塚",           en: "Kaizuka",                code: "", lat: 33.6277, lon: 130.4312, mel: null, tr: ["NNK"] }
];
