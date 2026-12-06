// 名古屋市営地下鉄桜通線 S01 太閤通 → S21 徳重 (west → south-east). Read by ../shared/app.js. Coordinates are approximate.
// Station names follow the 2023 renamings (太閤通, 名古屋城, 熱田神宮伝馬町, 熱田神宮西). Transfers list the lines
// that share the station (栄 ↔ 名鉄瀬戸線 栄町 counts as one interchange).

window.LINE = {
  code: "S", ja: "桜通線", key: "ngs", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.9, rot: -50, H: 900, padT: 40, padB: 60, padX: 120, side: "r", hW: 520, hPadX: 46, hLabel: 80, hGap: 30 }
};

// Display names for melody files in ../audio/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "../audio/announcements/nagoya-sakura-dori-line/NN - <en>.mp3", NN = S number (太閤通 01 … 徳重 21).
window.STATIONS = [
  { n: 1,  ann: false, ja: "太閤通",        en: "Taiko-dori",          code: "", lat: 35.1673, lon: 136.8748, mel: null, tr: [] },
  { n: 2,  ann: false, ja: "名古屋",        en: "Nagoya",              code: "", lat: 35.1704, lon: 136.8830, mel: null, tr: ["NHG", "SKT", "CA", "CFC", "KSC", "MNH", "KNG", "AON"] },
  { n: 3,  ann: false, ja: "国際センター",  en: "Kokusai Center",      code: "", lat: 35.1735, lon: 136.8902, mel: null, tr: [] },
  { n: 4,  ann: false, ja: "丸の内",        en: "Marunouchi",          code: "", lat: 35.1749, lon: 136.8975, mel: null, tr: ["NTM"] },
  { n: 5,  ann: false, ja: "久屋大通",      en: "Hisaya-odori",        code: "", lat: 35.1739, lon: 136.9086, mel: null, tr: ["NMJ"] },
  { n: 6,  ann: false, ja: "高岳",          en: "Takaoka",             code: "", lat: 35.1745, lon: 136.9163, mel: null, tr: [] },
  { n: 7,  ann: false, ja: "車道",          en: "Kurumamichi",         code: "", lat: 35.1751, lon: 136.9258, mel: null, tr: [] },
  { n: 8,  ann: false, ja: "今池",          en: "Imaike",              code: "", lat: 35.1697, lon: 136.9372, mel: null, tr: ["NHG"] },
  { n: 9,  ann: false, ja: "吹上",          en: "Fukiage",             code: "", lat: 35.1583, lon: 136.9330, mel: null, tr: [] },
  { n: 10, ann: false, ja: "御器所",        en: "Gokiso",              code: "", lat: 35.1474, lon: 136.9331, mel: null, tr: ["NTM"] },
  { n: 11, ann: false, ja: "桜山",          en: "Sakurayama",          code: "", lat: 35.1395, lon: 136.9322, mel: null, tr: [] },
  { n: 12, ann: false, ja: "瑞穂区役所",    en: "Mizuho Kuyakusho",    code: "", lat: 35.1331, lon: 136.9353, mel: null, tr: [] },
  { n: 13, ann: false, ja: "瑞穂運動場西",  en: "Mizuho Undojo Nishi", code: "", lat: 35.1265, lon: 136.9387, mel: null, tr: [] },
  { n: 14, ann: false, ja: "新瑞橋",        en: "Aratamabashi",        code: "", lat: 35.1201, lon: 136.9348, side: "l", mel: null, tr: ["NMJ"] },
  { n: 15, ann: false, ja: "桜本町",        en: "Sakura-hommachi",     code: "", lat: 35.1135, lon: 136.9426, mel: null, tr: [] },
  { n: 16, ann: false, ja: "鶴里",          en: "Tsurusato",           code: "", lat: 35.1066, lon: 136.9479, mel: null, tr: [] },
  { n: 17, ann: false, ja: "野並",          en: "Nonami",              code: "", lat: 35.1001, lon: 136.9567, mel: null, tr: [] },
  { n: 18, ann: false, ja: "鳴子北",        en: "Naruko-kita",         code: "", lat: 35.1046, lon: 136.9677, mel: null, tr: [] },
  { n: 19, ann: false, ja: "相生山",        en: "Aioiyama",            code: "", lat: 35.1066, lon: 136.9804, mel: null, tr: [] },
  { n: 20, ann: false, ja: "神沢",          en: "Kamisawa",            code: "", lat: 35.1036, lon: 136.9897, mel: null, tr: [] },
  { n: 21, ann: false, ja: "徳重",          en: "Tokushige",           code: "", lat: 35.0997, lon: 137.0005, mel: null, tr: [] }
];
