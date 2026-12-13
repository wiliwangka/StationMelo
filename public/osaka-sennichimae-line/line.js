// 大阪メトロ千日前線 S11 野田阪神 → S24 南巽 (east-bound order). Read by ../shared/app.js. Coordinates are approximate.
// Transfers follow Osaka Metro's station table; walking-only links to stations under other names are left out,
// except where the two are joined underground (e.g. 梅田 / 東梅田 / 西梅田 / JR大阪 / 北新地). The Osaka Metro
// transfer keys (OMM, OMTN, OMYB, OMCH, OMSN, OMSK, OMNG, OMIM, OMPT) and the Kansai lines are in ../shared/lines.js.
window.LINE = {
  code: "S", ja: "千日前線", key: "oms", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.8, H: 760, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../audio/melodies/. None yet: the audio folder has no melody for this line,
// so every `mel` is null.
window.MELODIES = {};

// Announcements are in for every station.
// Announcements: "../audio/announcements/osaka-sennichimae-line/NN - <en>.mp3", NN = S number (11 野田阪神 … 24 南巽).
// Melodies (2026-12-13): William's departure-melody folder. `mel` is the tune heard riding ▶, `back` riding ◀ (where the two differ).
Object.assign(window.MELODIES, {
  "omi-3b436c": "発車メロディ 南行 (汎用)",
  "omi-24f2f0": "発車メロディ 北行 (汎用)"
});
window.STATIONS = [
  { n: 11, ja: "野田阪神",    en: "Nodahanshin",        code: "", lat: 34.6943, lon: 135.4740, mel: "omi-3b436c", tr: ["HSM", "JWH"] },
  { n: 12, ja: "玉川",      en: "Tamagawa",           code: "", lat: 34.6905, lon: 135.4785, mel: "omi-3b436c", back: "omi-24f2f0", tr: ["JWO"] },
  { n: 13, ja: "阿波座",     en: "Awaza",              code: "", lat: 34.6815, lon: 135.4880, mel: "omi-3b436c", back: "omi-24f2f0", tr: ["OMCH"] },
  { n: 14, ja: "西長堀",     en: "Nishi-Nagahori",     code: "", lat: 34.6745, lon: 135.4880, mel: "omi-3b436c", back: "omi-24f2f0", tr: ["OMNG"] },
  { n: 15, ja: "桜川",      en: "Sakuragawa",         code: "", lat: 34.6680, lon: 135.4880, mel: "omi-3b436c", back: "omi-24f2f0", tr: ["HNB"] },
  { n: 16, ja: "なんば",     en: "Namba",              code: "", lat: 34.6650, lon: 135.5010, mel: "omi-3b436c", back: "omi-24f2f0", tr: ["OMM", "OMYB", "NAN", "KNB", "HNB", "JWQ"] },
  { n: 17, ja: "日本橋",     en: "Nippombashi",        code: "", lat: 34.6660, lon: 135.5065, mel: "omi-3b436c", back: "omi-24f2f0", tr: ["OMSK", "KNB"] },
  { n: 18, ja: "谷町九丁目",   en: "Tanimachi Kyuchome", code: "", lat: 34.6655, lon: 135.5165, mel: "omi-3b436c", back: "omi-24f2f0", tr: ["OMTN", "KNR"] },
  { n: 19, ja: "鶴橋",      en: "Tsuruhashi",         code: "", lat: 34.6655, lon: 135.5310, mel: "omi-3b436c", back: "omi-24f2f0", tr: ["JWO", "KNR"] },
  { n: 20, ja: "今里",      en: "Imazato",            code: "", lat: 34.6663, lon: 135.5450, mel: "omi-3b436c", back: "omi-24f2f0", tr: ["OMIM"] },
  { n: 21, ja: "新深江",     en: "Shin-Fukae",         code: "", lat: 34.6625, lon: 135.5565, mel: "omi-3b436c", back: "omi-24f2f0", tr: [] },
  { n: 22, ja: "小路",      en: "Shoji",              code: "", lat: 34.6560, lon: 135.5590, mel: "omi-3b436c", back: "omi-24f2f0", tr: [] },
  { n: 23, ja: "北巽",      en: "Kita-Tatsumi",       code: "", lat: 34.6465, lon: 135.5580, mel: "omi-3b436c", back: "omi-24f2f0", tr: [] },
  { n: 24, ja: "南巽",      en: "Minami-Tatsumi",     code: "", lat: 34.6385, lon: 135.5580, mel: "omi-24f2f0", tr: [] }
];
