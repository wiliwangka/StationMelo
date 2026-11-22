// JR東海 中央本線 (中央西線) CF00 名古屋 → CF19 中津川 (east-bound order, 79.9 km, 20 stations). The line runs on to
// 塩尻 (CF20 落合川 … CF42), but the numbered city service ends at 中津川. Not the JR東日本 中央線快速 (../chuo-line/).
// Read by ../shared/app.js. Coordinates from Wikidata (rounded). JR東海 rings a bell, not a melody, at most stations.
window.LINE = {
  code: "CF", ja: "中央本線", key: "cfc", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.85, H: 900, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../shared/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = station number (00 名古屋 … 19 中津川).
window.STATIONS = [
  { n: 0,  ann: false, ja: "名古屋",   en: "Nagoya",        code: "", lat: 35.1708, lon: 136.8810, mel: null, tr: ["SKT", "CA", "KSC", "AON", "MNH", "KNG", "NHG", "NSD"] },
  { n: 1,  ann: false, ja: "金山",     en: "Kanayama",      code: "", lat: 35.1428, lon: 136.9009, mel: null, tr: ["CA", "MNH", "NMJ", "NMK"] },
  { n: 2,  ann: false, ja: "鶴舞",     en: "Tsurumai",      code: "", lat: 35.1570, lon: 136.9182, mel: null, tr: ["NTM"] },
  { n: 3,  ann: false, ja: "千種",     en: "Chikusa",       code: "", lat: 35.1701, lon: 136.9307, mel: null, tr: ["NHG"] },
  { n: 4,  ann: false, ja: "大曽根",   en: "Ozone",         code: "", lat: 35.1900, lon: 136.9370, mel: null, tr: ["NMJ", "MST", "YTL"] },
  { n: 5,  ann: false, ja: "新守山",   en: "Shin-Moriyama", code: "", lat: 35.2073, lon: 136.9512, mel: null, tr: [] },
  { n: 6,  ann: false, ja: "勝川",     en: "Kachigawa",     code: "", lat: 35.2300, lon: 136.9564, mel: null, tr: ["JHK"] },
  { n: 7,  ann: false, ja: "春日井",   en: "Kasugai",       code: "", lat: 35.2431, lon: 136.9850, mel: null, tr: [] },
  { n: 8,  ann: false, ja: "神領",     en: "Jinryo",        code: "", lat: 35.2564, lon: 137.0100, mel: null, tr: [] },
  { n: 9,  ann: false, ja: "高蔵寺",   en: "Kozoji",        code: "", lat: 35.2643, lon: 137.0436, mel: null, tr: ["AKT"] },
  { n: 10, ann: false, ja: "定光寺",   en: "Jokoji",        code: "", lat: 35.2782, lon: 137.0811, mel: null, tr: [] },
  { n: 11, ann: false, ja: "古虎渓",   en: "Kokokei",       code: "", lat: 35.3033, lon: 137.1011, mel: null, tr: [] },
  { n: 12, ann: false, ja: "多治見",   en: "Tajimi",        code: "", lat: 35.3353, lon: 137.1210, mel: null, tr: ["TAI"] },
  { n: 13, ann: false, ja: "土岐市",   en: "Tokishi",       code: "", lat: 35.3599, lon: 137.1827, mel: null, tr: [] },
  { n: 14, ann: false, ja: "瑞浪",     en: "Mizunami",      code: "", lat: 35.3689, lon: 137.2523, mel: null, tr: [] },
  { n: 15, ann: false, ja: "釜戸",     en: "Kamado",        code: "", lat: 35.4112, lon: 137.3052, mel: null, tr: [] },
  { n: 16, ann: false, ja: "武並",     en: "Takenami",      code: "", lat: 35.4377, lon: 137.3539, mel: null, tr: [] },
  { n: 17, ann: false, ja: "恵那",     en: "Ena",           code: "", lat: 35.4551, lon: 137.4082, mel: null, tr: ["AKR"] },
  { n: 18, ann: false, ja: "美乃坂本", en: "Mino-Sakamoto", code: "", lat: 35.4794, lon: 137.4501, mel: null, tr: [] },
  { n: 19, ann: false, ja: "中津川",   en: "Nakatsugawa",   code: "", lat: 35.5005, lon: 137.5032, mel: null, tr: [] }
];
