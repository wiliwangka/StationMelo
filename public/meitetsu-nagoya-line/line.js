// 名鉄名古屋本線 NH01 豊橋 → NH36 名鉄名古屋 → NH60 名鉄岐阜 (west-bound order, 99.8 km, 60 stations).
// Read by ../shared/app.js. Coordinates from Wikidata (rounded). 豊橋–平井信号場 shares JR 飯田線 track.
// The 犬山線 leaves at 枇杷島分岐点 (between 東枇杷島 and 西枇杷島), but its trains start at 名鉄名古屋, so the chip
// sits there. 名鉄名古屋 / 近鉄名古屋 / JR 名古屋 are joined in STATION_GROUPS (../shared/lines.js).
window.LINE = {
  code: "NH", ja: "名鉄名古屋本線", key: "mnh", loop: false, done: "全駅制覇！",
  map: { type: "fit", even: 1, H: 1100, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 30 }
};

// Display names for melody files in ../shared/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = station number (01 豊橋 … 60 名鉄岐阜).
window.STATIONS = [
  { n: 1,  ann: false, ja: "豊橋",         en: "Toyohashi",           code: "", lat: 34.7628, lon: 137.3817, mel: null, tr: ["SKT", "CA", "IDA", "TTB"] },
  { n: 2,  ann: false, ja: "伊奈",         en: "Ina",                 code: "", lat: 34.8025, lon: 137.3550, mel: null, tr: [] },
  { n: 3,  ann: false, ja: "小田渕",       en: "Odabuchi",            code: "", lat: 34.8145, lon: 137.3454, mel: null, tr: [] },
  { n: 4,  ann: false, ja: "国府",         en: "Ko",                  code: "", lat: 34.8376, lon: 137.3281, mel: null, tr: ["MTK"] },
  { n: 5,  ann: false, ja: "御油",         en: "Goyu",                code: "", lat: 34.8460, lon: 137.3212, mel: null, tr: [] },
  { n: 6,  ann: false, ja: "名電赤坂",     en: "Meiden-Akasaka",      code: "", lat: 34.8595, lon: 137.3111, mel: null, tr: [] },
  { n: 7,  ann: false, ja: "名電長沢",     en: "Meiden-Nagasawa",     code: "", lat: 34.8718, lon: 137.2882, mel: null, tr: [] },
  { n: 8,  ann: false, ja: "本宿",         en: "Motojuku",            code: "", lat: 34.8931, lon: 137.2600, mel: null, tr: [] },
  { n: 9,  ann: false, ja: "名電山中",     en: "Meiden-Yamanaka",     code: "", lat: 34.8996, lon: 137.2428, mel: null, tr: [] },
  { n: 10, ann: false, ja: "藤川",         en: "Fujikawa",            code: "", lat: 34.9135, lon: 137.2184, mel: null, tr: [] },
  { n: 11, ann: false, ja: "美合",         en: "Miai",                code: "", lat: 34.9237, lon: 137.1964, mel: null, tr: [] },
  { n: 12, ann: false, ja: "男川",         en: "Otogawa",             code: "", lat: 34.9372, lon: 137.1832, mel: null, tr: [] },
  { n: 13, ann: false, ja: "東岡崎",       en: "Higashi-Okazaki",     code: "", lat: 34.9519, lon: 137.1674, mel: null, tr: [] },
  { n: 14, ann: false, ja: "岡崎公園前",   en: "Okazakikoen-mae",     code: "", lat: 34.9550, lon: 137.1530, mel: null, tr: ["AKT"] },
  { n: 15, ann: false, ja: "矢作橋",       en: "Yahagibashi",         code: "", lat: 34.9611, lon: 137.1397, mel: null, tr: [] },
  { n: 16, ann: false, ja: "宇頭",         en: "Uto",                 code: "", lat: 34.9714, lon: 137.1180, mel: null, tr: [] },
  { n: 17, ann: false, ja: "新安城",       en: "Shin-Anjo",           code: "", lat: 34.9871, lon: 137.0852, mel: null, tr: ["MNS"] },
  { n: 18, ann: false, ja: "牛田",         en: "Ushida",              code: "", lat: 34.9992, lon: 137.0610, mel: null, tr: [] },
  { n: 19, ann: false, ja: "知立",         en: "Chiryu",              code: "", lat: 35.0060, lon: 137.0403, mel: null, tr: ["MMK"] },
  { n: 20, ann: false, ja: "一ツ木",       en: "Hitotsugi",           code: "", lat: 35.0138, lon: 137.0256, mel: null, tr: [] },
  { n: 21, ann: false, ja: "富士松",       en: "Fujimatsu",           code: "", lat: 35.0296, lon: 137.0163, mel: null, tr: [] },
  { n: 22, ann: false, ja: "豊明",         en: "Toyoake",             code: "", lat: 35.0416, lon: 137.0080, mel: null, tr: [] },
  { n: 23, ann: false, ja: "前後",         en: "Zengo",               code: "", lat: 35.0521, lon: 136.9960, mel: null, tr: [] },
  { n: 24, ann: false, ja: "中京競馬場前", en: "Chukyo-Keibajo-mae",  code: "", lat: 35.0614, lon: 136.9815, mel: null, tr: [] },
  { n: 25, ann: false, ja: "有松",         en: "Arimatsu",            code: "", lat: 35.0675, lon: 136.9711, mel: null, tr: [] },
  { n: 26, ann: false, ja: "左京山",       en: "Sakyoyama",           code: "", lat: 35.0704, lon: 136.9601, mel: null, tr: [] },
  { n: 27, ann: false, ja: "鳴海",         en: "Narumi",              code: "", lat: 35.0785, lon: 136.9508, mel: null, tr: [] },
  { n: 28, ann: false, ja: "本星崎",       en: "Moto-Hoshizaki",      code: "", lat: 35.0875, lon: 136.9375, mel: null, tr: [] },
  { n: 29, ann: false, ja: "本笠寺",       en: "Moto-Kasadera",       code: "", lat: 35.0993, lon: 136.9336, mel: null, tr: [] },
  { n: 30, ann: false, ja: "桜",           en: "Sakura",              code: "", lat: 35.1064, lon: 136.9350, mel: null, tr: [] },
  { n: 31, ann: false, ja: "呼続",         en: "Yobitsugi",           code: "", lat: 35.1145, lon: 136.9300, mel: null, tr: [] },
  { n: 32, ann: false, ja: "堀田",         en: "Horita",              code: "", lat: 35.1203, lon: 136.9200, mel: null, tr: ["NMJ"] },
  { n: 33, ann: false, ja: "神宮前",       en: "Jingu-mae",           code: "", lat: 35.1258, lon: 136.9125, mel: null, tr: ["MTN"] },
  { n: 34, ann: false, ja: "金山",         en: "Kanayama",            code: "", lat: 35.1428, lon: 136.9014, mel: null, tr: ["CA", "CFC", "NMJ", "NMK"] },
  { n: 35, ann: false, ja: "山王",         en: "Sanno",               code: "", lat: 35.1525, lon: 136.8890, mel: null, tr: [] },
  { n: 36, ann: false, ja: "名鉄名古屋",   en: "Meitetsu-Nagoya",     code: "", lat: 35.1695, lon: 136.8839, mel: null, tr: ["SKT", "CA", "CFC", "KSC", "KNG", "NHG", "NSD", "AON", "MIY"] },
  { n: 37, ann: false, ja: "栄生",         en: "Sako",                code: "", lat: 35.1837, lon: 136.8729, mel: null, tr: [] },
  { n: 38, ann: false, ja: "東枇杷島",     en: "Higashi-Biwajima",    code: "", lat: 35.1896, lon: 136.8704, mel: null, tr: [] },
  { n: 39, ann: false, ja: "西枇杷島",     en: "Nishi-Biwajima",      code: "", lat: 35.1950, lon: 136.8653, mel: null, tr: [] },
  { n: 40, ann: false, ja: "二ツ杁",       en: "Futatsuiri",          code: "", lat: 35.1945, lon: 136.8598, mel: null, tr: [] },
  { n: 41, ann: false, ja: "新川橋",       en: "Shinkawabashi",       code: "", lat: 35.1956, lon: 136.8522, mel: null, tr: [] },
  { n: 42, ann: false, ja: "須ヶ口",       en: "Sukaguchi",           code: "", lat: 35.1989, lon: 136.8460, mel: null, tr: ["MTS"] },
  { n: 43, ann: false, ja: "丸ノ内",       en: "Marunouchi",          code: "", lat: 35.2046, lon: 136.8417, mel: null, tr: [] },
  { n: 44, ann: false, ja: "新清洲",       en: "Shin-Kiyosu",         code: "", lat: 35.2113, lon: 136.8358, mel: null, tr: [] },
  { n: 45, ann: false, ja: "大里",         en: "Osato",               code: "", lat: 35.2265, lon: 136.8180, mel: null, tr: [] },
  { n: 46, ann: false, ja: "奥田",         en: "Okuda",               code: "", lat: 35.2352, lon: 136.8109, mel: null, tr: [] },
  { n: 47, ann: false, ja: "国府宮",       en: "Konomiya",            code: "", lat: 35.2538, lon: 136.8029, mel: null, tr: [] },
  { n: 48, ann: false, ja: "島氏永",       en: "Shima-Ujinaga",       code: "", lat: 35.2709, lon: 136.8008, mel: null, tr: [] },
  { n: 49, ann: false, ja: "妙興寺",       en: "Myokoji",             code: "", lat: 35.2870, lon: 136.7980, mel: null, tr: [] },
  { n: 50, ann: false, ja: "名鉄一宮",     en: "Meitetsu-Ichinomiya", code: "", lat: 35.3017, lon: 136.7971, mel: null, tr: ["CA", "MBS"] },
  { n: 51, ann: false, ja: "今伊勢",       en: "Imaise",              code: "", lat: 35.3184, lon: 136.7891, mel: null, tr: [] },
  { n: 52, ann: false, ja: "石刀",         en: "Iwato",               code: "", lat: 35.3261, lon: 136.7855, mel: null, tr: [] },
  { n: 53, ann: false, ja: "新木曽川",     en: "Shin-Kisogawa",       code: "", lat: 35.3418, lon: 136.7793, mel: null, tr: [] },
  { n: 54, ann: false, ja: "黒田",         en: "Kuroda",              code: "", lat: 35.3503, lon: 136.7770, mel: null, tr: [] },
  { n: 55, ann: false, ja: "木曽川堤",     en: "Kisogawazutsumi",     code: "", lat: 35.3650, lon: 136.7707, mel: null, tr: [] },
  { n: 56, ann: false, ja: "笠松",         en: "Kasamatsu",           code: "", lat: 35.3747, lon: 136.7645, mel: null, tr: ["MTH"] },
  { n: 57, ann: false, ja: "岐南",         en: "Ginan",               code: "", lat: 35.3895, lon: 136.7689, mel: null, tr: [] },
  { n: 58, ann: false, ja: "茶所",         en: "Chajo",               code: "", lat: 35.4023, lon: 136.7689, mel: null, tr: [] },
  { n: 59, ann: false, ja: "加納",         en: "Kano",                code: "", lat: 35.4051, lon: 136.7660, mel: null, tr: [] },
  { n: 60, ann: false, ja: "名鉄岐阜",     en: "Meitetsu-Gifu",       code: "", lat: 35.4112, lon: 136.7599, mel: null, tr: ["CA", "TKY", "MKG"] }
];
