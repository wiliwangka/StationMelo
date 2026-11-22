// JR西日本 山陽本線 W01 岡山 → W14 福山 → X15 備後赤坂 … X18 尾道 → G17 糸崎 → G16 三原 … G01 広島 (west-bound order,
// 160.6 km, 35 stations). Three numbering areas meet here: W (岡山–福山), X (福山–三原, where 糸崎 is X19 / G17 and
// 三原 X20 / G16) and G (糸崎–広島, counting down to 広島 G01); `pre` gives each station's letter.
// Announcements are numbered in ride order (annNo). Read by ../shared/app.js. Coordinates from Wikidata (rounded).
window.LINE = {
  code: "W", ja: "山陽本線", key: "syw", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1, // announcements are numbered in ride order
  map: { type: "fit", even: 0.9, H: 1050, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 30 }
};

// Display names for melody files in ../shared/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = ride order (01 岡山 … 35 広島).
window.STATIONS = [
  { pre: "W", n: 1,  ann: false, ja: "岡山",     en: "Okayama",          code: "", lat: 34.6664, lon: 133.9186, mel: null, tr: ["SKT", "SYO", "SET", "TYM", "KIB", "HKB", "AKO", "OKD"] },
  { pre: "W", n: 2,  ann: false, ja: "北長瀬",   en: "Kitanagase",       code: "", lat: 34.6530, lon: 133.8855, mel: null, tr: [] },
  { pre: "W", n: 3,  ann: false, ja: "庭瀬",     en: "Niwase",           code: "", lat: 34.6428, lon: 133.8539, mel: null, tr: [] },
  { pre: "W", n: 4,  ann: false, ja: "中庄",     en: "Nakasho",          code: "", lat: 34.6263, lon: 133.8078, mel: null, tr: [] },
  { pre: "W", n: 5,  ann: false, ja: "倉敷",     en: "Kurashiki",        code: "", lat: 34.6018, lon: 133.7657, mel: null, tr: ["HKB", "MZS"] },
  { pre: "W", n: 6,  ann: false, ja: "西阿知",   en: "Nishiachi",        code: "", lat: 34.5859, lon: 133.7277, mel: null, tr: [] },
  { pre: "W", n: 7,  ann: false, ja: "新倉敷",   en: "Shin-Kurashiki",   code: "", lat: 34.5650, lon: 133.6787, mel: null, tr: ["SKT"] },
  { pre: "W", n: 8,  ann: false, ja: "金光",     en: "Konko",            code: "", lat: 34.5413, lon: 133.6207, mel: null, tr: [] },
  { pre: "W", n: 9,  ann: false, ja: "鴨方",     en: "Kamogata",         code: "", lat: 34.5274, lon: 133.5877, mel: null, tr: [] },
  { pre: "W", n: 10, ann: false, ja: "里庄",     en: "Satosho",          code: "", lat: 34.5078, lon: 133.5509, mel: null, tr: [] },
  { pre: "W", n: 11, ann: false, ja: "笠岡",     en: "Kasaoka",          code: "", lat: 34.5050, lon: 133.5048, mel: null, tr: [] },
  { pre: "W", n: 12, ann: false, ja: "大門",     en: "Daimon",           code: "", lat: 34.4985, lon: 133.4399, mel: null, tr: [] },
  { pre: "W", n: 13, ann: false, ja: "東福山",   en: "Higashi-Fukuyama", code: "", lat: 34.4952, lon: 133.4054, mel: null, tr: [] },
  { pre: "W", n: 14, ann: false, ja: "福山",     en: "Fukuyama",         code: "", lat: 34.4890, lon: 133.3610, mel: null, tr: ["SKT", "FKU"] },
  { pre: "X", n: 15, ann: false, ja: "備後赤坂", en: "Bingo-Akasaka",    code: "", lat: 34.4721, lon: 133.3054, mel: null, tr: [] },
  { pre: "X", n: 16, ann: false, ja: "松永",     en: "Matsunaga",        code: "", lat: 34.4509, lon: 133.2586, mel: null, tr: [] },
  { pre: "X", n: 17, ann: false, ja: "東尾道",   en: "Higashi-Onomichi", code: "", lat: 34.4348, lon: 133.2331, mel: null, tr: [] },
  { pre: "X", n: 18, ann: false, ja: "尾道",     en: "Onomichi",         code: "", lat: 34.4048, lon: 133.1937, mel: null, tr: [] },
  { pre: "G", n: 17, ann: false, ja: "糸崎",     en: "Itozaki",          code: "", lat: 34.3924, lon: 133.1043, mel: null, tr: [] },
  { pre: "G", n: 16, ann: false, ja: "三原",     en: "Mihara",           code: "", lat: 34.4006, lon: 133.0826, mel: null, tr: ["SKT", "KUR"] },
  { pre: "G", n: 15, ann: false, ja: "本郷",     en: "Hongo",            code: "", lat: 34.4099, lon: 132.9867, mel: null, tr: [] },
  { pre: "G", n: 14, ann: false, ja: "河内",     en: "Kochi",            code: "", lat: 34.4692, lon: 132.8901, mel: null, tr: [] },
  { pre: "G", n: 13, ann: false, ja: "入野",     en: "Nyuno",            code: "", lat: 34.4607, lon: 132.8518, mel: null, tr: [] },
  { pre: "G", n: 12, ann: false, ja: "白市",     en: "Shiraichi",        code: "", lat: 34.4433, lon: 132.8324, mel: null, tr: [] },
  { pre: "G", n: 11, ann: false, ja: "西高屋",   en: "Nishitakaya",      code: "", lat: 34.4464, lon: 132.7880, mel: null, tr: [] },
  { pre: "G", n: 10, ann: false, ja: "西条",     en: "Saijo",            code: "", lat: 34.4313, lon: 132.7436, mel: null, tr: [] },
  { pre: "G", n: 9,  ann: false, ja: "寺家",     en: "Jike",             code: "", lat: 34.4392, lon: 132.7227, mel: null, tr: [] },
  { pre: "G", n: 8,  ann: false, ja: "八本松",   en: "Hachihommatsu",    code: "", lat: 34.4456, lon: 132.6884, mel: null, tr: [] },
  { pre: "G", n: 7,  ann: false, ja: "瀬野",     en: "Seno",             code: "", lat: 34.4219, lon: 132.5966, mel: null, tr: [] },
  { pre: "G", n: 6,  ann: false, ja: "中野東",   en: "Nakano-Higashi",   code: "", lat: 34.4033, lon: 132.5788, mel: null, tr: [] },
  { pre: "G", n: 5,  ann: false, ja: "安芸中野", en: "Aki-Nakano",       code: "", lat: 34.3911, lon: 132.5633, mel: null, tr: [] },
  { pre: "G", n: 4,  ann: false, ja: "海田市",   en: "Kaitaichi",        code: "", lat: 34.3721, lon: 132.5305, mel: null, tr: ["KUR"] },
  { pre: "G", n: 3,  ann: false, ja: "向洋",     en: "Mukainada",        code: "", lat: 34.3769, lon: 132.5060, mel: null, tr: [] },
  { pre: "G", n: 2,  ann: false, ja: "天神川",   en: "Tenjingawa",       code: "", lat: 34.3898, lon: 132.4980, mel: null, tr: [] },
  { pre: "G", n: 1,  ann: false, ja: "広島",     en: "Hiroshima",        code: "", lat: 34.3983, lon: 132.4758, mel: null, tr: ["SKT", "SYO", "KAB", "GEB", "HDN"] }
];
