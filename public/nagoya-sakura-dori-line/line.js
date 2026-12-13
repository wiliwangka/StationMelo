// 名古屋市営地下鉄桜通線 S01 太閤通 → S21 徳重 (west → south-east). Read by ../shared/app.js. Coordinates are approximate.
// Station names follow the 2023 renamings (太閤通, 名古屋城, 熱田神宮伝馬町, 熱田神宮西). Transfers list the lines
// that share the station (栄 ↔ 名鉄瀬戸線 栄町 counts as one interchange).

window.LINE = {
  code: "S", ja: "桜通線", key: "ngs", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.9, rot: -50, H: 900, padT: 40, padB: 60, padX: 120, side: "r", hW: 520, hPadX: 46, hLabel: 80, hGap: 30 }
};

// Display names for melody files in ../audio/melodies/. None yet: the audio folder has no melody for this line,
// so every `mel` is null.
window.MELODIES = {};

// Announcements: William's final audio folder (2026-12-12), one for every station.
// Announcements: "../audio/announcements/nagoya-sakura-dori-line/NN - <en>.mp3", NN = S number (太閤通 01 … 徳重 21).
// Melodies (2026-12-13): William's departure-melody folder. `mel` is the tune heard riding ▶, `back` riding ◀ (where the two differ).
Object.assign(window.MELODIES, {
  "ngs-261301": "オーバル (接近メロディ 徳重方面)",
  "ngs-f18f89": "チェリー (接近メロディ 中村区役所方面)"
});
window.STATIONS = [
  { n: 1,  ja: "太閤通",        en: "Taiko-dori",          code: "", lat: 35.1673, lon: 136.8748, mel: "ngs-261301", tr: [] },
  { n: 2,  ja: "名古屋",        en: "Nagoya",              code: "", lat: 35.1704, lon: 136.8830, mel: "ngs-261301", back: "ngs-f18f89", tr: ["NHG", "SKT", "CA", "CFC", "KSC", "MNH", "KNG", "AON"] },
  { n: 3,  ja: "国際センター",  en: "Kokusai Center",      code: "", lat: 35.1735, lon: 136.8902, mel: "ngs-261301", back: "ngs-f18f89", tr: [] },
  { n: 4,  ja: "丸の内",        en: "Marunouchi",          code: "", lat: 35.1749, lon: 136.8975, mel: "ngs-261301", back: "ngs-f18f89", tr: ["NTM"] },
  { n: 5,  ja: "久屋大通",      en: "Hisaya-odori",        code: "", lat: 35.1739, lon: 136.9086, mel: "ngs-261301", back: "ngs-f18f89", tr: ["NMJ"] },
  { n: 6,  ja: "高岳",          en: "Takaoka",             code: "", lat: 35.1745, lon: 136.9163, mel: "ngs-261301", back: "ngs-f18f89", tr: [] },
  { n: 7,  ja: "車道",          en: "Kurumamichi",         code: "", lat: 35.1751, lon: 136.9258, mel: "ngs-261301", back: "ngs-f18f89", tr: [] },
  { n: 8,  ja: "今池",          en: "Imaike",              code: "", lat: 35.1697, lon: 136.9372, mel: "ngs-261301", back: "ngs-f18f89", tr: ["NHG"] },
  { n: 9,  ja: "吹上",          en: "Fukiage",             code: "", lat: 35.1583, lon: 136.9330, mel: "ngs-261301", back: "ngs-f18f89", tr: [] },
  { n: 10, ja: "御器所",        en: "Gokiso",              code: "", lat: 35.1474, lon: 136.9331, mel: "ngs-261301", back: "ngs-f18f89", tr: ["NTM"] },
  { n: 11, ja: "桜山",          en: "Sakurayama",          code: "", lat: 35.1395, lon: 136.9322, mel: "ngs-261301", back: "ngs-f18f89", tr: [] },
  { n: 12, ja: "瑞穂区役所",    en: "Mizuho Kuyakusho",    code: "", lat: 35.1331, lon: 136.9353, mel: "ngs-261301", back: "ngs-f18f89", tr: [] },
  { n: 13, ja: "瑞穂運動場西",  en: "Mizuho Undojo Nishi", code: "", lat: 35.1265, lon: 136.9387, mel: "ngs-261301", back: "ngs-f18f89", tr: [] },
  { n: 14, ja: "新瑞橋",        en: "Aratamabashi",        code: "", lat: 35.1201, lon: 136.9348, side: "l", mel: "ngs-261301", back: "ngs-f18f89", tr: ["NMJ"] },
  { n: 15, ja: "桜本町",        en: "Sakura-hommachi",     code: "", lat: 35.1135, lon: 136.9426, mel: "ngs-261301", back: "ngs-f18f89", tr: [] },
  { n: 16, ja: "鶴里",          en: "Tsurusato",           code: "", lat: 35.1066, lon: 136.9479, mel: "ngs-261301", back: "ngs-f18f89", tr: [] },
  { n: 17, ja: "野並",          en: "Nonami",              code: "", lat: 35.1001, lon: 136.9567, mel: "ngs-261301", back: "ngs-f18f89", tr: [] },
  { n: 18, ja: "鳴子北",        en: "Naruko-kita",         code: "", lat: 35.1046, lon: 136.9677, mel: "ngs-261301", back: "ngs-f18f89", tr: [] },
  { n: 19, ja: "相生山",        en: "Aioiyama",            code: "", lat: 35.1066, lon: 136.9804, mel: "ngs-261301", back: "ngs-f18f89", tr: [] },
  { n: 20, ja: "神沢",          en: "Kamisawa",            code: "", lat: 35.1036, lon: 136.9897, mel: "ngs-261301", back: "ngs-f18f89", tr: [] },
  { n: 21, ja: "徳重",          en: "Tokushige",           code: "", lat: 35.0997, lon: 137.0005, mel: "ngs-f18f89", tr: [] }
];
