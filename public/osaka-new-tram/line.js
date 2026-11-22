// 大阪メトロ南港ポートタウン線 P09 コスモスクエア → P18 住之江公園 (east-bound order). Read by ../shared/app.js. Coordinates are approximate.
// Transfers follow Osaka Metro's station table; walking-only links to stations under other names are left out,
// except where the two are joined underground (e.g. 梅田 / 東梅田 / 西梅田 / JR大阪 / 北新地). The Osaka Metro
// transfer keys (OMM, OMTN, OMYB, OMCH, OMSN, OMSK, OMNG, OMIM, OMPT) and the Kansai lines are in ../shared/lines.js.
// ニュートラム: driverless AGT, 大阪メトロ.
window.LINE = {
  code: "P", ja: "南港ポートタウン線", key: "omp", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.7, H: 700, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../shared/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = P number (09 コスモスクエア … 18 住之江公園).
window.STATIONS = [
  { n: 9,  ann: false, ja: "コスモスクエア",     en: "Cosmosquare",       code: "", lat: 34.6380, lon: 135.4150, mel: null, tr: ["OMCH"] },
  { n: 10, ann: false, ja: "トレードセンター前",   en: "Trade Center-mae",  code: "", lat: 34.6385, lon: 135.4205, mel: null, tr: [] },
  { n: 11, ann: false, ja: "中ふ頭",         en: "Nakafuto",          code: "", lat: 34.6355, lon: 135.4260, mel: null, tr: [] },
  { n: 12, ann: false, ja: "ポートタウン西",     en: "Port Town-nishi",   code: "", lat: 34.6310, lon: 135.4290, mel: null, tr: [] },
  { n: 13, ann: false, ja: "ポートタウン東",     en: "Port Town-higashi", code: "", lat: 34.6290, lon: 135.4350, mel: null, tr: [] },
  { n: 14, ann: false, ja: "フェリーターミナル",   en: "Ferry Terminal",    code: "", lat: 34.6275, lon: 135.4410, mel: null, tr: [] },
  { n: 15, ann: false, ja: "南港東",         en: "Nanko-higashi",     code: "", lat: 34.6255, lon: 135.4475, mel: null, tr: [] },
  { n: 16, ann: false, ja: "南港口",         en: "Nanko-guchi",       code: "", lat: 34.6205, lon: 135.4560, mel: null, tr: [] },
  { n: 17, ann: false, ja: "平林",          en: "Hirabayashi",       code: "", lat: 34.6150, lon: 135.4680, mel: null, tr: [] },
  { n: 18, ann: false, ja: "住之江公園",       en: "Suminoekoen",       code: "", lat: 34.6090, lon: 135.4810, mel: null, tr: ["OMYB"] }
];
