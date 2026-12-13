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

// Display names for the melody files in ../audio/melodies/ (none on the site yet, see below).
window.MELODIES = {
  odakyuwataridori: "ワタリドリ ([Alexandros], 接近メロディ)"
};

// What the platforms play (no audio on the site yet, so every `mel` is null and every `ann` is false):
// - Odakyu stations mostly use a 発車ベル / chime rather than a melody (no per-station list found).
// - 相模大野: 列車接近メロディ 「ワタリドリ」 ([Alexandros]) on both platforms since 2024-09-02 (ORICON news 2024-04-10).
// Once William's files are in, set `mel` to the file name and drop `ann: false`.
// Announcements: "../audio/announcements/odakyu-odawara-line/NN - <en>.mp3", NN = position in riding order (01 新宿 … 47 小田原, then 48 東林間 … 63 片瀬江ノ島).
window.STATIONS = [
  { n: 1,    ann: false, ja: "新宿",      en: "Shinjuku",            code: "SJK",  lat: 35.6906, lon: 139.6993, mel: null, tr: ["JY", "JC", "JB", "JA", "JS", "KO", "M", "S", "E"] },
  { n: 2,    ann: false, ja: "南新宿",     en: "Minami-shinjuku",     code: "",     lat: 35.6834, lon: 139.6987, mel: null, tr: [] },
  { n: 3,    ann: false, ja: "参宮橋",     en: "Sangubashi",          code: "",     lat: 35.6781, lon: 139.6936, mel: null, tr: [] },
  { n: 4,    ann: false, ja: "代々木八幡",   en: "Yoyogi-hachiman",     code: "",     lat: 35.6697, lon: 139.6855, mel: null, tr: [] },
  { n: 5,    ann: false, ja: "代々木上原",   en: "Yoyogi-uehara",       code: "",     lat: 35.6688, lon: 139.6795, mel: null, tr: ["C"] },
  { n: 6,    ann: false, ja: "東北沢",     en: "Higashi-kitazawa",    code: "",     lat: 35.6655, lon: 139.6727, mel: null, tr: [] },
  { n: 7,    ann: false, ja: "下北沢",     en: "Shimo-kitazawa",      code: "",     lat: 35.6613, lon: 139.6670, mel: null, tr: ["IN"] },
  { n: 8,    ann: false, ja: "世田谷代田",   en: "Setagaya-daita",      code: "",     lat: 35.6583, lon: 139.6618, mel: null, tr: [] },
  { n: 9,    ann: false, ja: "梅ヶ丘",     en: "Umegaoka",            code: "",     lat: 35.6556, lon: 139.6534, mel: null, tr: [] },
  { n: 10,   ann: false, ja: "豪徳寺",     en: "Gotokuji",            code: "",     lat: 35.6534, lon: 139.6467, mel: null, tr: [] },
  { n: 11,   ann: false, ja: "経堂",      en: "Kyodo",               code: "",     lat: 35.6513, lon: 139.6365, mel: null, tr: [] },
  { n: 12,   ann: false, ja: "千歳船橋",    en: "Chitose-funabashi",   code: "",     lat: 35.6476, lon: 139.6247, mel: null, tr: [] },
  { n: 13,   ann: false, ja: "祖師ヶ谷大蔵",  en: "Soshigaya-okura",     code: "",     lat: 35.6435, lon: 139.6094, mel: null, tr: [] },
  { n: 14,   ann: false, ja: "成城学園前",   en: "Seijogakuen-mae",     code: "",     lat: 35.6403, lon: 139.5995, mel: null, tr: [] },
  { n: 15,   ann: false, ja: "喜多見",     en: "Kitami",              code: "",     lat: 35.6366, lon: 139.5873, mel: null, tr: [] },
  { n: 16,   ann: false, ja: "狛江",      en: "Komae",               code: "",     lat: 35.6323, lon: 139.5774, mel: null, tr: [] },
  { n: 17,   ann: false, ja: "和泉多摩川",   en: "Izumi-tamagawa",      code: "",     lat: 35.6268, lon: 139.5734, mel: null, tr: [] },
  { n: 18,   ann: false, ja: "登戸",      en: "Noborito",            code: "",     lat: 35.6206, lon: 139.5700, mel: null, tr: ["JN"] },
  { n: 19,   ann: false, ja: "向ヶ丘遊園",   en: "Mukogaoka-yuen",      code: "",     lat: 35.6170, lon: 139.5644, mel: null, tr: [] },
  { n: 20,   ann: false, ja: "生田",      en: "Ikuta",               code: "",     lat: 35.6143, lon: 139.5421, mel: null, tr: [] },
  { n: 21,   ann: false, ja: "読売ランド前",  en: "Yomiuri-land-mae",    code: "",     lat: 35.6126, lon: 139.5287, mel: null, tr: [] },
  { n: 22,   ann: false, ja: "百合ヶ丘",    en: "Yurigaoka",           code: "",     lat: 35.6099, lon: 139.5175, mel: null, tr: [] },
  { n: 23,   ann: false, ja: "新百合ヶ丘",   en: "Shin-yurigaoka",      code: "",     lat: 35.6038, lon: 139.5075, mel: null, tr: ["OT"] },
  { n: 24,   ann: false, ja: "柿生",      en: "Kakio",               code: "",     lat: 35.5972, lon: 139.4993, mel: null, tr: [] },
  { n: 25,   ann: false, ja: "鶴川",      en: "Tsurukawa",           code: "",     lat: 35.5832, lon: 139.4815, mel: null, tr: [] },
  { n: 26,   ann: false, ja: "玉川学園前",   en: "Tamagawagakuen-mae",  code: "",     lat: 35.5636, lon: 139.4630, mel: null, tr: [] },
  { n: 27,   ann: false, ja: "町田",      en: "Machida",             code: "",     lat: 35.5442, lon: 139.4456, mel: null, tr: ["JH"] },
  { n: 28,   ann: false, ja: "相模大野",    en: "Sagami-ono",          code: "",     lat: 35.5323, lon: 139.4382, mel: null, tr: [] },
  { n: 29,   ann: false, ja: "小田急相模原",  en: "Odakyu-sagamihara",   code: "",     lat: 35.5236, lon: 139.4238, mel: null, tr: [] },
  { n: 30,   ann: false, ja: "相武台前",    en: "Sobudai-mae",         code: "",     lat: 35.5141, lon: 139.4091, mel: null, tr: [] },
  { n: 31,   ann: false, ja: "座間",      en: "Zama",                code: "",     lat: 35.4979, lon: 139.4041, mel: null, tr: [] },
  { n: 32,   ann: false, ja: "海老名",     en: "Ebina",               code: "",     lat: 35.4524, lon: 139.3912, mel: null, tr: ["SO", "SG"] },
  { n: 33,   ann: false, ja: "厚木",      en: "Atsugi",              code: "",     lat: 35.4462, lon: 139.3821, mel: null, tr: ["SG"] },
  { n: 34,   ann: false, ja: "本厚木",     en: "Hon-atsugi",          code: "",     lat: 35.4393, lon: 139.3643, mel: null, tr: [] },
  { n: 35,   ann: false, ja: "愛甲石田",    en: "Aiko-ishida",         code: "",     lat: 35.4155, lon: 139.3245, mel: null, tr: [] },
  { n: 36,   ann: false, ja: "伊勢原",     en: "Isehara",             code: "",     lat: 35.3964, lon: 139.3141, mel: null, tr: [] },
  { n: 37,   ann: false, ja: "鶴巻温泉",    en: "Tsurumaki-onsen",     code: "",     lat: 35.3700, lon: 139.2717, mel: null, tr: [] },
  { n: 38,   ann: false, ja: "東海大学前",   en: "Tokaidaigaku-mae",    code: "",     lat: 35.3653, lon: 139.2539, mel: null, tr: [] },
  { n: 39,   ann: false, side: "l", ja: "秦野",      en: "Hadano",              code: "",     lat: 35.3735, lon: 139.2224, mel: null, tr: [] },
  { n: 40,   ann: false, ja: "渋沢",      en: "Shibusawa",           code: "",     lat: 35.3803, lon: 139.1906, mel: null, tr: [] },
  { n: 41,   ann: false, ja: "新松田",     en: "Shin-matsuda",        code: "",     lat: 35.3437, lon: 139.1395, mel: null, tr: ["CB"] },
  { n: 42,   ann: false, ja: "開成",      en: "Kaisei",              code: "",     lat: 35.3299, lon: 139.1335, mel: null, tr: [] },
  { n: 43,   ann: false, ja: "栢山",      en: "Kayama",              code: "",     lat: 35.3105, lon: 139.1326, mel: null, tr: [] },
  { n: 44,   ann: false, side: "l", ja: "富水",      en: "Tomizu",              code: "",     lat: 35.2967, lon: 139.1342, mel: null, tr: [] },
  { n: 45,   ann: false, ja: "螢田",      en: "Hotaruda",            code: "",     lat: 35.2860, lon: 139.1401, mel: null, tr: [] },
  { n: 46,   ann: false, side: "l", ja: "足柄",      en: "Ashigara",            code: "",     lat: 35.2681, lon: 139.1450, mel: null, tr: [] },
  { n: 47,   ann: false, ja: "小田原",     en: "Odawara",             code: "ODW",  lat: 35.2564, lon: 139.1554, mel: null, tr: ["SKT", "JT", "HT", "ID"], thru: ["HT"] },
  // 江ノ島線, riding out from 相模大野
  { n: 1,    from: 27, pre: "OE", side: "r", ann: false, ja: "東林間", en: "Higashi-Rinkan", code: "", lat: 35.5205, lon: 139.4389, mel: null, tr: [] },
  { n: 2,    pre: "OE", side: "r", ann: false, ja: "中央林間", en: "Chuo-rinkan", code: "", lat: 35.5081, lon: 139.4441, mel: null, tr: ["DT"] },
  { n: 3,    pre: "OE", side: "r", ann: false, ja: "南林間", en: "Minami-Rinkan", code: "", lat: 35.4956, lon: 139.4479, mel: null, tr: [] },
  { n: 4,    pre: "OE", side: "r", ann: false, ja: "鶴間", en: "Tsuruma", code: "", lat: 35.4906, lon: 139.4506, mel: null, tr: [] },
  { n: 5,    pre: "OE", side: "r", ann: false, ja: "大和", en: "Yamato", code: "", lat: 35.4697, lon: 139.4616, mel: null, tr: ["SO"] },
  { n: 6,    pre: "OE", side: "r", ann: false, ja: "桜ヶ丘", en: "Sakuragaoka", code: "", lat: 35.4505, lon: 139.4657, mel: null, tr: [] },
  { n: 7,    pre: "OE", side: "r", ann: false, ja: "高座渋谷", en: "Koza-Shibuya", code: "", lat: 35.4325, lon: 139.4649, mel: null, tr: [] },
  { n: 8,    pre: "OE", side: "r", ann: false, ja: "長後", en: "Chogo", code: "", lat: 35.4126, lon: 139.4653, mel: null, tr: [] },
  { n: 9,    pre: "OE", side: "r", ann: false, ja: "湘南台", en: "Shonandai", code: "", lat: 35.3965, lon: 139.4665, mel: null, tr: ["SOI", "YB"] },
  { n: 10,   pre: "OE", side: "r", ann: false, ja: "六会日大前", en: "Mutsuai-Nichidai-Mae", code: "", lat: 35.3838, lon: 139.4707, mel: null, tr: [] },
  { n: 11,   pre: "OE", side: "r", ann: false, ja: "善行", en: "Zengyo", code: "", lat: 35.3629, lon: 139.4732, mel: null, tr: [] },
  { n: 12,   pre: "OE", side: "r", ann: false, ja: "藤沢本町", en: "Fujisawa-Hommachi", code: "", lat: 35.3482, lon: 139.4760, mel: null, tr: [] },
  { n: 13,   pre: "OE", side: "r", ann: false, ja: "藤沢", en: "Fujisawa", code: "FJS", lat: 35.3389, lon: 139.4873, mel: null, tr: ["JT", "EN"] },
  { n: 14,   pre: "OE", side: "r", ann: false, ja: "本鵠沼", en: "Hon-Kugenuma", code: "", lat: 35.3311, lon: 139.4754, mel: null, tr: [] },
  { n: 15,   pre: "OE", side: "r", ann: false, ja: "鵠沼海岸", en: "Kugenuma-Kaigan", code: "", lat: 35.3207, lon: 139.4712, mel: null, tr: [] },
  { n: 16,   pre: "OE", side: "r", ann: false, ja: "片瀬江ノ島", en: "Katase-Enoshima", code: "", lat: 35.3093, lon: 139.4829, mel: null, tr: ["EN", "SMR"] }
];
