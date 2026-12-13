// 東急大井町線 OM01 大井町 → OM16 溝の口. Read by ../shared/app.js. Coordinates are approximate.
// 二子玉川 – 溝の口 is shared with the 田園都市線: 各停 stop at 二子新地 and 高津, which only have DT numbers (`pre: "DT"`).
window.LINE = {
  code: "OM", ja: "東急大井町線", key: "om", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 760, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hAngle: 45, hGap: 24 }
};

// Display names for the melody files in ../audio/melodies/ (no recordings yet).
window.MELODIES = {};

// Announcements: William's final audio folder (2026-12-12), one for every station.
// No melody recordings for this line yet, so every `mel` is null.
// Announcements: "../audio/announcements/oimachi-line/NN - <en>.mp3", NN = position in riding order (01 大井町 … 18 溝の口).
window.STATIONS = [
  { n: 1,    ja: "大井町",    en: "Oimachi",         code: "",     lat: 35.6065, lon: 139.7349, mel: null, tr: ["JK", "R"] },
  { n: 2,    ja: "下神明",    en: "Shimo-shimmei",   code: "",     lat: 35.6087, lon: 139.7262, mel: null, tr: [] },
  { n: 3,    ja: "戸越公園",   en: "Togoshi-koen",    code: "",     lat: 35.6087, lon: 139.7183, mel: null, tr: [] },
  { n: 4,    ja: "中延",     en: "Nakanobu",        code: "",     lat: 35.6058, lon: 139.7127, mel: null, tr: ["A"] },
  { n: 5,    ja: "荏原町",    en: "Ebaramachi",      code: "",     lat: 35.6038, lon: 139.7075, mel: null, tr: [] },
  { n: 6,    ja: "旗の台",    en: "Hatanodai",       code: "",     lat: 35.6048, lon: 139.7023, mel: null, tr: ["IK"] },
  { n: 7,    ja: "北千束",    en: "Kita-senzoku",    code: "",     lat: 35.6067, lon: 139.6930, mel: null, tr: [] },
  { n: 8,    ja: "大岡山",    en: "Ookayama",        code: "",     lat: 35.6075, lon: 139.6858, mel: null, tr: ["MG"] },
  { n: 9,    ja: "緑が丘",    en: "Midorigaoka",     code: "",     lat: 35.6060, lon: 139.6793, mel: null, tr: [] },
  { n: 10,   ja: "自由が丘",   en: "Jiyugaoka",       code: "",     lat: 35.6076, lon: 139.6687, mel: null, tr: ["TY"] },
  { n: 11,   ja: "九品仏",    en: "Kuhombutsu",      code: "",     lat: 35.6050, lon: 139.6610, mel: null, tr: [] },
  { n: 12,   ja: "尾山台",    en: "Oyamadai",        code: "",     lat: 35.6070, lon: 139.6540, mel: null, tr: [] },
  { n: 13,   ja: "等々力",    en: "Todoroki",        code: "",     lat: 35.6083, lon: 139.6478, mel: null, tr: [] },
  { n: 14,   ja: "上野毛",    en: "Kaminoge",        code: "",     lat: 35.6118, lon: 139.6388, mel: null, tr: [] },
  { n: 15,   ja: "二子玉川",   en: "Futako-tamagawa", code: "",     lat: 35.6118, lon: 139.6267, mel: null, tr: ["DT"] },
  { n: 8,    pre: "DT", ja: "二子新地",   en: "Futako-shinchi",  code: "",     lat: 35.6075, lon: 139.6227, mel: null, tr: ["DT"] },
  { n: 9,    pre: "DT", ja: "高津",     en: "Takatsu",         code: "",     lat: 35.6033, lon: 139.6176, mel: null, tr: ["DT"] },
  { n: 16,   ja: "溝の口",    en: "Mizonokuchi",     code: "",     lat: 35.5998, lon: 139.6107, mel: null, tr: ["DT", "JN"], thru: ["DT"] }
];
