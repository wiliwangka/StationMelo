// 名古屋市営地下鉄東山線 H01 高畑 → H22 藤が丘 (west → east). Read by ../shared/app.js. Coordinates are approximate.
// Station names follow the 2023 renamings (太閤通, 名古屋城, 熱田神宮伝馬町, 熱田神宮西). Transfers list the lines
// that share the station (栄 ↔ 名鉄瀬戸線 栄町 counts as one interchange).

window.LINE = {
  code: "H", ja: "東山線", key: "ngh", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.8, rot: -100, H: 800, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 46, hLabel: 80, hGap: 30 }
};

// Display names for melody files in ../audio/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "../audio/announcements/nagoya-higashiyama-line/NN - <en>.mp3", NN = H number (高畑 01 … 藤が丘 22).
window.STATIONS = [
  { n: 1,  ann: false, ja: "高畑",      en: "Takabata",         code: "", lat: 35.1386, lon: 136.8540, side: "l", mel: null, tr: [] },
  { n: 2,  ann: false, ja: "八田",      en: "Hatta",            code: "", lat: 35.1497, lon: 136.8531, side: "t", mel: null, tr: ["KSC", "KNG"] },
  { n: 3,  ann: false, ja: "岩塚",      en: "Iwatsuka",         code: "", lat: 35.1593, lon: 136.8540, mel: null, tr: [] },
  { n: 4,  ann: false, ja: "中村公園",  en: "Nakamura Koen",    code: "", lat: 35.1684, lon: 136.8572, mel: null, tr: [] },
  { n: 5,  ann: false, ja: "中村日赤",  en: "Nakamura Nisseki", code: "", lat: 35.1691, lon: 136.8648, mel: null, tr: [] },
  { n: 6,  ann: false, ja: "本陣",      en: "Honjin",           code: "", lat: 35.1722, lon: 136.8714, mel: null, tr: [] },
  { n: 7,  ann: false, ja: "亀島",      en: "Kamejima",         code: "", lat: 35.1753, lon: 136.8780, mel: null, tr: [] },
  { n: 8,  ann: false, ja: "名古屋",    en: "Nagoya",           code: "", lat: 35.1707, lon: 136.8838, side: "l", mel: null, tr: ["NSD", "SKT", "CA", "CFC", "KSC", "MNH", "KNG", "AON"] },
  { n: 9,  ann: false, ja: "伏見",      en: "Fushimi",          code: "", lat: 35.1689, lon: 136.8977, mel: null, tr: ["NTM"] },
  { n: 10, ann: false, ja: "栄",        en: "Sakae",            code: "", lat: 35.1704, lon: 136.9087, mel: null, tr: ["NMJ", "MST"] },
  { n: 11, ann: false, ja: "新栄町",    en: "Shin-Sakaemachi",  code: "", lat: 35.1706, lon: 136.9190, mel: null, tr: [] },
  { n: 12, ann: false, ja: "千種",      en: "Chikusa",          code: "", lat: 35.1704, lon: 136.9306, mel: null, tr: ["CFC"] },
  { n: 13, ann: false, ja: "今池",      en: "Imaike",           code: "", lat: 35.1697, lon: 136.9372, mel: null, tr: ["NSD"] },
  { n: 14, ann: false, ja: "池下",      en: "Ikeshita",         code: "", lat: 35.1680, lon: 136.9469, mel: null, tr: [] },
  { n: 15, ann: false, ja: "覚王山",    en: "Kakuozan",         code: "", lat: 35.1663, lon: 136.9535, mel: null, tr: [] },
  { n: 16, ann: false, ja: "本山",      en: "Motoyama",         code: "", lat: 35.1634, lon: 136.9629, mel: null, tr: ["NMJ"] },
  { n: 17, ann: false, ja: "東山公園",  en: "Higashiyama Koen", code: "", lat: 35.1594, lon: 136.9710, mel: null, tr: [] },
  { n: 18, ann: false, ja: "星ヶ丘",    en: "Hoshigaoka",       code: "", lat: 35.1625, lon: 136.9862, mel: null, tr: [] },
  { n: 19, ann: false, ja: "一社",      en: "Issha",            code: "", lat: 35.1664, lon: 136.9970, mel: null, tr: [] },
  { n: 20, ann: false, ja: "上社",      en: "Kamiyashiro",      code: "", lat: 35.1684, lon: 137.0074, mel: null, tr: [] },
  { n: 21, ann: false, ja: "本郷",      en: "Hongo",            code: "", lat: 35.1733, lon: 137.0179, mel: null, tr: [] },
  { n: 22, ann: false, ja: "藤が丘",    en: "Fujigaoka",        code: "", lat: 35.1823, lon: 137.0215, mel: null, tr: ["LNM"] }
];
