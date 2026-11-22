// 大阪メトロ谷町線 T11 大日 → T36 八尾南 (south-bound order). Read by ../shared/app.js. Coordinates are approximate.
// Transfers follow Osaka Metro's station table; walking-only links to stations under other names are left out,
// except where the two are joined underground (e.g. 梅田 / 東梅田 / 西梅田 / JR大阪 / 北新地). The Osaka Metro
// transfer keys (OMM, OMTN, OMYB, OMCH, OMSN, OMSK, OMNG, OMIM, OMPT) and the Kansai lines are in ../shared/lines.js.
// `side` on a few stations moves their desktop map label off the line where it doubles back.
window.LINE = {
  code: "T", ja: "谷町線", key: "omt", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.85, rot: 0, H: 980, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../shared/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = T number (11 大日 … 36 八尾南).
window.STATIONS = [
  { n: 11, ann: false, ja: "大日",          en: "Dainichi",                  code: "", lat: 34.7540, lon: 135.5640, mel: null, tr: ["OSMO"] },
  { n: 12, ann: false, ja: "守口",          en: "Moriguchi",                 code: "", lat: 34.7385, lon: 135.5622, mel: null, tr: [] },
  { n: 13, ann: false, ja: "太子橋今市",       en: "Taishibashi-Imaichi",       code: "", lat: 34.7270, lon: 135.5585, mel: null, tr: ["OMIM"] },
  { n: 14, ann: false, ja: "千林大宮",        en: "Sembayashi-Omiya",          code: "", lat: 34.7213, lon: 135.5506, mel: null, tr: [] },
  { n: 15, ann: false, ja: "関目高殿",        en: "Sekime-Takadono",           code: "", lat: 34.7155, lon: 135.5432, mel: null, tr: [] },
  { n: 16, side: "b", ann: false, ja: "野江内代",        en: "Noe-Uchindai",              code: "", lat: 34.7108, lon: 135.5370, mel: null, tr: [] },
  { n: 17, side: "b", ann: false, ja: "都島",          en: "Miyakojima",                code: "", lat: 34.7048, lon: 135.5255, mel: null, tr: [] },
  { n: 18, side: "t", ann: false, ja: "天神橋筋六丁目",     en: "Tenjimbashisuji Rokuchome", code: "", lat: 34.7100, lon: 135.5110, mel: null, tr: ["OMSK", "HKS"] },
  { n: 19, side: "l", ann: false, ja: "中崎町",         en: "Nakazakicho",               code: "", lat: 34.7071, lon: 135.5047, mel: null, tr: [] },
  { n: 20, side: "l", ann: false, ja: "東梅田",         en: "Higashi-Umeda",             code: "", lat: 34.7006, lon: 135.5003, mel: null, tr: ["OMM", "OMYB", "JWA", "JWO", "JWG", "JWH", "HKU", "HSM"] },
  { n: 21, ann: false, ja: "南森町",         en: "Minami-morimachi",          code: "", lat: 34.6967, lon: 135.5110, mel: null, tr: ["OMSK", "JWH"] },
  { n: 22, ann: false, ja: "天満橋",         en: "Temmabashi",                code: "", lat: 34.6898, lon: 135.5154, mel: null, tr: ["KHL"] },
  { n: 23, ann: false, ja: "谷町四丁目",       en: "Tanimachi Yonchome",        code: "", lat: 34.6825, lon: 135.5175, mel: null, tr: ["OMCH"] },
  { n: 24, ann: false, ja: "谷町六丁目",       en: "Tanimachi Rokuchome",       code: "", lat: 34.6744, lon: 135.5170, mel: null, tr: ["OMNG"] },
  { n: 25, ann: false, ja: "谷町九丁目",       en: "Tanimachi Kyuchome",        code: "", lat: 34.6655, lon: 135.5165, mel: null, tr: ["OMSN", "KIN"] },
  { n: 26, ann: false, ja: "四天王寺前夕陽ヶ丘",   en: "Shitennoji-mae Yuhigaoka",  code: "", lat: 34.6566, lon: 135.5150, mel: null, tr: [] },
  { n: 27, ann: false, ja: "天王寺",         en: "Tennoji",                   code: "", lat: 34.6467, lon: 135.5140, mel: null, tr: ["OMM", "JWO", "JWR", "JWQ", "KIN", "HNK"] },
  { n: 28, ann: false, ja: "阿倍野",         en: "Abeno",                     code: "", lat: 34.6402, lon: 135.5145, mel: null, tr: ["KIN", "HNK"] },
  { n: 29, ann: false, ja: "文の里",         en: "Fuminosato",                code: "", lat: 34.6305, lon: 135.5196, mel: null, tr: [] },
  { n: 30, ann: false, ja: "田辺",          en: "Tanabe",                    code: "", lat: 34.6232, lon: 135.5283, mel: null, tr: [] },
  { n: 31, ann: false, ja: "駒川中野",        en: "Komagawa-Nakano",           code: "", lat: 34.6197, lon: 135.5378, mel: null, tr: [] },
  { n: 32, ann: false, ja: "平野",          en: "Hirano",                    code: "", lat: 34.6161, lon: 135.5484, mel: null, tr: [] },
  { n: 33, side: "b", ann: false, ja: "喜連瓜破",        en: "Kire-Uriwari",              code: "", lat: 34.6069, lon: 135.5579, mel: null, tr: [] },
  { n: 34, side: "t", ann: false, ja: "出戸",          en: "Deto",                      code: "", lat: 34.6062, lon: 135.5677, mel: null, tr: [] },
  { n: 35, side: "b", ann: false, ja: "長原",          en: "Nagahara",                  code: "", lat: 34.6094, lon: 135.5778, mel: null, tr: [] },
  { n: 36, ann: false, ja: "八尾南",         en: "Yaominami",                 code: "", lat: 34.6050, lon: 135.5870, mel: null, tr: [] }
];
