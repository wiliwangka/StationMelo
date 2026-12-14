// 小田急小田原線・江ノ島線: 小田原線 OH01 新宿 → OH47 小田原 (下り order), plus the 江ノ島線 (OE01 東林間 → OE16
// 片瀬江ノ島, `pre: "OE"`) as a branch from OH28 相模大野. Read by ../shared/app.js. Coordinates are approximate.
// The branch stations come last; `from: 27` joins 東林間 to 相模大野 (index 27), so the map draws a "Y" and ◀ / ▶ at
// 相模大野 open the branch picker. The 江ノ島線 had its own page (odakyu-enoshima-line, now redirected here).
// Transfers follow Odakyu's station list. The 多摩線 (OT, from 新百合ヶ丘) is a separate line and not on this page. Through trains continue from 小田原 onto the 箱根登山鉄道 (../hakone-tozan-line/).
window.LINE = {
  code: "OH", ja: "小田急小田原線・江ノ島線", key: "oh", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 1, rot: 30, H: 1500, padT: 40, padB: 60, padX: 150, side: "l", hW: 560, hPadX: 50, hLabel: 80, hAngle: 45, hGap: 30 }
};

// Display names for the melody files in ../audio/melodies/ (no recordings yet, see below).
window.MELODIES = {
  odakyuwataridori: "ワタリドリ ([Alexandros], 接近メロディ)"
};

// What the platforms play (announcements are in, from William's final audio folder (2026-12-12); `mel` stays null where no recording is in yet):
// - Odakyu stations mostly use a 発車ベル / chime rather than a melody (no per-station list found).
// - 相模大野: 列車接近メロディ 「ワタリドリ」 ([Alexandros]) on both platforms since 2024-09-02 (ORICON news 2024-04-10).
// Announcements: William's final audio folder (2026-12-12), one for every station.
// Announcements: "../audio/announcements/odakyu-odawara-line/NN - <en>.mp3", NN = position in riding order (01 新宿 … 47 小田原, then 48 東林間 … 63 片瀬江ノ島).
// Melodies (2026-12-13): William's departure-melody folder. `mel` is the tune heard riding ▶, `back` riding ◀ (where the two differ).
Object.assign(window.MELODIES, {
  "oh-9e48e8": "知床旅情 サビ (接近メロディ)",
  "oh-3e5dd9": "知床旅情 イントロ (接近メロディ)",
  "oh-0d6397": "ウルトラセブン (接近メロディ)",
  "oh-ee3fb5": "ウルトラマン (接近メロディ)",
  "oh-74c441": "水と緑のまち (接近メロディ)",
  "oh-149e51": "きてよパーマン (接近メロディ)",
  "oh-f61eec": "夢をかなえてドラえもん (接近メロディ)",
  "oh-e82ae4": "はじめてのチュウ (接近メロディ)",
  "oh-db11c4": "ドラえもんのうた (接近メロディ)",
  "oh-4b64c7": "ワタリドリ イントロ (接近メロディ)",
  "oh-cc05f1": "SAKURA サビ (接近メロディ)",
  "oh-266cba": "SAKURA Bメロ (接近メロディ)",
  "oh-4b4676": "YELL サビ (接近メロディ)",
  "oh-747a3f": "YELL イントロ (接近メロディ)",
  "oh-744d68": "I for You (接近メロディ)",
  "oh-499651": "ROSIER (接近メロディ)",
  "oh-dad8bf": "揺れる想い (接近メロディ)",
  "oh-ccd1be": "負けないで (接近メロディ)"
});
window.STATIONS = [
  { n: 1,    ja: "新宿",      en: "Shinjuku",            code: "SJK",  lat: 35.6906, lon: 139.6993, mel: null, tr: ["JY", "JC", "JB", "JA", "JS", "KO", "M", "S", "E"] },
  { n: 2,    ja: "南新宿",     en: "Minami-shinjuku",     code: "",     lat: 35.6834, lon: 139.6987, mel: null, tr: [] },
  { n: 3,    ja: "参宮橋",     en: "Sangubashi",          code: "",     lat: 35.6781, lon: 139.6936, mel: null, tr: [] },
  { n: 4,    ja: "代々木八幡",   en: "Yoyogi-hachiman",     code: "",     lat: 35.6697, lon: 139.6855, mel: null, tr: [] },
  { n: 5,    ja: "代々木上原",   en: "Yoyogi-uehara",       code: "",     lat: 35.6688, lon: 139.6795, mel: null, tr: ["C"] },
  { n: 6,    ja: "東北沢",     en: "Higashi-kitazawa",    code: "",     lat: 35.6655, lon: 139.6727, mel: null, tr: [] },
  { n: 7,    ja: "下北沢",     en: "Shimo-kitazawa",      code: "",     lat: 35.6613, lon: 139.6670, mel: null, tr: ["IN"] },
  { n: 8,    ja: "世田谷代田",   en: "Setagaya-daita",      code: "",     lat: 35.6583, lon: 139.6618, mel: null, tr: [] },
  { n: 9,    ja: "梅ヶ丘",     en: "Umegaoka",            code: "",     lat: 35.6556, lon: 139.6534, mel: null, tr: [] },
  { n: 10,   ja: "豪徳寺",     en: "Gotokuji",            code: "",     lat: 35.6534, lon: 139.6467, mel: null, tr: [] },
  { n: 11,   ja: "経堂",      en: "Kyodo",               code: "",     lat: 35.6513, lon: 139.6365, mel: null, tr: [] },
  { n: 12,   ja: "千歳船橋",    en: "Chitose-funabashi",   code: "",     lat: 35.6476, lon: 139.6247, mel: "oh-9e48e8", back: "oh-3e5dd9", tr: [] },
  { n: 13,   ja: "祖師ヶ谷大蔵",  en: "Soshigaya-okura",     code: "",     lat: 35.6435, lon: 139.6094, mel: "oh-0d6397", back: "oh-ee3fb5", tr: [] },
  { n: 14,   ja: "成城学園前",   en: "Seijogakuen-mae",     code: "",     lat: 35.6403, lon: 139.5995, mel: null, tr: [] },
  { n: 15,   ja: "喜多見",     en: "Kitami",              code: "",     lat: 35.6366, lon: 139.5873, mel: null, tr: [] },
  { n: 16,   ja: "狛江",      en: "Komae",               code: "",     lat: 35.6323, lon: 139.5774, mel: "oh-74c441", tr: [] },
  { n: 17,   ja: "和泉多摩川",   en: "Izumi-tamagawa",      code: "",     lat: 35.6268, lon: 139.5734, mel: null, tr: [] },
  { n: 18,   ja: "登戸",      en: "Noborito",            code: "",     lat: 35.6206, lon: 139.5700, mel: "oh-149e51", back: "oh-f61eec", tr: ["JN"] },
  { n: 19,   ja: "向ヶ丘遊園",   en: "Mukogaoka-yuen",      code: "",     lat: 35.6170, lon: 139.5644, mel: "oh-e82ae4", back: "oh-db11c4", tr: [] },
  { n: 20,   ja: "生田",      en: "Ikuta",               code: "",     lat: 35.6143, lon: 139.5421, mel: null, tr: [] },
  { n: 21,   ja: "読売ランド前",  en: "Yomiuri-land-mae",    code: "",     lat: 35.6126, lon: 139.5287, mel: null, tr: [] },
  { n: 22,   ja: "百合ヶ丘",    en: "Yurigaoka",           code: "",     lat: 35.6099, lon: 139.5175, mel: null, tr: [] },
  { n: 23,   ja: "新百合ヶ丘",   en: "Shin-yurigaoka",      code: "",     lat: 35.6038, lon: 139.5075, mel: null, tr: ["OT"] },
  { n: 24,   ja: "柿生",      en: "Kakio",               code: "",     lat: 35.5972, lon: 139.4993, mel: null, tr: [] },
  { n: 25,   ja: "鶴川",      en: "Tsurukawa",           code: "",     lat: 35.5832, lon: 139.4815, mel: null, tr: [] },
  { n: 26,   ja: "玉川学園前",   en: "Tamagawagakuen-mae",  code: "",     lat: 35.5636, lon: 139.4630, mel: null, tr: [] },
  { n: 27,   ja: "町田",      en: "Machida",             code: "",     lat: 35.5442, lon: 139.4456, mel: null, tr: ["JH"] },
  { n: 28,   ja: "相模大野",    en: "Sagami-ono",          code: "",     lat: 35.5323, lon: 139.4382, mel: "odakyuwataridori", back: "oh-4b64c7", tr: [] },
  { n: 29,   ja: "小田急相模原",  en: "Odakyu-sagamihara",   code: "",     lat: 35.5236, lon: 139.4238, mel: null, tr: [] },
  { n: 30,   ja: "相武台前",    en: "Sobudai-mae",         code: "",     lat: 35.5141, lon: 139.4091, mel: null, tr: [] },
  { n: 31,   ja: "座間",      en: "Zama",                code: "",     lat: 35.4979, lon: 139.4041, mel: null, tr: [] },
  { n: 32,   ja: "海老名",     en: "Ebina",               code: "",     lat: 35.4524, lon: 139.3912, mel: "oh-cc05f1", back: "oh-266cba", tr: ["SO", "SG"] },
  { n: 33,   ja: "厚木",      en: "Atsugi",              code: "",     lat: 35.4462, lon: 139.3821, mel: null, tr: ["SG"] },
  { n: 34,   ja: "本厚木",     en: "Hon-atsugi",          code: "",     lat: 35.4393, lon: 139.3643, mel: "oh-4b4676", back: "oh-747a3f", tr: [] },
  { n: 35,   ja: "愛甲石田",    en: "Aiko-ishida",         code: "",     lat: 35.4155, lon: 139.3245, mel: null, tr: [] },
  { n: 36,   ja: "伊勢原",     en: "Isehara",             code: "",     lat: 35.3964, lon: 139.3141, mel: null, tr: [] },
  { n: 37,   ja: "鶴巻温泉",    en: "Tsurumaki-onsen",     code: "",     lat: 35.3700, lon: 139.2717, mel: null, tr: [] },
  { n: 38,   ja: "東海大学前",   en: "Tokaidaigaku-mae",    code: "",     lat: 35.3653, lon: 139.2539, mel: null, tr: [] },
  { n: 39,   side: "l", ja: "秦野",      en: "Hadano",              code: "",     lat: 35.3735, lon: 139.2224, mel: "oh-744d68", back: "oh-499651", tr: [] },
  { n: 40,   ja: "渋沢",      en: "Shibusawa",           code: "",     lat: 35.3803, lon: 139.1906, mel: "oh-dad8bf", back: "oh-ccd1be", tr: [] },
  { n: 41,   ja: "新松田",     en: "Shin-matsuda",        code: "",     lat: 35.3437, lon: 139.1395, mel: null, tr: ["CB"] },
  { n: 42,   ja: "開成",      en: "Kaisei",              code: "",     lat: 35.3299, lon: 139.1335, mel: null, tr: [] },
  { n: 43,   ja: "栢山",      en: "Kayama",              code: "",     lat: 35.3105, lon: 139.1326, mel: null, tr: [] },
  { n: 44,   side: "l", ja: "富水",      en: "Tomizu",              code: "",     lat: 35.2967, lon: 139.1342, mel: null, tr: [] },
  { n: 45,   ja: "螢田",      en: "Hotaruda",            code: "",     lat: 35.2860, lon: 139.1401, mel: null, tr: [] },
  { n: 46,   side: "l", ja: "足柄",      en: "Ashigara",            code: "",     lat: 35.2681, lon: 139.1450, mel: null, tr: [] },
  { n: 47,   ja: "小田原",     en: "Odawara",             code: "ODW",  lat: 35.2564, lon: 139.1554, mel: null, tr: ["SKT", "JT", "HT", "ID"], thru: ["HT"] },
  // 江ノ島線, riding out from 相模大野
  { n: 1,    from: 27, leg: "江ノ島線", pre: "OE", side: "r", ja: "東林間", en: "Higashi-Rinkan", code: "", lat: 35.5205, lon: 139.4389, mel: null, tr: [] },
  { n: 2,    pre: "OE", side: "r", ja: "中央林間", en: "Chuo-rinkan", code: "", lat: 35.5081, lon: 139.4441, mel: null, tr: ["DT"] },
  { n: 3,    pre: "OE", side: "r", ja: "南林間", en: "Minami-Rinkan", code: "", lat: 35.4956, lon: 139.4479, mel: null, tr: [] },
  { n: 4,    pre: "OE", side: "r", ja: "鶴間", en: "Tsuruma", code: "", lat: 35.4906, lon: 139.4506, mel: null, tr: [] },
  { n: 5,    pre: "OE", side: "r", ja: "大和", en: "Yamato", code: "", lat: 35.4697, lon: 139.4616, mel: null, tr: ["SO"] },
  { n: 6,    pre: "OE", side: "r", ja: "桜ヶ丘", en: "Sakuragaoka", code: "", lat: 35.4505, lon: 139.4657, mel: null, tr: [] },
  { n: 7,    pre: "OE", side: "r", ja: "高座渋谷", en: "Koza-Shibuya", code: "", lat: 35.4325, lon: 139.4649, mel: null, tr: [] },
  { n: 8,    pre: "OE", side: "r", ja: "長後", en: "Chogo", code: "", lat: 35.4126, lon: 139.4653, mel: null, tr: [] },
  { n: 9,    pre: "OE", side: "r", ja: "湘南台", en: "Shonandai", code: "", lat: 35.3965, lon: 139.4665, mel: null, tr: ["SOI", "YB"] },
  { n: 10,   pre: "OE", side: "r", ja: "六会日大前", en: "Mutsuai-Nichidai-Mae", code: "", lat: 35.3838, lon: 139.4707, mel: null, tr: [] },
  { n: 11,   pre: "OE", side: "r", ja: "善行", en: "Zengyo", code: "", lat: 35.3629, lon: 139.4732, mel: null, tr: [] },
  { n: 12,   pre: "OE", side: "r", ja: "藤沢本町", en: "Fujisawa-Hommachi", code: "", lat: 35.3482, lon: 139.4760, mel: null, tr: [] },
  { n: 13,   pre: "OE", side: "r", ja: "藤沢", en: "Fujisawa", code: "FJS", lat: 35.3389, lon: 139.4873, mel: null, tr: ["JT", "EN"] },
  { n: 14,   pre: "OE", side: "r", ja: "本鵠沼", en: "Hon-Kugenuma", code: "", lat: 35.3311, lon: 139.4754, mel: null, tr: [] },
  { n: 15,   pre: "OE", side: "r", ja: "鵠沼海岸", en: "Kugenuma-Kaigan", code: "", lat: 35.3207, lon: 139.4712, mel: null, tr: [] },
  { n: 16,   pre: "OE", side: "r", ja: "片瀬江ノ島", en: "Katase-Enoshima", code: "", lat: 35.3093, lon: 139.4829, mel: null, tr: ["EN", "SMR"] }
];
