// 近鉄名古屋線 E01 近鉄名古屋 → E43 桃園 → E61 伊勢中川 (south-bound order, 78.8 km, 44 stations). Kintetsu counts the
// line from 伊勢中川 (km 0), which is E61 / D61 / M61 for all three lines it joins, so the numbers jump from 43 to 61.
// Read by ../shared/app.js. Coordinates from Wikidata (rounded). Transfers follow the Kintetsu station table.
window.LINE = {
  code: "E", ja: "近鉄名古屋線", key: "kng", loop: false, done: "全駅制覇！",
  map: { type: "fit", even: 0.9, H: 1000, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hAngle: 45, hGap: 30 }
};

// Display names for melody files in ../shared/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = station number (01 近鉄名古屋 … 61 伊勢中川).
window.STATIONS = [
  { n: 1,  ann: false, ja: "近鉄名古屋", en: "Kintetsu-Nagoya",    code: "", lat: 35.1691, lon: 136.8843, mel: null, tr: ["SKT", "CA", "CFC", "KSC", "MNH", "NHG", "NSD", "AON"] },
  { n: 2,  ann: false, ja: "米野",       en: "Komeno",             code: "", lat: 35.1616, lon: 136.8800, mel: null, tr: [] },
  { n: 3,  ann: false, ja: "黄金",       en: "Kogane",             code: "", lat: 35.1563, lon: 136.8706, mel: null, tr: [] },
  { n: 4,  ann: false, ja: "烏森",       en: "Kasumori",           code: "", lat: 35.1530, lon: 136.8640, mel: null, tr: [] },
  { n: 5,  ann: false, ja: "近鉄八田",   en: "Kintetsu-Hatta",     code: "", lat: 35.1495, lon: 136.8543, mel: null, tr: ["KSC", "NHG"] },
  { n: 6,  ann: false, ja: "伏屋",       en: "Fushiya",            code: "", lat: 35.1402, lon: 136.8275, mel: null, tr: [] },
  { n: 7,  ann: false, ja: "戸田",       en: "Toda",               code: "", lat: 35.1329, lon: 136.8080, mel: null, tr: [] },
  { n: 8,  ann: false, ja: "近鉄蟹江",   en: "Kintetsu-Kanie",     code: "", lat: 35.1297, lon: 136.7942, mel: null, tr: [] },
  { n: 9,  ann: false, ja: "富吉",       en: "Tomiyoshi",          code: "", lat: 35.1234, lon: 136.7690, mel: null, tr: [] },
  { n: 10, ann: false, ja: "佐古木",     en: "Sakogi",             code: "", lat: 35.1195, lon: 136.7522, mel: null, tr: [] },
  { n: 11, ann: false, ja: "近鉄弥富",   en: "Kintetsu-Yatomi",    code: "", lat: 35.1136, lon: 136.7276, mel: null, tr: [] },
  { n: 12, ann: false, ja: "近鉄長島",   en: "Kintetsu-Nagashima", code: "", lat: 35.0978, lon: 136.6967, mel: null, tr: [] },
  { n: 13, ann: false, ja: "桑名",       en: "Kuwana",             code: "", lat: 35.0675, lon: 136.6831, mel: null, tr: ["KSC", "YRO", "SGH"] },
  { n: 14, ann: false, ja: "益生",       en: "Masuo",              code: "", lat: 35.0589, lon: 136.6789, mel: null, tr: [] },
  { n: 15, ann: false, ja: "伊勢朝日",   en: "Ise-Asahi",          code: "", lat: 35.0382, lon: 136.6690, mel: null, tr: [] },
  { n: 16, ann: false, ja: "川越富洲原", en: "Kawagoe-Tomisuhara", code: "", lat: 35.0166, lon: 136.6605, mel: null, tr: [] },
  { n: 17, ann: false, ja: "近鉄富田",   en: "Kintetsu-Tomida",    code: "", lat: 35.0068, lon: 136.6497, mel: null, tr: ["SGS"] },
  { n: 18, ann: false, ja: "霞ヶ浦",     en: "Kasumigaura",        code: "", lat: 34.9928, lon: 136.6366, mel: null, tr: [] },
  { n: 19, ann: false, ja: "阿倉川",     en: "Akuragawa",          code: "", lat: 34.9847, lon: 136.6287, mel: null, tr: [] },
  { n: 20, ann: false, ja: "川原町",     en: "Kawaramachi",        code: "", lat: 34.9767, lon: 136.6229, mel: null, tr: [] },
  { n: 21, ann: false, ja: "近鉄四日市", en: "Kintetsu-Yokkaichi", code: "", lat: 34.9670, lon: 136.6187, mel: null, tr: ["KYN", "YAS"] },
  { n: 22, ann: false, ja: "新正",       en: "Shinsho",            code: "", lat: 34.9555, lon: 136.6187, mel: null, tr: [] },
  { n: 23, ann: false, ja: "海山道",     en: "Miyamado",           code: "", lat: 34.9429, lon: 136.6229, mel: null, tr: [] },
  { n: 24, ann: false, ja: "塩浜",       en: "Shiohama",           code: "", lat: 34.9324, lon: 136.6222, mel: null, tr: [] },
  { n: 25, ann: false, ja: "北楠",       en: "Kita-Kusu",          code: "", lat: 34.9161, lon: 136.6250, mel: null, tr: [] },
  { n: 26, ann: false, ja: "楠",         en: "Kusu",               code: "", lat: 34.9044, lon: 136.6311, mel: null, tr: [] },
  { n: 27, ann: false, ja: "長太ノ浦",   en: "Nagonoura",          code: "", lat: 34.8919, lon: 136.6264, mel: null, tr: [] },
  { n: 28, ann: false, ja: "箕田",       en: "Mida",               code: "", lat: 34.8800, lon: 136.6221, mel: null, tr: [] },
  { n: 29, ann: false, ja: "伊勢若松",   en: "Ise-Wakamatsu",      code: "", lat: 34.8693, lon: 136.6166, mel: null, tr: ["KSZ"] },
  { n: 30, ann: false, ja: "千代崎",     en: "Chiyozaki",          code: "", lat: 34.8544, lon: 136.6079, mel: null, tr: [] },
  { n: 31, ann: false, ja: "白子",       en: "Shiroko",            code: "", lat: 34.8340, lon: 136.5896, mel: null, tr: [] },
  { n: 32, ann: false, ja: "鼓ヶ浦",     en: "Tsuzumigaura",       code: "", lat: 34.8260, lon: 136.5810, mel: null, tr: [] },
  { n: 33, ann: false, ja: "磯山",       en: "Isoyama",            code: "", lat: 34.8125, lon: 136.5686, mel: null, tr: [] },
  { n: 34, ann: false, ja: "千里",       en: "Chisato",            code: "", lat: 34.7986, lon: 136.5563, mel: null, tr: [] },
  { n: 35, ann: false, ja: "豊津上野",   en: "Toyotsu-Ueno",       code: "", lat: 34.7855, lon: 136.5440, mel: null, tr: [] },
  { n: 36, ann: false, ja: "白塚",       en: "Shiratsuka",         code: "", lat: 34.7704, lon: 136.5325, mel: null, tr: [] },
  { n: 37, ann: false, ja: "高田本山",   en: "Takadahonzan",       code: "", lat: 34.7556, lon: 136.5160, mel: null, tr: [] },
  { n: 38, ann: false, ja: "江戸橋",     en: "Edobashi",           code: "", lat: 34.7436, lon: 136.5141, mel: null, tr: [] },
  { n: 39, ann: false, ja: "津",         en: "Tsu",                code: "", lat: 34.7340, lon: 136.5100, mel: null, tr: ["KSE", "ISR"] },
  { n: 40, ann: false, ja: "津新町",     en: "Tsu-Shimmachi",      code: "", lat: 34.7158, lon: 136.5000, mel: null, tr: [] },
  { n: 41, ann: false, ja: "南が丘",     en: "Minamigaoka",        code: "", lat: 34.6924, lon: 136.4966, mel: null, tr: [] },
  { n: 42, ann: false, ja: "久居",       en: "Hisai",              code: "", lat: 34.6757, lon: 136.4779, mel: null, tr: [] },
  { n: 43, ann: false, ja: "桃園",       en: "Momozono",           code: "", lat: 34.6636, lon: 136.4774, mel: null, tr: [] },
  { n: 61, ann: false, ja: "伊勢中川",   en: "Ise-Nakagawa",       code: "", lat: 34.6350, lon: 136.4779, mel: null, tr: ["KIO", "KYM"] }
];
