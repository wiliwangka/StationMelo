// 仙台市地下鉄東西線 T01 八木山動物公園 → T13 荒井 (east-bound order). Not the 東京メトロ東西線 (../tozai-line/, key tozai)
// or the 京都市営地下鉄東西線 (../kyoto-tozai-line/, key ktz). Read by ../shared/app.js. Coordinates are approximate.
// Transfers follow the 仙台市交通局 station table: 仙台 joins the 南北線 and the JR lines / 東北新幹線.
window.LINE = {
  code: "T", ja: "東西線", key: "sdt", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.85, H: 760, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../shared/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = T number (01 八木山動物公園 … 13 荒井).
// SDN / SDT (both 仙台市地下鉄 lines) and the JR keys at 仙台 come from the 東北・北海道新幹線 block in ../shared/lines.js.
window.STATIONS = [
  { n: 1,  ann: false, ja: "八木山動物公園", en: "Yagiyama Zoological Park", code: "", lat: 38.2402, lon: 140.8457, mel: null, tr: [] },
  { n: 2,  ann: false, ja: "青葉山",         en: "Aobayama",                 code: "", lat: 38.2558, lon: 140.8361, mel: null, tr: [] },
  { n: 3,  ann: false, ja: "川内",           en: "Kawauchi",                 code: "", lat: 38.2565, lon: 140.8514, mel: null, tr: [] },
  { n: 4,  ann: false, ja: "国際センター",   en: "International Center",     code: "", lat: 38.2585, lon: 140.8610, mel: null, tr: [] },
  { n: 5,  ann: false, ja: "大町西公園",     en: "Omachi Nishi-koen",        code: "", lat: 38.2617, lon: 140.8650, mel: null, tr: [] },
  { n: 6,  ann: false, ja: "青葉通一番町",   en: "Aoba-dori Ichibancho",     code: "", lat: 38.2589, lon: 140.8721, mel: null, tr: [] },
  { n: 7,  ann: false, ja: "仙台",           en: "Sendai",                   code: "", lat: 38.2593, lon: 140.8809, mel: null, tr: ["SDN", "SKH", "SKA", "THL", "JJ", "SSL", "SZL", "SAA"] },
  { n: 8,  ann: false, ja: "宮城野通",       en: "Miyagino-dori",            code: "", lat: 38.2595, lon: 140.8890, mel: null, tr: [] },
  { n: 9,  ann: false, ja: "連坊",           en: "Rembo",                    code: "", lat: 38.2531, lon: 140.8955, mel: null, tr: [] },
  { n: 10, ann: false, ja: "薬師堂",         en: "Yakushido",                code: "", lat: 38.2522, lon: 140.9037, mel: null, tr: [] },
  { n: 11, ann: false, ja: "卸町",           en: "Oroshimachi",              code: "", lat: 38.2504, lon: 140.9170, mel: null, tr: [] },
  { n: 12, ann: false, ja: "六丁の目",       en: "Rokuchonome",              code: "", lat: 38.2452, lon: 140.9300, mel: null, tr: [] },
  { n: 13, ann: false, ja: "荒井",           en: "Arai",                     code: "", lat: 38.2393, lon: 140.9417, mel: null, tr: [] }
];
