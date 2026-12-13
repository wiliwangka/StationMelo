// JR 埼京線 JA08 大崎 → JA26 大宮 (北行 / northbound order). Read by ../shared/app.js. Coordinates are approximate.
// JA numbers start at 08 to follow on from the りんかい線 (R01 新木場 – R08 大崎), which most trains run through onto.
// Trains continue past 大宮 on the 川越線 to 川越 (no JA numbers there, so not on this page).
window.LINE = {
  code: "JA", ja: "埼京線", key: "ja", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 900, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for the melody files in ../audio/melodies/.
window.MELODIES = {
  ikst00601: "JRE-IKST-006-01 (都会の街並み 南行)",
  ikst00602: "JRE-IKST-006-02 (都会の街並み 北行)",
  ikst01802: "JRE-IKST-018-02",
  "mel-01007350": "第三の男 G",
  "mel-4a7d3665": "第三の男 H",
  ikst02102: "JRE-IKST-021-02",
  "ikst00602-408e": "JRE-IKST-006-02 (高音)",
  "ikst00601-6799": "JRE-IKST-006-01 (高音)",
  kogen: "高原",
  "mel-561ad478": "ああ わが戸田市",
  ikst00605: "JRE-IKST-006-05",
  ikst01401: "JRE-IKST-014-01",
};

// What the platforms play (announcements are in, from William's final audio folder (2026-12-12); `mel` stays null where no recording is in yet):
// most Saikyō platforms play JRE-IKST-006, nicknamed 「都会の街並み」: -01 southbound, -02 northbound
// (wikiwiki.jp/sta_melodys, 2025-07). No source found for 恵比寿, 十条, 北赤羽 and 浮間舟渡.
// Melodies: ekimero.com station recordings, `mel` riding ▶ (北行) and `back` riding ◀ (南行). Announcements: William's final audio folder (2026-12-12), one for every station.
// Announcements: "../audio/announcements/saikyo-line/NN - <en>.mp3", NN = position in riding order (01 大崎 … 19 大宮).
window.STATIONS = [
  { n: 8,    ja: "大崎",    en: "Osaki",          code: "OSK",  lat: 35.6197, lon: 139.7286, mel: "ikst01802", tr: ["JY", "JS", "R"], thru: ["R", "SO"] },
  { n: 9,    ja: "恵比寿",   en: "Ebisu",          code: "EBS",  lat: 35.6467, lon: 139.7101, mel: "mel-01007350", back: "mel-4a7d3665", tr: ["JY", "JS", "H"] },
  { n: 10,   ja: "渋谷",    en: "Shibuya",        code: "SBY",  lat: 35.6580, lon: 139.7016, mel: "ikst00602", back: "ikst00601", tr: ["JY", "JS", "G", "Z", "F", "TY", "DT", "IN"] },
  { n: 11,   ja: "新宿",    en: "Shinjuku",       code: "SJK",  lat: 35.6896, lon: 139.7006, mel: "ikst02102", back: "ikst00601", tr: ["JY", "JC", "JB", "JS", "OH", "KO", "M", "S", "E"] },
  { n: 12,   ja: "池袋",    en: "Ikebukuro",      code: "IKB",  lat: 35.7295, lon: 139.7109, mel: "ikst00602", back: "ikst00601", tr: ["JY", "JS", "SI", "TJ", "M", "Y", "F"] },
  { n: 13,   ja: "板橋",    en: "Itabashi",       code: "",     lat: 35.7456, lon: 139.7193, mel: "ikst00602-408e", back: "ikst00601-6799", tr: ["I"] },
  { n: 14,   ja: "十条",    en: "Jujo",           code: "",     lat: 35.7600, lon: 139.7225, mel: "kogen", tr: [] },
  { n: 15,   ja: "赤羽",    en: "Akabane",        code: "ABN",  lat: 35.7779, lon: 139.7209, mel: "ikst00602-408e", back: "ikst00601-6799", tr: ["JK", "JU", "JTK", "JS"] },
  { n: 16,   ja: "北赤羽",   en: "Kita-akabane",   code: "",     lat: 35.7871, lon: 139.7056, mel: "kogen", tr: [] },
  { n: 17,   ja: "浮間舟渡",  en: "Ukima-funado",   code: "",     lat: 35.7913, lon: 139.6912, mel: "kogen", tr: [] },
  { n: 18,   ja: "戸田公園",  en: "Toda-koen",      code: "",     lat: 35.8079, lon: 139.6782, mel: "ikst00602", back: "mel-561ad478", tr: [] },
  { n: 19,   ja: "戸田",    en: "Toda",           code: "",     lat: 35.8178, lon: 139.6699, mel: "ikst00602", back: "mel-561ad478", tr: [] },
  { n: 20,   ja: "北戸田",   en: "Kita-toda",      code: "",     lat: 35.8263, lon: 139.6612, mel: "ikst00602", back: "mel-561ad478", tr: [] },
  { n: 21,   ja: "武蔵浦和",  en: "Musashi-urawa",  code: "",     lat: 35.8456, lon: 139.6476, mel: "ikst00605", back: "ikst00601", tr: ["JM"] },
  { n: 22,   ja: "中浦和",   en: "Naka-urawa",     code: "",     lat: 35.8559, lon: 139.6372, mel: "ikst00602", back: "ikst00601", tr: [] },
  { n: 23,   ja: "南与野",   en: "Minami-yono",    code: "",     lat: 35.8685, lon: 139.6337, mel: "ikst00602", back: "ikst00601", tr: [] },
  { n: 24,   ja: "与野本町",  en: "Yono-hommachi",  code: "",     lat: 35.8803, lon: 139.6280, mel: "ikst00602", back: "ikst00601", tr: [] },
  { n: 25,   ja: "北与野",   en: "Kita-yono",      code: "",     lat: 35.8913, lon: 139.6286, mel: "ikst00602", back: "ikst00601", tr: [] },
  { n: 26,   ja: "大宮",    en: "Omiya",          code: "OMY",  lat: 35.9063, lon: 139.6237, mel: "ikst00602", back: "ikst01401", tr: ["SKH", "SKJ", "SKR", "SKY", "SKA", "JK", "JU", "JTK", "JS", "KWG", "TD", "NS"], thru: ["KWG"] }
];
