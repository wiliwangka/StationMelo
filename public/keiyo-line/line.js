// 京葉線 (JE01 東京 → JE18 蘇我), 下り order. Read by ../shared/app.js.
// Coordinates are approximate. Transfers follow Wikipedia's station table. The Musashino Line branch
// (市川塩浜 / 南船橋 → 西船橋) is shown as a transfer, not drawn.
window.LINE = {
  code: "JE", ja: "京葉線", key: "je", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.5, H: 826, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 40, hLabel: 92, hGap: 22 }
};

// Display names for the departure-melody files in ../shared/melodies/.
window.MELODIES = {
  beautifulhill: "美しき丘", melody: "メロディー", ogawav1: "小川のせせらぎ V1",
  verderayo: "Verde Rayo V2", kaigandori: "海岸通り V1", kouennokaede: "公園の楓", kiginomezame: "木々の目覚め V1",
  zipadeedoodah: "Zip-A-Dee-Doo-Dah", seeyouagain: "see you again", tsukinstep: "通勤ステップ",
  esperanza: "Esperanza", welovemarines: "We Love Marines", dreamtime: "ドリームタイム", over: "Over"
};

// `mel` = file in ../shared/melodies/ (without .mp3), or null while we don't have the recording yet.
// First pass from ekimero.com/lines/京葉線 (2026 listing), cross-checked with takumick.com/keiyo-melody (2020).
// Since 2020 most stations play a JRE-IKST tune on one track and a named melody on the other; we use one
// named melody per station, picking ones several stations share so fewer recordings are needed.
// The announcement file is "train announcement/NN - <en>.mp3".
window.STATIONS = [
  { n: 1,  ja: "東京",         en: "Tokyo",             code: "TYO", lat: 35.6788, lon: 139.7660, mel: null, tr: ["SK", "JY", "JK", "JC", "JT", "JO", "JU", "M"] },
  { n: 2,  ja: "八丁堀",       en: "Hatchobori",        code: "",    lat: 35.6749, lon: 139.7776, mel: null, tr: ["H"] },
  { n: 3,  ja: "越中島",       en: "Etchujima",         code: "",    lat: 35.6680, lon: 139.7926, mel: null, tr: [] },
  { n: 4,  ja: "潮見",         en: "Shiomi",            code: "",    lat: 35.6589, lon: 139.8172, mel: "beautifulhill", tr: [] },
  { n: 5,  ja: "新木場",       en: "Shin-Kiba",         code: "SKB", lat: 35.6458, lon: 139.8270, mel: null, tr: ["Y", "R"] },
  { n: 6,  ja: "葛西臨海公園", en: "Kasai-Rinkai Park", code: "",    lat: 35.6443, lon: 139.8613, mel: null, tr: [] },
  { n: 7,  ja: "舞浜",         en: "Maihama",           code: "",    lat: 35.6365, lon: 139.8838, mel: null, tr: ["DRL"] },
  { n: 8,  ja: "新浦安",       en: "Shin-Urayasu",      code: "",    lat: 35.6497, lon: 139.9126, mel: null, tr: [] },
  { n: 9,  ja: "市川塩浜",     en: "Ichikawashiohama",  code: "",    lat: 35.6612, lon: 139.9318, mel: null, tr: ["JM"] },
  { n: 10, ja: "二俣新町",     en: "Futamatashinmachi", code: "",    lat: 35.6800, lon: 139.9567, mel: "melody", tr: [] },
  { n: 11, ja: "南船橋",       en: "Minami-Funabashi",  code: "",    lat: 35.6829, lon: 139.9917, mel: null, tr: ["JM"] },
  { n: 12, ja: "新習志野",     en: "Shin-Narashino",    code: "",    lat: 35.6722, lon: 140.0124, mel: "ogawav1", tr: [] },
  { n: 13, ja: "幕張豊砂",     en: "Makuhari-Toyosuna", code: "",    lat: 35.6588, lon: 140.0326, mel: null, tr: [] },
  { n: 14, ja: "海浜幕張",     en: "Kaihin-Makuhari",   code: "",    lat: 35.6485, lon: 140.0420, mel: null, tr: [] },
  { n: 15, ja: "検見川浜",     en: "Kemigawahama",      code: "",    lat: 35.6337, lon: 140.0688, mel: null, tr: [] },
  { n: 16, ja: "稲毛海岸",     en: "Inagekaigan",       code: "",    lat: 35.6236, lon: 140.0807, mel: "beautifulhill", tr: [] },
  { n: 17, ja: "千葉みなと",   en: "Chiba-Minato",      code: "",    lat: 35.6062, lon: 140.1035, mel: null, tr: ["CM"] },
  { n: 18, ja: "蘇我",         en: "Soga",              code: "",    lat: 35.5822, lon: 140.1305, mel: null, tr: ["UC"] }
];
