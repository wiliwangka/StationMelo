// 阪急京都線 HK01 大阪梅田 → HK03 十三 → HK61 南方 … HK86 京都河原町 (north-east-bound order). The 京都本線 starts at
// 十三; trains run in from 大阪梅田 on the 宝塚線-side tracks, so 大阪梅田 and 十三 keep their HK01 / HK03 numbers
// (HK02 中津 has no 京都線 platform). Read by ../shared/app.js. Coordinates are approximate.
// Transfer keys are in ../shared/lines.js (the Kansai block at the end).
window.LINE = {
  code: "HK", ja: "阪急京都線", key: "hkk", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.85, H: 1000, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 28 }
};

// Display names for melody files in ../audio/melodies/.
window.MELODIES = {
  "mel-e735444a": "大阪梅田 発車メロディ (京都線)",
};

// Announcements: William's final audio folder (2026-12-12), one for every station.
// Announcements: "../audio/announcements/hankyu-kyoto-line/NN - <en>.mp3", NN = HK number (01 大阪梅田, 03 十三, 61 南方 … 86 京都河原町).
// Melodies (2026-12-13): William's departure-melody folder. `mel` is the tune heard riding ▶, `back` riding ◀ (where the two differ).
Object.assign(window.MELODIES, {
  "hkkb-11e332": "接近メロディ (approach, line-wide)"
});
window.STATIONS = [
  { n: 1,  ja: "大阪梅田",    en: "Osaka-umeda",         code: "", lat: 34.7053, lon: 135.4986, side: "l", mel: "mel-e735444a", tr: ["HKKB", "HKT", "JWA", "JWO", "JWG", "JWF", "OMM", "OMTN", "OMYB", "HSM"] },
  { n: 3,  ja: "十三",        en: "Juso",                code: "", lat: 34.7203, lon: 135.4826, mel: "hkkb-11e332", tr: ["HKKB", "HKT"] },
  { n: 61, ja: "南方",        en: "Minamikata",          code: "", lat: 34.7262, lon: 135.4970, mel: "hkkb-11e332", tr: ["OMM"] },
  { n: 62, ja: "崇禅寺",      en: "Sozenji",             code: "", lat: 34.7335, lon: 135.5103, mel: "hkkb-11e332", tr: [] },
  { n: 63, ja: "淡路",        en: "Awaji",               code: "", lat: 34.7398, lon: 135.5195, mel: "hkkb-11e332", tr: ["HKS"] },
  { n: 64, ja: "上新庄",      en: "Kamishinjo",          code: "", lat: 34.7471, lon: 135.5340, mel: "hkkb-11e332", tr: [] },
  { n: 65, ja: "相川",        en: "Aikawa",              code: "", lat: 34.7550, lon: 135.5420, mel: "hkkb-11e332", tr: [] },
  { n: 66, ja: "正雀",        en: "Shojaku",             code: "", lat: 34.7655, lon: 135.5463, mel: "hkkb-11e332", tr: [] },
  { n: 67, ja: "摂津市",      en: "Settsu-shi",          code: "", lat: 34.7748, lon: 135.5562, mel: "hkkb-11e332", tr: [] },
  { n: 68, ja: "南茨木",      en: "Minami-ibaraki",      code: "", lat: 34.7915, lon: 135.5640, mel: "hkkb-11e332", tr: ["OSMO"] },
  { n: 69, ja: "茨木市",      en: "Ibaraki-shi",         code: "", lat: 34.8152, lon: 135.5740, mel: "hkkb-11e332", tr: [] },
  { n: 70, ja: "総持寺",      en: "Sojiji",              code: "", lat: 34.8260, lon: 135.5866, mel: "hkkb-11e332", tr: [] },
  { n: 71, ja: "富田",        en: "Tonda",               code: "", lat: 34.8380, lon: 135.5980, mel: "hkkb-11e332", tr: [] },
  { n: 72, ja: "高槻市",      en: "Takatsuki-shi",       code: "", lat: 34.8519, lon: 135.6214, mel: "hkkb-11e332", tr: [] },
  { n: 73, ja: "上牧",        en: "Kammaki",             code: "", lat: 34.8695, lon: 135.6487, mel: "hkkb-11e332", tr: [] },
  { n: 74, ja: "水無瀬",      en: "Minase",              code: "", lat: 34.8770, lon: 135.6660, mel: "hkkb-11e332", tr: [] },
  { n: 75, ja: "大山崎",      en: "Oyamazaki",           code: "", lat: 34.8940, lon: 135.6845, mel: "hkkb-11e332", tr: [] },
  { n: 76, ja: "西山天王山",  en: "Nishiyama-tennozan",  code: "", lat: 34.9110, lon: 135.6918, mel: "hkkb-11e332", tr: [] },
  { n: 77, ja: "長岡天神",    en: "Nagaoka-tenjin",      code: "", lat: 34.9228, lon: 135.6922, mel: "hkkb-11e332", tr: [] },
  { n: 78, ja: "西向日",      en: "Nishi-muko",          code: "", lat: 34.9393, lon: 135.7000, mel: "hkkb-11e332", tr: [] },
  { n: 79, ja: "東向日",      en: "Higashi-muko",        code: "", lat: 34.9496, lon: 135.7055, mel: "hkkb-11e332", tr: [] },
  { n: 80, ja: "洛西口",      en: "Rakusaiguchi",        code: "", lat: 34.9622, lon: 135.7085, mel: "hkkb-11e332", tr: [] },
  { n: 81, ja: "桂",          en: "Katsura",             code: "", lat: 34.9790, lon: 135.7105, mel: "hkkb-11e332", tr: ["HKAR"] },
  { n: 82, ja: "西京極",      en: "Nishi-kyogoku",       code: "", lat: 34.9898, lon: 135.7210, mel: "hkkb-11e332", tr: [] },
  { n: 83, ja: "西院",        en: "Saiin",               code: "", lat: 35.0025, lon: 135.7325, mel: "hkkb-11e332", tr: ["RDN"] },
  { n: 84, ja: "大宮",        en: "Omiya",               code: "", lat: 35.0034, lon: 135.7490, mel: "hkkb-11e332", tr: ["RDN"] },
  { n: 85, ja: "烏丸",        en: "Karasuma",            code: "", lat: 35.0036, lon: 135.7596, mel: "hkkb-11e332", tr: ["KMK"] },
  { n: 86, ja: "京都河原町",  en: "Kyoto-kawaramachi",   code: "", lat: 35.0037, lon: 135.7690, mel: "hkkb-11e332", tr: ["KHL"] }
];
