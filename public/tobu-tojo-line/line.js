// 東武東上線 TJ01 池袋 → TJ39 寄居 (下り order). Read by ../shared/app.js. Coordinates are approximate.
// Numbers follow Tobu's 2020 renumbering for みなみ寄居 (TJ35, so 男衾 TJ36 … 寄居 TJ39; rosen-zu.net, tetsudo-ch.com).
// The 越生線 (from 坂戸) is a separate line. Trains run through from 和光市 onto the 有楽町線 / 副都心線.
window.LINE = {
  code: "TJ", ja: "東武東上線", key: "tj", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 1, H: 1100, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 30 }
};

// Display names for the melody files in ../audio/melodies/ (none on the site yet, see below).
window.MELODIES = {
  tjikebukuro12: "ディヴェルティメント K.136 第1楽章 (モーツァルト)",
  tjikebukuro34: "アイネ・クライネ・ナハトムジーク 第3楽章 (モーツァルト)",
  tjikebukuro5: "交響曲第6番「田園」第1楽章 (ベートーヴェン)",
  tjkawagoe: "東上線 川越駅メロディ",
  tjstandard: "東上線 発車メロディ"
};

// What the platforms play (no audio on the site yet, so every `mel` is null and every `ann` is false):
// - 池袋: classical tunes since 2015-06-14 (1・2番線 Mozart K.136, 3・4番線 Eine kleine Nachtmusik, 5番線 TJライナー
//   Beethoven 「田園」; trafficnews 2015). A 立教 150th-anniversary set ran 2024-10-17 for one year (also at 志木).
// - 川越 has its own melody (on Tobu's 2022 CD 「東武東上線駅発車メロディー」); the other stations use the
//   standard 東上線 melody. Once William's files are in, set `mel` to the file name and drop `ann: false`.
// Announcements: "../audio/announcements/tobu-tojo-line/NN - <en>.mp3", NN = TJ number (01 池袋 … 39 寄居).
window.STATIONS = [
  { n: 1,    ann: false, ja: "池袋",     en: "Ikebukuro",          code: "IKB",  lat: 35.7302, lon: 139.7106, mel: null, tr: ["JY", "JA", "JS", "SI", "M", "Y", "F"] },
  { n: 2,    ann: false, side: "l", ja: "北池袋",    en: "Kita-ikebukuro",     code: "",     lat: 35.7414, lon: 139.7165, mel: null, tr: [] },
  { n: 3,    ann: false, ja: "下板橋",    en: "Shimo-itabashi",     code: "",     lat: 35.7457, lon: 139.7146, mel: null, tr: [] },
  { n: 4,    ann: false, ja: "大山",     en: "Oyama",              code: "",     lat: 35.7486, lon: 139.7027, mel: null, tr: [] },
  { n: 5,    ann: false, ja: "中板橋",    en: "Naka-itabashi",      code: "",     lat: 35.7563, lon: 139.6948, mel: null, tr: [] },
  { n: 6,    ann: false, ja: "ときわ台",   en: "Tokiwadai",          code: "",     lat: 35.7588, lon: 139.6889, mel: null, tr: [] },
  { n: 7,    ann: false, ja: "上板橋",    en: "Kami-itabashi",      code: "",     lat: 35.7637, lon: 139.6766, mel: null, tr: [] },
  { n: 8,    ann: false, ja: "東武練馬",   en: "Tobu-nerima",        code: "",     lat: 35.7688, lon: 139.6618, mel: null, tr: [] },
  { n: 9,    ann: false, ja: "下赤塚",    en: "Shimo-akatsuka",     code: "",     lat: 35.7707, lon: 139.6447, mel: null, tr: ["Y", "F"] },
  { n: 10,   ann: false, ja: "成増",     en: "Narimasu",           code: "",     lat: 35.7778, lon: 139.6312, mel: null, tr: ["Y", "F"] },
  { n: 11,   ann: false, ja: "和光市",    en: "Wakoshi",            code: "",     lat: 35.7884, lon: 139.6127, mel: null, tr: ["Y", "F"] },
  { n: 12,   ann: false, ja: "朝霞",     en: "Asaka",              code: "",     lat: 35.7975, lon: 139.5871, mel: null, tr: [] },
  { n: 13,   ann: false, ja: "朝霞台",    en: "Asakadai",           code: "",     lat: 35.8146, lon: 139.5873, mel: null, tr: ["JM"] },
  { n: 14,   ann: false, ja: "志木",     en: "Shiki",              code: "",     lat: 35.8366, lon: 139.5803, mel: null, tr: [] },
  { n: 15,   ann: false, ja: "柳瀬川",    en: "Yanasegawa",         code: "",     lat: 35.8457, lon: 139.5643, mel: null, tr: [] },
  { n: 16,   ann: false, ja: "みずほ台",   en: "Mizuhodai",          code: "",     lat: 35.8576, lon: 139.5520, mel: null, tr: [] },
  { n: 17,   ann: false, ja: "鶴瀬",     en: "Tsuruse",            code: "",     lat: 35.8676, lon: 139.5392, mel: null, tr: [] },
  { n: 18,   ann: false, ja: "ふじみ野",   en: "Fujimino",           code: "",     lat: 35.8793, lon: 139.5197, mel: null, tr: [] },
  { n: 19,   ann: false, ja: "上福岡",    en: "Kami-fukuoka",       code: "",     lat: 35.8797, lon: 139.5090, mel: null, tr: [] },
  { n: 20,   ann: false, ja: "新河岸",    en: "Shingashi",          code: "",     lat: 35.8935, lon: 139.4990, mel: null, tr: [] },
  { n: 21,   ann: false, ja: "川越",     en: "Kawagoe",            code: "",     lat: 35.9079, lon: 139.4826, mel: null, tr: ["KWG"] },
  { n: 22,   ann: false, ja: "川越市",    en: "Kawagoeshi",         code: "",     lat: 35.9149, lon: 139.4787, mel: null, tr: [] },
  { n: 23,   ann: false, ja: "霞ケ関",    en: "Kasumigaseki",       code: "",     lat: 35.9175, lon: 139.4428, mel: null, tr: [] },
  { n: 24,   ann: false, ja: "鶴ヶ島",    en: "Tsurugashima",       code: "",     lat: 35.9351, lon: 139.4122, mel: null, tr: [] },
  { n: 25,   ann: false, ja: "若葉",     en: "Wakaba",             code: "",     lat: 35.9460, lon: 139.4026, mel: null, tr: [] },
  { n: 26,   ann: false, ja: "坂戸",     en: "Sakado",             code: "",     lat: 35.9573, lon: 139.3893, mel: null, tr: ["TJO"] },
  { n: 27,   ann: false, side: "l", ja: "北坂戸",    en: "Kita-sakado",        code: "",     lat: 35.9741, lon: 139.3936, mel: null, tr: [] },
  { n: 28,   ann: false, ja: "高坂",     en: "Takasaka",           code: "",     lat: 36.0004, lon: 139.4002, mel: null, tr: [] },
  { n: 29,   ann: false, ja: "東松山",    en: "Higashi-matsuyama",  code: "",     lat: 36.0377, lon: 139.4004, mel: null, tr: [] },
  { n: 30,   ann: false, ja: "森林公園",   en: "Shinrin-koen",       code: "",     lat: 36.0528, lon: 139.3769, mel: null, tr: [] },
  { n: 31,   ann: false, ja: "つきのわ",   en: "Tsukinowa",          code: "",     lat: 36.0567, lon: 139.3586, mel: null, tr: [] },
  { n: 32,   ann: false, ja: "武蔵嵐山",   en: "Musashi-ranzan",     code: "",     lat: 36.0572, lon: 139.3227, mel: null, tr: [] },
  { n: 33,   ann: false, ja: "小川町",    en: "Ogawamachi",         code: "",     lat: 36.0571, lon: 139.2620, mel: null, tr: ["HC"] },
  { n: 34,   ann: false, ja: "東武竹沢",   en: "Tobu-takezawa",      code: "",     lat: 36.0782, lon: 139.2475, mel: null, tr: [] },
  { n: 35,   ann: false, ja: "みなみ寄居",  en: "Minami-yorii",       code: "",     lat: 36.0925, lon: 139.2370, mel: null, tr: [] },
  { n: 36,   ann: false, ja: "男衾",     en: "Obusuma",            code: "",     lat: 36.1033, lon: 139.2304, mel: null, tr: [] },
  { n: 37,   ann: false, ja: "鉢形",     en: "Hachigata",          code: "",     lat: 36.1080, lon: 139.2077, mel: null, tr: [] },
  { n: 38,   ann: false, ja: "玉淀",     en: "Tamayodo",           code: "",     lat: 36.1128, lon: 139.1925, mel: null, tr: [] },
  { n: 39,   ann: false, side: "l", ja: "寄居",     en: "Yorii",              code: "",     lat: 36.1178, lon: 139.1937, mel: null, tr: ["HC", "CHC"] }
];
