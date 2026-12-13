// 大阪メトロ堺筋線 K11 天神橋筋六丁目 → K20 天下茶屋 (south-bound order). Read by ../shared/app.js. Coordinates are approximate.
// Transfers follow Osaka Metro's station table; walking-only links to stations under other names are left out,
// except where the two are joined underground (e.g. 梅田 / 東梅田 / 西梅田 / JR大阪 / 北新地). The Osaka Metro
// transfer keys (OMM, OMTN, OMYB, OMCH, OMSN, OMSK, OMNG, OMIM, OMPT) and the Kansai lines are in ../shared/lines.js.
// 阪急千里線・京都線 trains run through from 天神橋筋六丁目.
window.LINE = {
  code: "K", ja: "堺筋線", key: "omk", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.8, H: 760, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../audio/melodies/. None yet: the audio folder has no melody for this line,
// so every `mel` is null.
window.MELODIES = {};

// Announcements are in for every station.
// Announcements: "../audio/announcements/osaka-sakaisuji-line/NN - <en>.mp3", NN = K number (11 天神橋筋六丁目 … 20 天下茶屋).
// Melodies (2026-12-13): William's departure-melody folder. `mel` is the tune heard riding ▶, `back` riding ◀ (where the two differ).
Object.assign(window.MELODIES, {
  "omi-3b436c": "発車メロディ 南行 (汎用)",
  "omi-24f2f0": "発車メロディ 北行 (汎用)"
});
window.STATIONS = [
  { n: 11, ja: "天神橋筋六丁目",   en: "Tenjimbashisuji Rokuchome", code: "", lat: 34.7100, lon: 135.5110, mel: "omi-3b436c", tr: ["OMTN", "HKS"], thru: ["HKS"] },
  { n: 12, ja: "扇町",        en: "Ogimachi",                  code: "", lat: 34.7040, lon: 135.5110, mel: "omi-3b436c", back: "omi-24f2f0", tr: ["JWO"] },
  { n: 13, ja: "南森町",       en: "Minami-morimachi",          code: "", lat: 34.6967, lon: 135.5110, mel: "omi-3b436c", back: "omi-24f2f0", tr: ["OMTN", "JWH"] },
  { n: 14, ja: "北浜",        en: "Kitahama",                  code: "", lat: 34.6905, lon: 135.5070, mel: "omi-3b436c", back: "omi-24f2f0", tr: ["KHL"] },
  { n: 15, ja: "堺筋本町",      en: "Sakaisuji-Hommachi",        code: "", lat: 34.6823, lon: 135.5068, mel: "omi-3b436c", back: "omi-24f2f0", tr: ["OMCH"] },
  { n: 16, ja: "長堀橋",       en: "Nagahoribashi",             code: "", lat: 34.6740, lon: 135.5065, mel: "omi-3b436c", back: "omi-24f2f0", tr: ["OMNG"] },
  { n: 17, ja: "日本橋",       en: "Nippombashi",               code: "", lat: 34.6660, lon: 135.5065, mel: "omi-3b436c", back: "omi-24f2f0", tr: ["OMSN", "KNB"] },
  { n: 18, ja: "恵美須町",      en: "Ebisucho",                  code: "", lat: 34.6560, lon: 135.5060, mel: "omi-3b436c", back: "omi-24f2f0", tr: ["HNK"] },
  { n: 19, ja: "動物園前",      en: "Dobutsuen-mae",             code: "", lat: 34.6498, lon: 135.5058, mel: "omi-3b436c", back: "omi-24f2f0", tr: ["OMM", "JWO", "JWQ", "NAN", "HNK"] },
  { n: 20, ja: "天下茶屋",      en: "Tengachaya",                code: "", lat: 34.6370, lon: 135.4995, mel: "omi-24f2f0", tr: ["NAN"] }
];
