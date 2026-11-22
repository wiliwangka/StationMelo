// 大阪メトロ堺筋線 K11 天神橋筋六丁目 → K20 天下茶屋 (south-bound order). Read by ../shared/app.js. Coordinates are approximate.
// Transfers follow Osaka Metro's station table; walking-only links to stations under other names are left out,
// except where the two are joined underground (e.g. 梅田 / 東梅田 / 西梅田 / JR大阪 / 北新地). The Osaka Metro
// transfer keys (OMM, OMTN, OMYB, OMCH, OMSN, OMSK, OMNG, OMIM, OMPT) and the Kansai lines are in ../shared/lines.js.
// 阪急千里線・京都線 trains run through from 天神橋筋六丁目.
window.LINE = {
  code: "K", ja: "堺筋線", key: "omk", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.8, H: 760, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../shared/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = K number (11 天神橋筋六丁目 … 20 天下茶屋).
window.STATIONS = [
  { n: 11, ann: false, ja: "天神橋筋六丁目",   en: "Tenjimbashisuji Rokuchome", code: "", lat: 34.7100, lon: 135.5110, mel: null, tr: ["OMTN", "HKS"] },
  { n: 12, ann: false, ja: "扇町",        en: "Ogimachi",                  code: "", lat: 34.7040, lon: 135.5110, mel: null, tr: ["JWO"] },
  { n: 13, ann: false, ja: "南森町",       en: "Minami-morimachi",          code: "", lat: 34.6967, lon: 135.5110, mel: null, tr: ["OMTN", "JWH"] },
  { n: 14, ann: false, ja: "北浜",        en: "Kitahama",                  code: "", lat: 34.6905, lon: 135.5070, mel: null, tr: ["KHL"] },
  { n: 15, ann: false, ja: "堺筋本町",      en: "Sakaisuji-Hommachi",        code: "", lat: 34.6823, lon: 135.5068, mel: null, tr: ["OMCH"] },
  { n: 16, ann: false, ja: "長堀橋",       en: "Nagahoribashi",             code: "", lat: 34.6740, lon: 135.5065, mel: null, tr: ["OMNG"] },
  { n: 17, ann: false, ja: "日本橋",       en: "Nippombashi",               code: "", lat: 34.6660, lon: 135.5065, mel: null, tr: ["OMSN", "KIN"] },
  { n: 18, ann: false, ja: "恵美須町",      en: "Ebisucho",                  code: "", lat: 34.6560, lon: 135.5060, mel: null, tr: ["HNK"] },
  { n: 19, ann: false, ja: "動物園前",      en: "Dobutsuen-mae",             code: "", lat: 34.6498, lon: 135.5058, mel: null, tr: ["OMM", "JWO", "JWQ", "NAN", "HNK"] },
  { n: 20, ann: false, ja: "天下茶屋",      en: "Tengachaya",                code: "", lat: 34.6370, lon: 135.4995, mel: null, tr: ["NAN"] }
];
