// 名古屋市営地下鉄名城線・名港線・上飯田線: the 名城線 loop M01 金山 → M28 西高蔵 (右回り (clockwise) from 金山), plus two
// branches off the loop: the 名港線 (E02 日比野 → E07 名古屋港, `pre: "E"`) from 金山 (`from: 0`), whose trains run
// through from the 名城線, and the 上飯田線 (K01 上飯田, `pre: "K"`) from 平安通 (`from: 10`). ◀ / ▶ at 金山 and
// 平安通 open the branch picker (右回り / 左回り / the branch). Both lines had their own pages (nagoya-meiko-line,
// nagoya-kamiiida-line, now redirected here). Read by ../shared/app.js. Coordinates are approximate.
// Station names follow the 2023 renamings (太閤通, 名古屋城, 熱田神宮伝馬町, 熱田神宮西). Transfers list the lines
// that share the station (栄 ↔ 名鉄瀬戸線 栄町 counts as one interchange).

window.LINE = {
  code: "M", ja: "名城線・名港線・上飯田線", key: "ngm", loop: true, done: "全駅！",
  map: { type: "geo", K: 6400, lon0: 136.882, lat1: 35.2086, padL: 120, padT: 64, W: 700, H: 880 }
};

// Display names for melody files in ../audio/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "../audio/announcements/nagoya-meijo-line/NN - <en>.mp3", NN = M number (金山 01 … 西高蔵 28).
window.STATIONS = [
  { n: 1,  ann: false, ja: "金山",                  en: "Kanayama",              code: "", lat: 35.1430, lon: 136.9007, mel: null, tr: ["CA", "CFC", "MNH"] },
  { n: 2,  ann: false, ja: "東別院",                en: "Higashi Betsuin",       code: "", lat: 35.1520, lon: 136.9010, mel: null, tr: [] },
  { n: 3,  ann: false, ja: "上前津",                en: "Kamimaezu",             code: "", lat: 35.1585, lon: 136.9055, mel: null, tr: ["NTM"] },
  { n: 4,  ann: false, ja: "矢場町",                en: "Yabacho",               code: "", lat: 35.1636, lon: 136.9083, mel: null, tr: [] },
  { n: 5,  ann: false, ja: "栄",                    en: "Sakae",                 code: "", lat: 35.1704, lon: 136.9087, side: "r", mel: null, tr: ["NHG", "MST"] },
  { n: 6,  ann: false, ja: "久屋大通",              en: "Hisaya-odori",          code: "", lat: 35.1739, lon: 136.9086, mel: null, tr: ["NSD"] },
  { n: 7,  ann: false, ja: "名古屋城",              en: "Nagoyajo",              code: "", lat: 35.1814, lon: 136.9068, mel: null, tr: [] },
  { n: 8,  ann: false, ja: "名城公園",              en: "Meijo Koen",            code: "", lat: 35.1910, lon: 136.9066, mel: null, tr: [] },
  { n: 9,  ann: false, ja: "黒川",                  en: "Kurokawa",              code: "", lat: 35.1975, lon: 136.9097, mel: null, tr: [] },
  { n: 10, ann: false, ja: "志賀本通",              en: "Shiga-hondori",         code: "", lat: 35.2024, lon: 136.9178, side: "t", mel: null, tr: [] },
  { n: 11, ann: false, ja: "平安通",                en: "Heian-dori",            code: "", lat: 35.2027, lon: 136.9268, side: "r", mel: null, tr: [] },
  { n: 12, ann: false, ja: "大曽根",                en: "Ozone",                 code: "", lat: 35.1928, lon: 136.9365, mel: null, tr: ["CFC", "MST", "YTL"] },
  { n: 13, ann: false, ja: "ナゴヤドーム前矢田",    en: "Nagoya Dome-mae Yada",  code: "", lat: 35.1879, lon: 136.9460, mel: null, tr: [] },
  { n: 14, ann: false, ja: "砂田橋",                en: "Sunadabashi",           code: "", lat: 35.1858, lon: 136.9537, side: "r", mel: null, tr: ["YTL"] },
  { n: 15, ann: false, ja: "茶屋ヶ坂",              en: "Chayagasaka",           code: "", lat: 35.1774, lon: 136.9586, side: "l", mel: null, tr: [] },
  { n: 16, ann: false, ja: "自由ヶ丘",              en: "Jiyugaoka",             code: "", lat: 35.1752, lon: 136.9670, mel: null, tr: [] },
  { n: 17, ann: false, ja: "本山",                  en: "Motoyama",              code: "", lat: 35.1634, lon: 136.9629, mel: null, tr: ["NHG"] },
  { n: 18, ann: false, ja: "名古屋大学",            en: "Nagoya Daigaku",        code: "", lat: 35.1544, lon: 136.9653, mel: null, tr: [] },
  { n: 19, ann: false, ja: "八事日赤",              en: "Yagoto Nisseki",        code: "", lat: 35.1446, lon: 136.9660, mel: null, tr: [] },
  { n: 20, ann: false, ja: "八事",                  en: "Yagoto",                code: "", lat: 35.1374, lon: 136.9622, mel: null, tr: ["NTM"] },
  { n: 21, ann: false, ja: "総合リハビリセンター",  en: "Sogo Rihabiri Center",  code: "", lat: 35.1308, lon: 136.9547, mel: null, tr: [] },
  { n: 22, ann: false, ja: "瑞穂運動場東",          en: "Mizuho Undojo Higashi", code: "", lat: 35.1236, lon: 136.9492, mel: null, tr: [] },
  { n: 23, ann: false, ja: "新瑞橋",                en: "Aratamabashi",          code: "", lat: 35.1201, lon: 136.9348, mel: null, tr: ["NSD"] },
  { n: 24, ann: false, ja: "妙音通",                en: "Myoon-dori",            code: "", lat: 35.1214, lon: 136.9250, mel: null, tr: [] },
  { n: 25, ann: false, ja: "堀田",                  en: "Horita",                code: "", lat: 35.1224, lon: 136.9147, mel: null, tr: ["MNH"] },
  { n: 26, ann: false, ja: "熱田神宮伝馬町",        en: "Atsuta Jingu Temmacho", code: "", lat: 35.1222, lon: 136.9073, mel: null, tr: [] },
  { n: 27, ann: false, ja: "熱田神宮西",            en: "Atsuta Jingu Nishi",    code: "", lat: 35.1286, lon: 136.9032, mel: null, tr: [] },
  { n: 28, ann: false, ja: "西高蔵",                en: "Nishi-Takakura",        code: "", lat: 35.1349, lon: 136.9030, mel: null, tr: [] },
  // 名港線, riding out from 金山
  { n: 2,  from: 0, pre: "E", ann: false, ja: "日比野",    en: "Hibino",           code: "", lat: 35.1328, lon: 136.8945, mel: null, tr: [] },
  { n: 3,  pre: "E", ann: false, ja: "六番町",    en: "Rokubancho",       code: "", lat: 35.1237, lon: 136.8900, mel: null, tr: [] },
  { n: 4,  pre: "E", ann: false, ja: "東海通",    en: "Tokai-dori",       code: "", lat: 35.1138, lon: 136.8869, mel: null, tr: [] },
  { n: 5,  pre: "E", ann: false, ja: "港区役所",  en: "Minato Kuyakusho", code: "", lat: 35.1068, lon: 136.8853, mel: null, tr: [] },
  { n: 6,  pre: "E", ann: false, ja: "築地口",    en: "Tsukijiguchi",     code: "", lat: 35.0956, lon: 136.8826, mel: null, tr: [] },
  { n: 7,  pre: "E", ann: false, ja: "名古屋港",  en: "Nagoyako",         code: "", lat: 35.0911, lon: 136.8820, mel: null, tr: [] },
  // 上飯田線, riding out from 平安通 (trains run on from 上飯田 over the 名鉄小牧線)
  { n: 1,  from: 10, pre: "K", ann: false, ja: "上飯田",  en: "Kamiiida",   code: "", lat: 35.2086, lon: 136.9305, mel: null, tr: ["MKM"], thru: ["MKM"] }
];
