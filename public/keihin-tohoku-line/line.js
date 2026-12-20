// 京浜東北線・根岸線 (JK47 大宮 → JK01 大船), 南行 / southbound order. Read by ../shared/app.js.
// `n` is the real JK station number, so the list counts down from 47 to 01.
// Coordinates are approximate.
window.LINE = {
  code: "JK", ja: "京浜東北線", key: "jk", loop: false, done: "全駅！",
  annNo: (s) => 48 - s.n, // announcements are numbered in ride order: 01 = Omiya … 47 = Ofuna
  map: { type: "fit", even: 0.8, H: 1050, padT: 40, padB: 60, padX: 150, hW: 560, hPadX: 40, hLabel: 80, hGap: 34 }
};

// Display names for the departure-melody files in ../audio/melodies/.
window.MELODIES = {
  sh1: "JR-SH1-1", sh51: "JR-SH5-1", sh41: "JR-SH4-1", sf3: "教会の見える駅 (SF-3)", harutrem: "春 トレモロVer",
  mellowtime: "Mellow Time", beyondtheline: "線路の彼方", bellb: "ベル", springbox: "スプリングボックス",
  flowershop: "フラワーショップ", railroadsongb: "鉄道唱歌 (旧)", watercrown: "Water Crown",
  kibounomachi: "希望のまち09", keeponrising: "KEEP ON RISING", jupiterb: "ジュピター B", vivaldiharujk: "四季「春」第一楽章",
  kamata: "蒲田行進曲", senrohatsuzuku: "線路は続くよどこまでも", atsukihoshi: "熱き星たちよ"
};

// `mel` = file in ../audio/melodies/ (without .mp3), or null while we don't have the recording yet.
// One melody per station for now, from ekimero.com (京浜東北・根岸線) checked against takumick.com/keihintohoku-melody.
// Where a station had an older, more distinctive tune we use that one (品川: 鉄道唱歌, replaced 2018-06).
// Each station has a different tune per direction; see keihin-tohoku-line-audio-checklist.csv for both.
window.STATIONS = [
  { n: 47, ja: "大宮",             en: "Omiya",              code: "OMY", lat: 35.9063, lon: 139.6237, mel: "kibounomachi",            tr: ["SKH", "SKJ", "SKR", "SKY", "SKA", "JU", "JTK", "JA", "JS", "TD", "NS"] },
  { n: 46, ja: "さいたま新都心",   en: "Saitama-Shintoshin", code: "",    lat: 35.8936, lon: 139.6330, mel: "kibounomachi",            tr: ["JU", "JTK"] },
  { n: 45, ja: "与野",             en: "Yono",               code: "",    lat: 35.8848, lon: 139.6389, mel: "kibounomachi",            tr: [] },
  { n: 44, ja: "北浦和",           en: "Kita-Urawa",         code: "",    lat: 35.8720, lon: 139.6455, mel: "kibounomachi",            tr: [] },
  { n: 43, ja: "浦和",             en: "Urawa",              code: "URW", lat: 35.8585, lon: 139.6572, mel: "keeponrising",            tr: ["JU", "JTK", "JS"], back: "kibounomachi" },
  { n: 42, ja: "南浦和",           en: "Minami-Urawa",       code: "",    lat: 35.8474, lon: 139.6690, mel: "mellowtime",    tr: ["JM"] },
  { n: 41, ja: "蕨",               en: "Warabi",             code: "",    lat: 35.8278, lon: 139.6902, mel: "jupiterb",            tr: [] },
  { n: 40, ja: "西川口",           en: "Nishi-Kawaguchi",    code: "",    lat: 35.8153, lon: 139.7040, mel: "mellowtime",    tr: [] },
  { n: 39, ja: "川口",             en: "Kawaguchi",          code: "",    lat: 35.8018, lon: 139.7172, mel: "jupiterb",            tr: [] },
  { n: 38, ja: "赤羽",             en: "Akabane",            code: "ABN", lat: 35.7780, lon: 139.7209, mel: "mellowtime",    tr: ["JA", "JU", "JTK", "JS"], back: "harutrem" },
  { n: 37, ja: "東十条",           en: "Higashi-Jujo",       code: "", side: "l",    lat: 35.7637, lon: 139.7271, mel: "mellowtime",    tr: [] },
  { n: 36, ja: "王子",             en: "Oji",                code: "",    lat: 35.7528, lon: 139.7381, mel: "mellowtime",    tr: ["N", "SA"] },
  { n: 35, ja: "上中里",           en: "Kami-Nakazato",      code: "", side: "l",    lat: 35.7469, lon: 139.7458, mel: "mellowtime",    tr: [] },
  { n: 34, ja: "田端",             en: "Tabata",             code: "",    lat: 35.7381, lon: 139.7608, mel: "sf3",           tr: ["JY"] },
  { n: 33, ja: "西日暮里",         en: "Nishi-Nippori",      code: "", side: "l",    lat: 35.7320, lon: 139.7668, mel: "sf3",           tr: ["JY", "C", "NT"] },
  { n: 32, ja: "日暮里",           en: "Nippori",            code: "NPR", lat: 35.7281, lon: 139.7707, mel: "sf3",           tr: ["JY", "JJ", "KS", "NT"] },
  { n: 31, ja: "鶯谷",             en: "Uguisudani",         code: "", side: "l",    lat: 35.7215, lon: 139.7780, mel: "sf3",           tr: ["JY"] },
  { n: 30, ja: "上野",             en: "Ueno",               code: "UEN", lat: 35.7138, lon: 139.7773, mel: "bellb",         tr: ["SKH", "SKJ", "SKR", "SKY", "SKA", "JY", "JU", "JTK", "JJ", "G", "H", "KS"] },
  { n: 29, ja: "御徒町",           en: "Okachimachi",        code: "",    lat: 35.7075, lon: 139.7748, mel: "sf3",           tr: ["JY", "G", "H", "E"] },
  { n: 28, ja: "秋葉原",           en: "Akihabara",          code: "AKB", lat: 35.6984, lon: 139.7731, mel: "beyondtheline", tr: ["JY", "JB", "H", "S", "TX"] },
  { n: 27, ja: "神田",             en: "Kanda",              code: "KND", lat: 35.6918, lon: 139.7709, mel: "sf3",           tr: ["JY", "JC", "G"] },
  { n: 26, ja: "東京",             en: "Tokyo",              code: "TYO", lat: 35.6812, lon: 139.7671, mel: "sh51",           tr: ["SKT", "SKH", "SKJ", "SKR", "SKY", "SKA", "JY", "JC", "JT", "JO", "JE", "M", "JU", "JTK"] },
  { n: 25, ja: "有楽町",           en: "Yurakucho",          code: "",    lat: 35.6751, lon: 139.7630, mel: "sh51",           tr: ["JY", "Y", "H", "C", "I"] },
  { n: 24, ja: "新橋",             en: "Shimbashi",          code: "SMB", lat: 35.6664, lon: 139.7583, mel: "sh1",           tr: ["JY", "JT", "JO", "G", "A", "E", "U"] },
  { n: 23, ja: "浜松町",           en: "Hamamatsucho",       code: "HMC", lat: 35.6554, lon: 139.7570, mel: "springbox",     tr: ["JY", "MO", "A", "E"] },
  { n: 22, ja: "田町",             en: "Tamachi",            code: "",    lat: 35.6457, lon: 139.7476, mel: "springbox",     tr: ["JY", "A", "I"] },
  { n: 21, ja: "高輪ゲートウェイ", en: "Takanawa Gateway",   code: "TGW", lat: 35.6355, lon: 139.7407, mel: "flowershop",    tr: ["JY"] }, // no announcement recording yet: "27 - Takanawa Gateway.mp3"
  { n: 20, ja: "品川",             en: "Shinagawa",          code: "SGW", lat: 35.6285, lon: 139.7388, mel: "railroadsongb", tr: ["SKT", "JY", "JT", "JO", "KK"] },
  { n: 19, ja: "大井町",           en: "Oimachi",            code: "",    lat: 35.6065, lon: 139.7349, mel: "vivaldiharujk",          tr: ["OMT", "R"] },
  { n: 18, ja: "大森",             en: "Omori",              code: "",    lat: 35.5884, lon: 139.7280, mel: "harutrem",      tr: [] },
  { n: 17, ja: "蒲田",             en: "Kamata",             code: "",    lat: 35.5626, lon: 139.7160, mel: "kamata",            tr: ["IK", "TM"] },
  { n: 16, ja: "川崎",             en: "Kawasaki",           code: "KWS", lat: 35.5313, lon: 139.6969, mel: "harutrem",      tr: ["JT", "JN", "KK"] },
  { n: 15, ja: "鶴見",             en: "Tsurumi",            code: "",    lat: 35.5076, lon: 139.6760, mel: "watercrown",    tr: ["JI", "KK"] },
  { n: 14, ja: "新子安",           en: "Shin-Koyasu",        code: "",    lat: 35.4867, lon: 139.6551, mel: "watercrown",    tr: ["KK"] },
  { n: 13, ja: "東神奈川",         en: "Higashi-Kanagawa",   code: "", side: "l",    lat: 35.4779, lon: 139.6327, mel: "watercrown",    tr: ["JH", "KK"] },
  { n: 12, ja: "横浜",             en: "Yokohama",           code: "YHM", lat: 35.4660, lon: 139.6223, mel: "watercrown",    tr: ["JT", "JO", "JS", "JH", "TY", "MM", "KK", "SO", "YB"] },
  { n: 11, ja: "桜木町",           en: "Sakuragicho",        code: "",    lat: 35.4509, lon: 139.6310, mel: "senrohatsuzuku",            tr: ["YB"] },
  { n: 10, ja: "関内",             en: "Kannai",             code: "", side: "l",    lat: 35.4440, lon: 139.6363, mel: "atsukihoshi",            tr: ["YB"] },
  { n: 9,  ja: "石川町",           en: "Ishikawacho",        code: "",    lat: 35.4385, lon: 139.6430, mel: "watercrown",    tr: [] },
  { n: 8,  ja: "山手",             en: "Yamate",             code: "",    lat: 35.4278, lon: 139.6434, mel: "watercrown",    tr: [] },
  { n: 7,  ja: "根岸",             en: "Negishi",            code: "",    lat: 35.4153, lon: 139.6313, mel: "sh41",            tr: [] },
  { n: 6,  ja: "磯子",             en: "Isogo",              code: "",    lat: 35.4003, lon: 139.6181, mel: "watercrown",    tr: [] },
  { n: 5,  ja: "新杉田",           en: "Shin-Sugita",        code: "",    lat: 35.3876, lon: 139.6194, mel: "sh41",            tr: ["KSL"] },
  { n: 4,  ja: "洋光台",           en: "Yokodai",            code: "", side: "t",    lat: 35.3797, lon: 139.5950, mel: "sh41",            tr: [] },
  { n: 3,  ja: "港南台",           en: "Konandai",           code: "", side: "b",    lat: 35.3757, lon: 139.5785, mel: "watercrown",    tr: [] },
  { n: 2,  ja: "本郷台",           en: "Hongodai",           code: "", side: "l",    lat: 35.3680, lon: 139.5497, mel: "watercrown",    tr: [] },
  { n: 1,  ja: "大船",             en: "Ofuna",              code: "OFN", side: "b", lat: 35.3540, lon: 139.5313, mel: "watercrown",    tr: ["JT", "JO", "JS", "SMR"] }
];
