// JR京都線 + JR神戸線 (JR西日本 A line), one through page: JR-A31 京都 → JR-A47 大阪 → JR-A85 姫路 (west-bound order).
// The A line also runs on east of 京都 as the 琵琶湖線 to 米原 (A12–A30, not on this page). Read by ../shared/app.js.
// Coordinates are approximate. Transfers list the lines that share the station, plus the subway and private
// stations joined to it under another name (大阪 ↔ 梅田 / 大阪梅田, 三ノ宮 ↔ 三宮 / 神戸三宮, 神戸 ↔ ハーバーランド / 高速神戸).
// Transfer keys are in ../shared/lines.js (the Kansai block at the end).
window.LINE = {
  code: "A", ja: "京都線・神戸線", key: "jwa", loop: false, done: "全駅！",
  map: { type: "fit", even: 1, H: 1200, padT: 40, padB: 60, padX: 150, side: "r", hW: 600, hPadX: 50, hLabel: 80, hGap: 30 }
};

// Display names for melody files in ../shared/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = A number (31 京都 … 85 姫路).
window.STATIONS = [
  { n: 31, ann: false, ja: "京都",          en: "Kyoto",             code: "KYT", lat: 34.9858, lon: 135.7588, mel: null, tr: ["SKT", "JWB", "JWE", "JWD", "KMK", "KIN"] },
  { n: 32, ann: false, ja: "西大路",        en: "Nishioji",          code: "", lat: 34.9806, lon: 135.7322, mel: null, tr: [] },
  { n: 33, ann: false, ja: "桂川",          en: "Katsuragawa",       code: "", lat: 34.9664, lon: 135.7138, mel: null, tr: [] },
  { n: 34, ann: false, ja: "向日町",        en: "Mukomachi",         code: "", lat: 34.9483, lon: 135.7076, side: "l", mel: null, tr: [] },
  { n: 35, ann: false, ja: "長岡京",        en: "Nagaokakyo",        code: "", lat: 34.9260, lon: 135.6957, mel: null, tr: [] },
  { n: 36, ann: false, ja: "山崎",          en: "Yamazaki",          code: "", lat: 34.8925, lon: 135.6789, mel: null, tr: [] },
  { n: 37, ann: false, ja: "島本",          en: "Shimamoto",         code: "", lat: 34.8817, lon: 135.6634, mel: null, tr: [] },
  { n: 38, ann: false, ja: "高槻",          en: "Takatsuki",         code: "", lat: 34.8517, lon: 135.6177, mel: null, tr: [] },
  { n: 39, ann: false, ja: "摂津富田",      en: "Settsu-Tonda",      code: "", lat: 34.8327, lon: 135.5935, mel: null, tr: [] },
  { n: 40, ann: false, ja: "JR総持寺",      en: "JR-Sojiji",         code: "", lat: 34.8252, lon: 135.5787, mel: null, tr: [] },
  { n: 41, ann: false, ja: "茨木",          en: "Ibaraki",           code: "", lat: 34.8162, lon: 135.5618, mel: null, tr: [] },
  { n: 42, ann: false, ja: "千里丘",        en: "Senrioka",          code: "", lat: 34.7987, lon: 135.5394, mel: null, tr: [] },
  { n: 43, ann: false, ja: "岸辺",          en: "Kishibe",           code: "", lat: 34.7895, lon: 135.5262, side: "l", mel: null, tr: [] },
  { n: 44, ann: false, ja: "吹田",          en: "Suita",             code: "", lat: 34.7624, lon: 135.5217, mel: null, tr: [] },
  { n: 45, ann: false, ja: "東淀川",        en: "Higashi-Yodogawa",  code: "", lat: 34.7397, lon: 135.5049, mel: null, tr: [] },
  { n: 46, ann: false, ja: "新大阪",        en: "Shin-Osaka",        code: "SOS", lat: 34.7334, lon: 135.5002, side: "l", mel: null, tr: ["SKT", "JWF", "OMM"] },
  { n: 47, ann: false, ja: "大阪",          en: "Osaka",             code: "", lat: 34.7025, lon: 135.4959, mel: null, tr: ["JWO", "JWG", "JWF", "JWH", "OMM", "OMTN", "OMYB", "HKKB", "HKT", "HKK", "HSM"] },
  { n: 48, ann: false, ja: "塚本",          en: "Tsukamoto",         code: "", lat: 34.7111, lon: 135.4733, mel: null, tr: [] },
  { n: 49, ann: false, ja: "尼崎",          en: "Amagasaki",         code: "", lat: 34.7225, lon: 135.4234, mel: null, tr: ["JWG", "JWH"] },
  { n: 50, ann: false, ja: "立花",          en: "Tachibana",         code: "", lat: 34.7372, lon: 135.4007, mel: null, tr: [] },
  { n: 51, ann: false, ja: "甲子園口",      en: "Koshienguchi",      code: "", lat: 34.7400, lon: 135.3780, mel: null, tr: [] },
  { n: 52, ann: false, ja: "西宮",          en: "Nishinomiya",       code: "", lat: 34.7412, lon: 135.3460, mel: null, tr: [] },
  { n: 53, ann: false, ja: "さくら夙川",    en: "Sakura-Shukugawa",  code: "", lat: 34.7400, lon: 135.3270, mel: null, tr: [] },
  { n: 54, ann: false, ja: "芦屋",          en: "Ashiya",            code: "", lat: 34.7335, lon: 135.3065, mel: null, tr: [] },
  { n: 55, ann: false, ja: "甲南山手",      en: "Konan-Yamate",      code: "", lat: 34.7279, lon: 135.2876, mel: null, tr: [] },
  { n: 56, ann: false, ja: "摂津本山",      en: "Settsu-Motoyama",   code: "", lat: 34.7253, lon: 135.2716, mel: null, tr: [] },
  { n: 57, ann: false, ja: "住吉",          en: "Sumiyoshi",         code: "", lat: 34.7202, lon: 135.2618, mel: null, tr: ["RKL"] },
  { n: 58, ann: false, ja: "六甲道",        en: "Rokkomichi",        code: "", lat: 34.7144, lon: 135.2395, mel: null, tr: [] },
  { n: 59, ann: false, ja: "摩耶",          en: "Maya",              code: "", lat: 34.7120, lon: 135.2232, mel: null, tr: [] },
  { n: 60, ann: false, ja: "灘",            en: "Nada",              code: "", lat: 34.7083, lon: 135.2120, mel: null, tr: [] },
  { n: 61, ann: false, ja: "三ノ宮",        en: "Sannomiya",         code: "", lat: 34.6948, lon: 135.1962, mel: null, tr: ["KBS", "KBK", "HKKB", "HSM", "PL"] },
  { n: 62, ann: false, ja: "元町",          en: "Motomachi",         code: "", lat: 34.6892, lon: 135.1878, mel: null, tr: ["HSM", "KBK"] },
  { n: 63, ann: false, ja: "神戸",          en: "Kobe",              code: "", lat: 34.6795, lon: 135.1781, mel: null, tr: ["KBK", "KKO"] },
  { n: 64, ann: false, ja: "兵庫",          en: "Hyogo",             code: "", lat: 34.6717, lon: 135.1696, mel: null, tr: ["WDM"] },
  { n: 65, ann: false, ja: "新長田",        en: "Shin-Nagata",       code: "", lat: 34.6587, lon: 135.1462, mel: null, tr: ["KBS", "KBK"] },
  { n: 66, ann: false, ja: "鷹取",          en: "Takatori",          code: "", lat: 34.6526, lon: 135.1365, mel: null, tr: [] },
  { n: 67, ann: false, ja: "須磨海浜公園",  en: "Sumakaihinkoen",    code: "", lat: 34.6464, lon: 135.1239, mel: null, tr: [] },
  { n: 68, ann: false, ja: "須磨",          en: "Suma",              code: "", lat: 34.6431, lon: 135.1140, mel: null, tr: ["SYM"] },
  { n: 69, ann: false, ja: "塩屋",          en: "Shioya",            code: "", lat: 34.6312, lon: 135.0840, mel: null, tr: ["SYM"] },
  { n: 70, ann: false, ja: "垂水",          en: "Tarumi",            code: "", lat: 34.6296, lon: 135.0560, mel: null, tr: ["SYM"] },
  { n: 71, ann: false, ja: "舞子",          en: "Maiko",             code: "", lat: 34.6328, lon: 135.0340, mel: null, tr: ["SYM"] },
  { n: 72, ann: false, ja: "朝霧",          en: "Asagiri",           code: "", lat: 34.6437, lon: 135.0101, mel: null, tr: [] },
  { n: 73, ann: false, ja: "明石",          en: "Akashi",            code: "", lat: 34.6493, lon: 134.9928, mel: null, tr: ["SYM"] },
  { n: 74, ann: false, ja: "西明石",        en: "Nishi-Akashi",      code: "", lat: 34.6669, lon: 134.9601, mel: null, tr: ["SKT"] },
  { n: 75, ann: false, ja: "大久保",        en: "Okubo",             code: "", lat: 34.6800, lon: 134.9395, mel: null, tr: [] },
  { n: 76, ann: false, ja: "魚住",          en: "Uozumi",            code: "", lat: 34.6956, lon: 134.9083, side: "l", mel: null, tr: [] },
  { n: 77, ann: false, ja: "土山",          en: "Tsuchiyama",        code: "", lat: 34.7208, lon: 134.8866, mel: null, tr: [] },
  { n: 78, ann: false, ja: "東加古川",      en: "Higashi-Kakogawa",  code: "", lat: 34.7444, lon: 134.8545, side: "l", mel: null, tr: [] },
  { n: 79, ann: false, ja: "加古川",        en: "Kakogawa",          code: "", lat: 34.7570, lon: 134.8414, mel: null, tr: ["KGW"] },
  { n: 80, ann: false, ja: "宝殿",          en: "Hoden",             code: "", lat: 34.7758, lon: 134.8020, mel: null, tr: [] },
  { n: 81, ann: false, ja: "曽根",          en: "Sone",              code: "", lat: 34.7838, lon: 134.7639, mel: null, tr: [] },
  { n: 82, ann: false, ja: "ひめじ別所",    en: "Himeji-Bessho",     code: "", lat: 34.7957, lon: 134.7438, mel: null, tr: [] },
  { n: 83, ann: false, ja: "御着",          en: "Gochaku",           code: "", lat: 34.8064, lon: 134.7296, mel: null, tr: [] },
  { n: 84, ann: false, ja: "東姫路",        en: "Higashi-Himeji",    code: "", lat: 34.8180, lon: 134.7098, mel: null, tr: [] },
  { n: 85, ann: false, ja: "姫路",          en: "Himeji",            code: "HMJ", lat: 34.8268, lon: 134.6907, mel: null, tr: ["SKT", "BTN", "KSN", "SYE"] }
];
