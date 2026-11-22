// 大阪メトロ長堀鶴見緑地線 N11 大正 → N27 門真南 (east-bound order). Read by ../shared/app.js. Coordinates are approximate.
// Transfers follow Osaka Metro's station table; walking-only links to stations under other names are left out,
// except where the two are joined underground (e.g. 梅田 / 東梅田 / 西梅田 / JR大阪 / 北新地). The Osaka Metro
// transfer keys (OMM, OMTN, OMYB, OMCH, OMSN, OMSK, OMNG, OMIM, OMPT) and the Kansai lines are in ../shared/lines.js.
window.LINE = {
  code: "N", ja: "長堀鶴見緑地線", key: "omn", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.8, H: 820, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../shared/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = N number (11 大正 … 27 門真南).
window.STATIONS = [
  { n: 11, ann: false, ja: "大正",          en: "Taisho",              code: "", lat: 34.6680, lon: 135.4795, mel: null, tr: ["JWO"] },
  { n: 12, ann: false, ja: "ドーム前千代崎",     en: "Dome-mae Chiyozaki",  code: "", lat: 34.6720, lon: 135.4820, mel: null, tr: ["HNB"] },
  { n: 13, ann: false, ja: "西長堀",         en: "Nishi-Nagahori",      code: "", lat: 34.6745, lon: 135.4880, mel: null, tr: ["OMSN"] },
  { n: 14, ann: false, ja: "西大橋",         en: "Nishi-Ohashi",        code: "", lat: 34.6745, lon: 135.4930, mel: null, tr: [] },
  { n: 15, ann: false, ja: "心斎橋",         en: "Shinsaibashi",        code: "", lat: 34.6752, lon: 135.5007, mel: null, tr: ["OMM", "OMYB"] },
  { n: 16, ann: false, ja: "長堀橋",         en: "Nagahoribashi",       code: "", lat: 34.6740, lon: 135.5065, mel: null, tr: ["OMSK"] },
  { n: 17, ann: false, ja: "松屋町",         en: "Matsuyamachi",        code: "", lat: 34.6735, lon: 135.5125, mel: null, tr: [] },
  { n: 18, ann: false, ja: "谷町六丁目",       en: "Tanimachi Rokuchome", code: "", lat: 34.6744, lon: 135.5170, mel: null, tr: ["OMTN"] },
  { n: 19, ann: false, ja: "玉造",          en: "Tamatsukuri",         code: "", lat: 34.6745, lon: 135.5290, mel: null, tr: ["JWO"] },
  { n: 20, ann: false, ja: "森ノ宮",         en: "Morinomiya",          code: "", lat: 34.6807, lon: 135.5333, mel: null, tr: ["OMCH", "JWO"] },
  { n: 21, ann: false, ja: "大阪ビジネスパーク",   en: "Osaka Business Park", code: "", lat: 34.6905, lon: 135.5330, mel: null, tr: [] },
  { n: 22, ann: false, ja: "京橋",          en: "Kyobashi",            code: "", lat: 34.6965, lon: 135.5340, mel: null, tr: ["JWO", "JWH", "KHL"] },
  { n: 23, ann: false, ja: "蒲生四丁目",       en: "Gamo Yonchome",       code: "", lat: 34.7000, lon: 135.5450, mel: null, tr: ["OMIM"] },
  { n: 24, ann: false, ja: "今福鶴見",        en: "Imafuku-Tsurumi",     code: "", lat: 34.7030, lon: 135.5570, mel: null, tr: [] },
  { n: 25, ann: false, ja: "横堤",          en: "Yokozutsumi",         code: "", lat: 34.7060, lon: 135.5700, mel: null, tr: [] },
  { n: 26, ann: false, ja: "鶴見緑地",        en: "Tsurumi-ryokuchi",    code: "", lat: 34.7105, lon: 135.5785, mel: null, tr: [] },
  { n: 27, ann: false, ja: "門真南",         en: "Kadoma-minami",       code: "", lat: 34.7150, lon: 135.5890, mel: null, tr: [] }
];
