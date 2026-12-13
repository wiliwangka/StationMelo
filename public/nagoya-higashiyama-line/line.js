// 名古屋市営地下鉄東山線 H01 高畑 → H22 藤が丘 (west → east). Read by ../shared/app.js. Coordinates are approximate.
// Station names follow the 2023 renamings (太閤通, 名古屋城, 熱田神宮伝馬町, 熱田神宮西). Transfers list the lines
// that share the station (栄 ↔ 名鉄瀬戸線 栄町 counts as one interchange).

window.LINE = {
  code: "H", ja: "東山線", key: "ngh", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.8, rot: -100, H: 800, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 46, hLabel: 80, hGap: 30 }
};

// Display names for melody files in ../audio/melodies/. None yet: the audio folder has no melody for this line,
// so every `mel` is null.
window.MELODIES = {};

// Announcements: William's final audio folder (2026-12-12), one for every station.
// Announcements: "../audio/announcements/nagoya-higashiyama-line/NN - <en>.mp3", NN = H number (高畑 01 … 藤が丘 22).
// Melodies (2026-12-13): William's departure-melody folder. `mel` is the tune heard riding ▶, `back` riding ◀ (where the two differ).
Object.assign(window.MELODIES, {
  "ngh-405aee": "ドリーム (接近メロディ 藤が丘方面)",
  "ngh-f8c67d": "イエローライン (接近メロディ 高畑方面)"
});
window.STATIONS = [
  { n: 1,  ja: "高畑",      en: "Takabata",         code: "", lat: 35.1386, lon: 136.8540, side: "l", mel: "ngh-405aee", tr: [] },
  { n: 2,  ja: "八田",      en: "Hatta",            code: "", lat: 35.1497, lon: 136.8531, side: "t", mel: "ngh-405aee", back: "ngh-f8c67d", tr: ["KSC", "KNG"] },
  { n: 3,  ja: "岩塚",      en: "Iwatsuka",         code: "", lat: 35.1593, lon: 136.8540, mel: "ngh-405aee", back: "ngh-f8c67d", tr: [] },
  { n: 4,  ja: "中村公園",  en: "Nakamura Koen",    code: "", lat: 35.1684, lon: 136.8572, mel: "ngh-405aee", back: "ngh-f8c67d", tr: [] },
  { n: 5,  ja: "中村日赤",  en: "Nakamura Nisseki", code: "", lat: 35.1691, lon: 136.8648, mel: "ngh-405aee", back: "ngh-f8c67d", tr: [] },
  { n: 6,  ja: "本陣",      en: "Honjin",           code: "", lat: 35.1722, lon: 136.8714, mel: "ngh-405aee", back: "ngh-f8c67d", tr: [] },
  { n: 7,  ja: "亀島",      en: "Kamejima",         code: "", lat: 35.1753, lon: 136.8780, mel: "ngh-405aee", back: "ngh-f8c67d", tr: [] },
  { n: 8,  ja: "名古屋",    en: "Nagoya",           code: "", lat: 35.1707, lon: 136.8838, side: "l", mel: "ngh-405aee", back: "ngh-f8c67d", tr: ["NSD", "SKT", "CA", "CFC", "KSC", "MNH", "KNG", "AON"] },
  { n: 9,  ja: "伏見",      en: "Fushimi",          code: "", lat: 35.1689, lon: 136.8977, mel: "ngh-405aee", back: "ngh-f8c67d", tr: ["NTM"] },
  { n: 10, ja: "栄",        en: "Sakae",            code: "", lat: 35.1704, lon: 136.9087, mel: "ngh-405aee", back: "ngh-f8c67d", tr: ["NMJ", "MST"] },
  { n: 11, ja: "新栄町",    en: "Shin-Sakaemachi",  code: "", lat: 35.1706, lon: 136.9190, mel: "ngh-405aee", back: "ngh-f8c67d", tr: [] },
  { n: 12, ja: "千種",      en: "Chikusa",          code: "", lat: 35.1704, lon: 136.9306, mel: "ngh-405aee", back: "ngh-f8c67d", tr: ["CFC"] },
  { n: 13, ja: "今池",      en: "Imaike",           code: "", lat: 35.1697, lon: 136.9372, mel: "ngh-405aee", back: "ngh-f8c67d", tr: ["NSD"] },
  { n: 14, ja: "池下",      en: "Ikeshita",         code: "", lat: 35.1680, lon: 136.9469, mel: "ngh-405aee", back: "ngh-f8c67d", tr: [] },
  { n: 15, ja: "覚王山",    en: "Kakuozan",         code: "", lat: 35.1663, lon: 136.9535, mel: "ngh-405aee", back: "ngh-f8c67d", tr: [] },
  { n: 16, ja: "本山",      en: "Motoyama",         code: "", lat: 35.1634, lon: 136.9629, mel: "ngh-405aee", back: "ngh-f8c67d", tr: ["NMJ"] },
  { n: 17, ja: "東山公園",  en: "Higashiyama Koen", code: "", lat: 35.1594, lon: 136.9710, mel: "ngh-405aee", back: "ngh-f8c67d", tr: [] },
  { n: 18, ja: "星ヶ丘",    en: "Hoshigaoka",       code: "", lat: 35.1625, lon: 136.9862, mel: "ngh-405aee", back: "ngh-f8c67d", tr: [] },
  { n: 19, ja: "一社",      en: "Issha",            code: "", lat: 35.1664, lon: 136.9970, mel: "ngh-405aee", back: "ngh-f8c67d", tr: [] },
  { n: 20, ja: "上社",      en: "Kamiyashiro",      code: "", lat: 35.1684, lon: 137.0074, mel: "ngh-405aee", back: "ngh-f8c67d", tr: [] },
  { n: 21, ja: "本郷",      en: "Hongo",            code: "", lat: 35.1733, lon: 137.0179, mel: "ngh-405aee", back: "ngh-f8c67d", tr: [] },
  { n: 22, ja: "藤が丘",    en: "Fujigaoka",        code: "", lat: 35.1823, lon: 137.0215, mel: "ngh-f8c67d", tr: ["LNM"] }
];
