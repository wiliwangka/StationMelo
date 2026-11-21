// 中央・総武線各駅停車 (JB01 三鷹 → JB39 千葉), 千葉方面 order. Read by ../shared/app.js.
// Coordinates are approximate. Transfers follow Wikipedia's station table.
window.LINE = {
  code: "JB", ja: "中央・総武線", key: "jb", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.9, H: 1050, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 40, hLabel: 80, hGap: 34 }
};

// Display names for the departure-melody files in ../shared/melodies/.
window.MELODIES = {
  springbox: "スプリングボックス", sf3: "教会の見える駅（SF-3）", sh23: "JR-SH2-3", gotadelvient: "Gota del Vient",
  melody: "メロディー", bella: "ベル", sh5: "JR-SH5", fightingspirita: "闘魂こめて", sh6: "JR-SH6",
  harunew: "春 New Ver.", medakaa: "めだかの学校", tanabatac: "たなばたさま", furuiorgel: "古いオルゴール"
};

// `mel` = file in ../shared/melodies/ (without .mp3), or null while we don't have the recording yet.
// First pass from takumick.com/chuosobulocal-melody (2020). In June 2025 浅草橋, 錦糸町, 亀戸, 平井, 新小岩
// and 小岩 switched to the IKST series, and 本八幡 / 西千葉 dropped JR-SH2-1/2-3 (ameblo 5617ichi), so
// those stay null until we know the new tune. 千葉 has no melody (bell + announcement only).
// The announcement file is "train announcement/NN - <en>.mp3".
window.STATIONS = [
  { n: 1,  ja: "三鷹",       en: "Mitaka",           code: "MTK", lat: 35.7027, lon: 139.5607, mel: "medakaa", tr: ["JC"] },
  { n: 2,  ja: "吉祥寺",     en: "Kichijoji",        code: "KCJ", lat: 35.7031, lon: 139.5798, mel: "springbox", tr: ["JC", "IN"] },
  { n: 3,  ja: "西荻窪",     en: "Nishi-Ogikubo",    code: "",    lat: 35.7037, lon: 139.5993, mel: "sf3", tr: ["JC"] },
  { n: 4,  ja: "荻窪",       en: "Ogikubo",          code: "OGK", lat: 35.7046, lon: 139.6200, mel: "sh23", tr: ["JC", "M"] },
  { n: 5,  ja: "阿佐ケ谷",   en: "Asagaya",          code: "",    lat: 35.7049, lon: 139.6359, mel: "tanabatac", tr: ["JC"] },
  { n: 6,  ja: "高円寺",     en: "Koenji",           code: "",    lat: 35.7054, lon: 139.6496, mel: null, tr: ["JC"] },
  { n: 7,  ja: "中野",       en: "Nakano",           code: "NKN", lat: 35.7056, lon: 139.6657, mel: "gotadelvient", tr: ["JC", "T"] },
  { n: 8,  ja: "東中野",     en: "Higashi-Nakano",   code: "",    lat: 35.7064, lon: 139.6828, mel: "sf3", tr: ["E"] },
  { n: 9,  ja: "大久保",     en: "Okubo",            code: "",    lat: 35.7008, lon: 139.6973, mel: "sf3", tr: ["JY"] },
  { n: 10, ja: "新宿",       en: "Shinjuku", side: "t",         code: "SJK", lat: 35.6896, lon: 139.7006, mel: "melody", tr: ["JC", "JY", "JA", "JS", "M", "S", "E", "KO", "OH", "SS"] },
  { n: 11, ja: "代々木",     en: "Yoyogi", side: "l",           code: "YYG", lat: 35.6831, lon: 139.7020, mel: "furuiorgel", tr: ["JY", "E"] },
  { n: 12, ja: "千駄ケ谷",   en: "Sendagaya", side: "l",        code: "",    lat: 35.6812, lon: 139.7113, mel: "bella", tr: ["E"] },
  { n: 13, ja: "信濃町",     en: "Shinanomachi", side: "l",     code: "",    lat: 35.6800, lon: 139.7203, mel: "sh5", tr: [] },
  { n: 14, ja: "四ツ谷",     en: "Yotsuya", side: "b",        code: "YTY", lat: 35.6860, lon: 139.7302, mel: "sf3", tr: ["JC", "M", "N"] },
  { n: 15, ja: "市ケ谷",     en: "Ichigaya", side: "t",       code: "",    lat: 35.6911, lon: 139.7357, mel: "sf3", tr: ["Y", "N", "S"] },
  { n: 16, ja: "飯田橋",     en: "Iidabashi",        code: "IDB", lat: 35.7021, lon: 139.7450, mel: "sf3", tr: ["T", "Y", "N", "E"] },
  { n: 17, ja: "水道橋",     en: "Suidobashi",       code: "",    lat: 35.7020, lon: 139.7536, mel: "fightingspirita", tr: ["I"] },
  { n: 18, ja: "御茶ノ水",   en: "Ochanomizu",       code: "OCH", lat: 35.6993, lon: 139.7651, mel: "sh6", tr: ["JC", "M", "C"] },
  { n: 19, ja: "秋葉原",     en: "Akihabara",        code: "AKB", lat: 35.6984, lon: 139.7731, mel: "harunew", tr: ["JY", "JK", "H", "TX", "S"] },
  { n: 20, ja: "浅草橋",     en: "Asakusabashi",     code: "",    lat: 35.6972, lon: 139.7859, mel: null, tr: ["A"] },
  { n: 21, ja: "両国",       en: "Ryogoku",          code: "",    lat: 35.6960, lon: 139.7936, mel: null, tr: ["E"] },
  { n: 22, ja: "錦糸町",     en: "Kinshicho",        code: "KNC", lat: 35.6967, lon: 139.8145, mel: null, tr: ["JO", "Z"] },
  { n: 23, ja: "亀戸",       en: "Kameido",          code: "",    lat: 35.6974, lon: 139.8263, mel: null, tr: ["TS"] },
  { n: 24, ja: "平井",       en: "Hirai",            code: "",    lat: 35.7062, lon: 139.8424, mel: null, tr: [] },
  { n: 25, ja: "新小岩",     en: "Shin-Koiwa",       code: "",    lat: 35.7168, lon: 139.8580, mel: null, tr: ["JO"] },
  { n: 26, ja: "小岩",       en: "Koiwa",            code: "",    lat: 35.7330, lon: 139.8823, mel: null, tr: [] },
  { n: 27, ja: "市川",       en: "Ichikawa",         code: "",    lat: 35.7290, lon: 139.9087, mel: null, tr: ["JO"] },
  { n: 28, ja: "本八幡",     en: "Motoyawata",       code: "",    lat: 35.7215, lon: 139.9273, mel: null, tr: ["S"] },
  { n: 29, ja: "下総中山",   en: "Shimosa-Nakayama", code: "",    lat: 35.7108, lon: 139.9441, mel: "gotadelvient", tr: [] },
  { n: 30, ja: "西船橋",     en: "Nishi-Funabashi",  code: "NFB", lat: 35.7074, lon: 139.9590, mel: "gotadelvient", tr: ["JM", "T", "TR"] },
  { n: 31, ja: "船橋",       en: "Funabashi",        code: "FNB", lat: 35.7020, lon: 139.9852, mel: "gotadelvient", tr: ["JO", "TD", "KS"] },
  { n: 32, ja: "東船橋",     en: "Higashi-Funabashi", code: "",   lat: 35.6955, lon: 140.0030, mel: "gotadelvient", tr: [] },
  { n: 33, ja: "津田沼",     en: "Tsudanuma",        code: "TDN", lat: 35.6912, lon: 140.0207, mel: "gotadelvient", tr: ["JO", "KS"] },
  { n: 34, ja: "幕張本郷",   en: "Makuharihongo",    code: "",    lat: 35.6727, lon: 140.0420, mel: "gotadelvient", tr: ["KS"] },
  { n: 35, ja: "幕張",       en: "Makuhari",         code: "",    lat: 35.6614, lon: 140.0570, mel: null, tr: ["KS"] },
  { n: 36, ja: "新検見川",   en: "Shin-Kemigawa",    code: "",    lat: 35.6510, lon: 140.0710, mel: "gotadelvient", tr: [] },
  { n: 37, ja: "稲毛",       en: "Inage",            code: "",    lat: 35.6374, lon: 140.0925, mel: "gotadelvient", tr: ["JO"] },
  { n: 38, ja: "西千葉",     en: "Nishi-Chiba",      code: "",    lat: 35.6239, lon: 140.1035, mel: null, tr: [] },
  { n: 39, ja: "千葉",       en: "Chiba",            code: "CHB", lat: 35.6130, lon: 140.1130, mel: null, tr: ["JO", "UC", "KS", "CM"] }
];
