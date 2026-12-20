// 東武東上線 TJ01 池袋 → TJ39 寄居 (下り order). Read by ../shared/app.js. Coordinates are approximate.
// Numbers follow Tobu's 2020 renumbering for みなみ寄居 (TJ35, so 男衾 TJ36 … 寄居 TJ39; rosen-zu.net, tetsudo-ch.com).
// The 越生線 (from 坂戸) is a separate line. Trains run through from 和光市 onto the 有楽町線 / 副都心線.
window.LINE = {
  code: "TJ", ja: "東武東上線", key: "tj", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 1, H: 1100, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 30 }
};

// Display names for the melody files in ../audio/melodies/ (no recordings yet, see below).
window.MELODIES = {
  "tj-38f94e": "ディヴェルティメント K.136 第1楽章",
  tjikebukuro12: "ディヴェルティメント K.136 第1楽章 (モーツァルト)",
  tjikebukuro34: "アイネ・クライネ・ナハトムジーク 第3楽章 (モーツァルト)",
  tjikebukuro5: "交響曲第6番「田園」第1楽章 (ベートーヴェン)",
  tjkawagoe: "東上線 川越駅メロディ",
  tjstandard: "東上線 発車メロディ"
};

// What the platforms play (announcements are in, from William's final audio folder (2026-12-12); `mel` stays null where no recording is in yet):
// - 池袋: classical tunes since 2015-06-14 (1・2番線 Mozart K.136, 3・4番線 Eine kleine Nachtmusik, 5番線 TJライナー
//   Beethoven 「田園」; trafficnews 2015). A 立教 150th-anniversary set ran 2024-10-17 for one year (also at 志木).
// - 川越 has its own melody (on Tobu's 2022 CD 「東武東上線駅発車メロディー」); the other stations use the
//   standard 東上線 melody. No melody recordings yet, so every `mel` is null. Announcements: William's final audio folder (2026-12-12), one for every station.
// Announcements: "../audio/announcements/tobu-tojo-line/NN - <en>.mp3", NN = TJ number (01 池袋 … 39 寄居).
// Melodies (2026-12-13): William's departure-melody folder. `mel` is the tune heard riding ▶, `back` riding ◀ (where the two differ).
Object.assign(window.MELODIES, {
  "tj-2dd8a0": "TOAオリジナルチャイム5",
  "tj-7cd508": "TOAオリジナルチャイム1",
  "tj-edf4da": "TOAオリジナルチャイム8",
  "tj-075ee1": "TOAオリジナルチャイム7",
  "tj-e66aa9": "旅の楽しみ・期待感 (regular)",
  "tj-b57327": "人のやさしさ・小江戸感 (regular)",
  "tj-e2d5ff": "ふるさとへの思い（おかえり） A",
  "tj-74944a": "出掛ける人を応援 A"
});
window.STATIONS = [
  { n: 1,    ja: "池袋",     en: "Ikebukuro",          code: "IKB",  lat: 35.7302, lon: 139.7106, mel: "tj-38f94e", tr: ["JY", "JA", "JS", "SI", "M", "Y", "F"] },
  { n: 2,    side: "l", ja: "北池袋",    en: "Kita-ikebukuro",     code: "",     lat: 35.7414, lon: 139.7165, mel: "tj-2dd8a0", back: "tj-7cd508", tr: [] },
  { n: 3,    ja: "下板橋",    en: "Shimo-itabashi",     code: "",     lat: 35.7457, lon: 139.7146, mel: "tj-2dd8a0", back: "tj-7cd508", tr: [] },
  { n: 4,    ja: "大山",     en: "Oyama",              code: "",     lat: 35.7486, lon: 139.7027, mel: "tj-7cd508", tr: [] },
  { n: 5,    ja: "中板橋",    en: "Naka-itabashi",      code: "",     lat: 35.7563, lon: 139.6948, mel: "tj-edf4da", back: "tj-7cd508", tr: [] },
  { n: 6,    ja: "ときわ台",   en: "Tokiwadai",          code: "",     lat: 35.7588, lon: 139.6889, mel: "tj-2dd8a0", back: "tj-7cd508", tr: [] },
  { n: 7,    ja: "上板橋",    en: "Kami-itabashi",      code: "",     lat: 35.7637, lon: 139.6766, mel: "tj-edf4da", back: "tj-075ee1", tr: [] },
  { n: 8,    ja: "東武練馬",   en: "Tobu-nerima",        code: "",     lat: 35.7688, lon: 139.6618, mel: "tj-2dd8a0", back: "tj-7cd508", tr: [] },
  { n: 9,    ja: "下赤塚",    en: "Shimo-akatsuka",     code: "",     lat: 35.7707, lon: 139.6447, mel: "tj-2dd8a0", back: "tj-7cd508", tr: ["Y", "F"] },
  { n: 10,   ja: "成増",     en: "Narimasu",           code: "",     lat: 35.7778, lon: 139.6312, mel: "tj-edf4da", back: "tj-075ee1", tr: ["Y", "F"] },
  { n: 11,   ja: "和光市",    en: "Wakoshi",            code: "",     lat: 35.7884, lon: 139.6127, mel: "tj-2dd8a0", back: "tj-075ee1", tr: ["Y", "F"] },
  { n: 12,   ja: "朝霞",     en: "Asaka",              code: "",     lat: 35.7975, lon: 139.5871, mel: "tj-2dd8a0", back: "tj-075ee1", tr: [] },
  { n: 13,   ja: "朝霞台",    en: "Asakadai",           code: "",     lat: 35.8146, lon: 139.5873, mel: "tj-2dd8a0", back: "tj-075ee1", tr: ["JM"] },
  { n: 14,   ja: "志木",     en: "Shiki",              code: "",     lat: 35.8366, lon: 139.5803, mel: "tj-2dd8a0", back: "tj-075ee1", tr: [] },
  { n: 15,   ja: "柳瀬川",    en: "Yanasegawa",         code: "",     lat: 35.8457, lon: 139.5643, mel: "tj-2dd8a0", back: "tj-7cd508", tr: [] },
  { n: 16,   ja: "みずほ台",   en: "Mizuhodai",          code: "",     lat: 35.8576, lon: 139.5520, mel: "tj-2dd8a0", back: "tj-7cd508", tr: [] },
  { n: 17,   ja: "鶴瀬",     en: "Tsuruse",            code: "",     lat: 35.8676, lon: 139.5392, mel: "tj-2dd8a0", back: "tj-7cd508", tr: [] },
  { n: 18,   ja: "ふじみ野",   en: "Fujimino",           code: "",     lat: 35.8793, lon: 139.5197, mel: "tj-edf4da", back: "tj-7cd508", tr: [] },
  { n: 19,   ja: "上福岡",    en: "Kami-fukuoka",       code: "",     lat: 35.8797, lon: 139.5090, mel: "tj-2dd8a0", back: "tj-7cd508", tr: [] },
  { n: 20,   ja: "新河岸",    en: "Shingashi",          code: "",     lat: 35.8935, lon: 139.4990, mel: "tj-2dd8a0", back: "tj-7cd508", tr: [] },
  { n: 21,   ja: "川越",     en: "Kawagoe",            code: "",     lat: 35.9079, lon: 139.4826, mel: "tj-e66aa9", back: "tj-b57327", tr: ["KWG"] },
  { n: 22,   ja: "川越市",    en: "Kawagoeshi",         code: "",     lat: 35.9149, lon: 139.4787, mel: "tj-e2d5ff", back: "tj-74944a", tr: [] },
  { n: 23,   ja: "霞ケ関",    en: "Kasumigaseki",       code: "",     lat: 35.9175, lon: 139.4428, mel: null, tr: [] },
  { n: 24,   ja: "鶴ヶ島",    en: "Tsurugashima",       code: "",     lat: 35.9351, lon: 139.4122, mel: null, tr: [] },
  { n: 25,   ja: "若葉",     en: "Wakaba",             code: "",     lat: 35.9460, lon: 139.4026, mel: null, tr: [] },
  { n: 26,   ja: "坂戸",     en: "Sakado",             code: "",     lat: 35.9573, lon: 139.3893, mel: null, tr: ["TJO"] },
  { n: 27,   side: "l", ja: "北坂戸",    en: "Kita-sakado",        code: "",     lat: 35.9741, lon: 139.3936, mel: null, tr: [] },
  { n: 28,   ja: "高坂",     en: "Takasaka",           code: "",     lat: 36.0004, lon: 139.4002, mel: null, tr: [] },
  { n: 29,   ja: "東松山",    en: "Higashi-matsuyama",  code: "",     lat: 36.0377, lon: 139.4004, mel: null, tr: [] },
  { n: 30,   ja: "森林公園",   en: "Shinrin-koen",       code: "",     lat: 36.0528, lon: 139.3769, mel: "tj-edf4da", back: "tj-075ee1", tr: [] },
  { n: 31,   ja: "つきのわ",   en: "Tsukinowa",          code: "",     lat: 36.0567, lon: 139.3586, mel: "tj-2dd8a0", back: "tj-7cd508", tr: [] },
  { n: 32,   ja: "武蔵嵐山",   en: "Musashi-ranzan",     code: "",     lat: 36.0572, lon: 139.3227, mel: "tj-2dd8a0", back: "tj-7cd508", tr: [] },
  { n: 33,   ja: "小川町",    en: "Ogawamachi",         code: "",     lat: 36.0571, lon: 139.2620, mel: "tj-7cd508", tr: ["HC"] },
  { n: 34,   ja: "東武竹沢",   en: "Tobu-takezawa",      code: "",     lat: 36.0782, lon: 139.2475, mel: null, tr: [] },
  { n: 35,   ja: "みなみ寄居",  en: "Minami-yorii",       code: "",     lat: 36.0925, lon: 139.2370, mel: null, tr: [] },
  { n: 36,   ja: "男衾",     en: "Obusuma",            code: "",     lat: 36.1033, lon: 139.2304, mel: null, tr: [] },
  { n: 37,   ja: "鉢形",     en: "Hachigata",          code: "",     lat: 36.1080, lon: 139.2077, mel: null, tr: [] },
  { n: 38,   ja: "玉淀",     en: "Tamayodo",           code: "",     lat: 36.1128, lon: 139.1925, mel: null, tr: [] },
  { n: 39,   side: "l", ja: "寄居",     en: "Yorii",              code: "",     lat: 36.1178, lon: 139.1937, mel: null, tr: ["HC", "CHC"] }
];
