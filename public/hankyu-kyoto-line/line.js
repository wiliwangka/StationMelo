// 阪急京都線 HK01 大阪梅田 → HK03 十三 → HK61 南方 … HK86 京都河原町 (north-east-bound order). The 京都本線 starts at
// 十三; trains run in from 大阪梅田 on the 宝塚線-side tracks, so 大阪梅田 and 十三 keep their HK01 / HK03 numbers
// (HK02 中津 has no 京都線 platform). Read by ../shared/app.js. Coordinates are approximate.
// Transfer keys are in ../shared/lines.js (the Kansai block at the end).
window.LINE = {
  code: "HK", ja: "阪急京都線", key: "hkk", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.85, H: 1000, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 28 }
};

// Display names for melody files in ../audio/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "../audio/announcements/hankyu-kyoto-line/NN - <en>.mp3", NN = HK number (01 大阪梅田, 03 十三, 61 南方 … 86 京都河原町).
window.STATIONS = [
  { n: 1,  ann: false, ja: "大阪梅田",    en: "Osaka-umeda",         code: "", lat: 34.7053, lon: 135.4986, side: "l", mel: null, tr: ["HKKB", "HKT", "JWA", "JWO", "JWG", "JWF", "OMM", "OMTN", "OMYB", "HSM"] },
  { n: 3,  ann: false, ja: "十三",        en: "Juso",                code: "", lat: 34.7203, lon: 135.4826, mel: null, tr: ["HKKB", "HKT"] },
  { n: 61, ann: false, ja: "南方",        en: "Minamikata",          code: "", lat: 34.7262, lon: 135.4970, mel: null, tr: ["OMM"] },
  { n: 62, ann: false, ja: "崇禅寺",      en: "Sozenji",             code: "", lat: 34.7335, lon: 135.5103, mel: null, tr: [] },
  { n: 63, ann: false, ja: "淡路",        en: "Awaji",               code: "", lat: 34.7398, lon: 135.5195, mel: null, tr: ["HKS"] },
  { n: 64, ann: false, ja: "上新庄",      en: "Kamishinjo",          code: "", lat: 34.7471, lon: 135.5340, mel: null, tr: [] },
  { n: 65, ann: false, ja: "相川",        en: "Aikawa",              code: "", lat: 34.7550, lon: 135.5420, mel: null, tr: [] },
  { n: 66, ann: false, ja: "正雀",        en: "Shojaku",             code: "", lat: 34.7655, lon: 135.5463, mel: null, tr: [] },
  { n: 67, ann: false, ja: "摂津市",      en: "Settsu-shi",          code: "", lat: 34.7748, lon: 135.5562, mel: null, tr: [] },
  { n: 68, ann: false, ja: "南茨木",      en: "Minami-ibaraki",      code: "", lat: 34.7915, lon: 135.5640, mel: null, tr: ["OSMO"] },
  { n: 69, ann: false, ja: "茨木市",      en: "Ibaraki-shi",         code: "", lat: 34.8152, lon: 135.5740, mel: null, tr: [] },
  { n: 70, ann: false, ja: "総持寺",      en: "Sojiji",              code: "", lat: 34.8260, lon: 135.5866, mel: null, tr: [] },
  { n: 71, ann: false, ja: "富田",        en: "Tonda",               code: "", lat: 34.8380, lon: 135.5980, mel: null, tr: [] },
  { n: 72, ann: false, ja: "高槻市",      en: "Takatsuki-shi",       code: "", lat: 34.8519, lon: 135.6214, mel: null, tr: [] },
  { n: 73, ann: false, ja: "上牧",        en: "Kammaki",             code: "", lat: 34.8695, lon: 135.6487, mel: null, tr: [] },
  { n: 74, ann: false, ja: "水無瀬",      en: "Minase",              code: "", lat: 34.8770, lon: 135.6660, mel: null, tr: [] },
  { n: 75, ann: false, ja: "大山崎",      en: "Oyamazaki",           code: "", lat: 34.8940, lon: 135.6845, mel: null, tr: [] },
  { n: 76, ann: false, ja: "西山天王山",  en: "Nishiyama-tennozan",  code: "", lat: 34.9110, lon: 135.6918, mel: null, tr: [] },
  { n: 77, ann: false, ja: "長岡天神",    en: "Nagaoka-tenjin",      code: "", lat: 34.9228, lon: 135.6922, mel: null, tr: [] },
  { n: 78, ann: false, ja: "西向日",      en: "Nishi-muko",          code: "", lat: 34.9393, lon: 135.7000, mel: null, tr: [] },
  { n: 79, ann: false, ja: "東向日",      en: "Higashi-muko",        code: "", lat: 34.9496, lon: 135.7055, mel: null, tr: [] },
  { n: 80, ann: false, ja: "洛西口",      en: "Rakusaiguchi",        code: "", lat: 34.9622, lon: 135.7085, mel: null, tr: [] },
  { n: 81, ann: false, ja: "桂",          en: "Katsura",             code: "", lat: 34.9790, lon: 135.7105, mel: null, tr: ["HKAR"] },
  { n: 82, ann: false, ja: "西京極",      en: "Nishi-kyogoku",       code: "", lat: 34.9898, lon: 135.7210, mel: null, tr: [] },
  { n: 83, ann: false, ja: "西院",        en: "Saiin",               code: "", lat: 35.0025, lon: 135.7325, mel: null, tr: ["RDN"] },
  { n: 84, ann: false, ja: "大宮",        en: "Omiya",               code: "", lat: 35.0034, lon: 135.7490, mel: null, tr: ["RDN"] },
  { n: 85, ann: false, ja: "烏丸",        en: "Karasuma",            code: "", lat: 35.0036, lon: 135.7596, mel: null, tr: ["KMK"] },
  { n: 86, ann: false, ja: "京都河原町",  en: "Kyoto-kawaramachi",   code: "", lat: 35.0037, lon: 135.7690, mel: null, tr: ["KHL"] }
];
