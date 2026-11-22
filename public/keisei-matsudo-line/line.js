// 京成松戸線 (the former 新京成線, merged into 京成 in April 2025) KS26 京成津田沼 → KS88 松戸.
// Read by ../shared/app.js. Coordinates and station numbers from the station_database open data (rounded).
window.LINE = {
  code: "KS", ja: "京成松戸線", key: "ksmt", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 672, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 24 }
};

// Display names for the melody files in ../shared/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = position in riding order (01 京成津田沼 … 24 松戸).
window.STATIONS = [
  { n: 26,   ann: false, ja: "京成津田沼", en: "Keisei Tsudanuma", code: "", lat: 35.6836, lon: 140.0248, mel: null, tr: ["KS", "KSCB"] },
  { n: 66,   ann: false, ja: "新津田沼", en: "Shin-Tsudanuma", code: "", lat: 35.6902, lon: 140.0237, mel: null, tr: [] },
  { n: 67,   ann: false, ja: "前原", en: "Maebara", code: "", lat: 35.7007, lon: 140.0275, mel: null, tr: [] },
  { n: 68,   ann: false, ja: "薬園台", en: "Yakuendai", code: "", lat: 35.7103, lon: 140.0376, mel: null, tr: [] },
  { n: 69,   ann: false, ja: "習志野", en: "Narashino", code: "", lat: 35.7153, lon: 140.0428, mel: null, tr: [] },
  { n: 70,   ann: false, ja: "北習志野", en: "Kita-Narashino", code: "", lat: 35.7213, lon: 140.0422, mel: null, tr: ["TR"] },
  { n: 71,   ann: false, ja: "高根木戸", en: "Takanekido", code: "", lat: 35.7266, lon: 140.0349, mel: null, tr: [] },
  { n: 72,   ann: false, ja: "高根公団", en: "Takanekodan", code: "", lat: 35.7304, lon: 140.0294, mel: null, tr: [] },
  { n: 73,   ann: false, ja: "滝不動", en: "Takifudo", code: "", lat: 35.7380, lon: 140.0262, mel: null, tr: [] },
  { n: 74,   ann: false, ja: "三咲", en: "Misaki", code: "", lat: 35.7492, lon: 140.0285, mel: null, tr: [] },
  { n: 75,   ann: false, ja: "二和向台", en: "Futawamukodai", code: "", lat: 35.7538, lon: 140.0237, mel: null, tr: [] },
  { n: 76,   ann: false, ja: "鎌ヶ谷大仏", en: "Kamagaya-Daibutsu", code: "", lat: 35.7578, lon: 140.0138, mel: null, tr: [] },
  { n: 77,   ann: false, ja: "初富", en: "Hatsutomi", code: "", lat: 35.7720, lon: 140.0005, mel: null, tr: [] },
  { n: 78,   ann: false, ja: "新鎌ヶ谷", en: "Shin-Kamagaya", code: "", lat: 35.7802, lon: 139.9995, mel: null, tr: ["TD", "KSSA", "KSHS"] },
  { n: 79,   ann: false, ja: "北初富", en: "Kita-Hatsutomi", code: "", lat: 35.7772, lon: 139.9923, mel: null, tr: [] },
  { n: 80,   ann: false, ja: "くぬぎ山", en: "Kunugiyama", code: "", lat: 35.7823, lon: 139.9757, mel: null, tr: [] },
  { n: 81,   ann: false, ja: "元山", en: "Motoyama", code: "", lat: 35.7902, lon: 139.9758, mel: null, tr: [] },
  { n: 82,   ann: false, ja: "五香", en: "Goko", code: "", lat: 35.7973, lon: 139.9658, mel: null, tr: [] },
  { n: 83,   ann: false, ja: "常盤平", en: "Tokiwadaira", code: "", lat: 35.8032, lon: 139.9495, mel: null, tr: [] },
  { n: 84,   ann: false, ja: "八柱", en: "Yabashira", code: "", lat: 35.7914, lon: 139.9374, mel: null, tr: [] },
  { n: 85,   ann: false, ja: "みのり台", en: "Minoridai", code: "", lat: 35.7893, lon: 139.9295, mel: null, tr: [] },
  { n: 86,   ann: false, ja: "松戸新田", en: "Matsudo-Shinden", code: "", lat: 35.7907, lon: 139.9228, mel: null, tr: [] },
  { n: 87,   ann: false, ja: "上本郷", en: "Kamihongo", code: "", lat: 35.7895, lon: 139.9160, mel: null, tr: [] },
  { n: 88,   ann: false, ja: "松戸", en: "Matsudo", code: "MTD", lat: 35.7845, lon: 139.9008, mel: null, tr: ["JJ", "JL"] }
];
