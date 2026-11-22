// JR北海道 函館本線 S15 小樽 → 01 札幌 → A28 旭川 (east-bound order, 170.6 km, 41 stations). Numbering: S counts down
// 小樽 S15 → 桑園 S02, 札幌 is plain 01 (`pre: ""`), 苗穂 / 白石 carry the 千歳線's H02 / H03, then A04 厚別 → A28 旭川
// (A26 伊納 closed in 2021). Not the 函館–長万部–小樽 part of the line (新函館北斗 is on the 北海道新幹線 page).
// Read by ../shared/app.js. Coordinates from Wikidata (rounded).
window.LINE = {
  code: "A", ja: "函館本線", key: "hkdl", loop: false, done: "全駅制覇！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1, // announcements are numbered in ride order
  map: { type: "fit", even: 0.9, H: 1050, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 30 }
};

// Display names for melody files in ../shared/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = ride order (01 小樽 … 41 旭川).
window.STATIONS = [
  { pre: "S", n: 15, ann: false, ja: "小樽",     en: "Otaru",        code: "", lat: 43.1978, lon: 140.9939, mel: null, tr: [] },
  { pre: "S", n: 14, ann: false, ja: "南小樽",   en: "Minami-Otaru", code: "", lat: 43.1871, lon: 141.0077, mel: null, tr: [] },
  { pre: "S", n: 13, ann: false, ja: "小樽築港", en: "Otaru-Chikko", code: "", lat: 43.1809, lon: 141.0278, mel: null, tr: [] },
  { pre: "S", n: 12, ann: false, ja: "朝里",     en: "Asari",        code: "", lat: 43.1769, lon: 141.0644, mel: null, tr: [] },
  { pre: "S", n: 11, ann: false, ja: "銭函",     en: "Zenibako",     code: "", lat: 43.1437, lon: 141.1600, mel: null, tr: [] },
  { pre: "S", n: 10, ann: false, ja: "ほしみ",   en: "Hoshimi",      code: "", lat: 43.1339, lon: 141.1916, mel: null, tr: [] },
  { pre: "S", n: 9,  ann: false, ja: "星置",     en: "Hoshioki",     code: "", lat: 43.1325, lon: 141.2107, mel: null, tr: [] },
  { pre: "S", n: 8,  ann: false, ja: "稲穂",     en: "Inaho",        code: "", lat: 43.1281, lon: 141.2229, mel: null, tr: [] },
  { pre: "S", n: 7,  ann: false, ja: "手稲",     en: "Teine",        code: "", lat: 43.1202, lon: 141.2438, mel: null, tr: [] },
  { pre: "S", n: 6,  ann: false, ja: "稲積公園", en: "Inazumi-Koen", code: "", lat: 43.1121, lon: 141.2571, mel: null, tr: [] },
  { pre: "S", n: 5,  ann: false, ja: "発寒",     en: "Hassamu",      code: "", lat: 43.0998, lon: 141.2773, mel: null, tr: [] },
  { pre: "S", n: 4,  ann: false, ja: "発寒中央", en: "Hassamu-Chuo", code: "", lat: 43.0889, lon: 141.2946, mel: null, tr: [] },
  { pre: "S", n: 3,  ann: false, ja: "琴似",     en: "Kotoni",       code: "", lat: 43.0814, lon: 141.3075, mel: null, tr: [] },
  { pre: "S", n: 2,  ann: false, ja: "桑園",     en: "Soen",         code: "", lat: 43.0708, lon: 141.3320, mel: null, tr: ["GKT"] },
  { pre: "", n: 1,  ann: false, ja: "札幌",     en: "Sapporo",      code: "", lat: 43.0686, lon: 141.3508, mel: null, tr: ["SPN", "SPH", "CTL", "GKT"] },
  { pre: "H", n: 2,  ann: false, ja: "苗穂",     en: "Naebo",        code: "", lat: 43.0686, lon: 141.3733, mel: null, tr: [] },
  { pre: "H", n: 3,  ann: false, ja: "白石",     en: "Shiroishi",    code: "", lat: 43.0547, lon: 141.4136, mel: null, tr: ["CTL"] },
  { pre: "A", n: 4,  ann: false, ja: "厚別",     en: "Atsubetsu",    code: "", lat: 43.0452, lon: 141.4627, mel: null, tr: [] },
  { pre: "A", n: 5,  ann: false, ja: "森林公園", en: "Shinrin-Koen", code: "", lat: 43.0564, lon: 141.4814, mel: null, tr: [] },
  { pre: "A", n: 6,  ann: false, ja: "大麻",     en: "Oasa",         code: "", lat: 43.0723, lon: 141.4967, mel: null, tr: [] },
  { pre: "A", n: 7,  ann: false, ja: "野幌",     en: "Nopporo",      code: "", lat: 43.0927, lon: 141.5296, mel: null, tr: [] },
  { pre: "A", n: 8,  ann: false, ja: "高砂",     en: "Takasago",     code: "", lat: 43.1000, lon: 141.5410, mel: null, tr: [] },
  { pre: "A", n: 9,  ann: false, ja: "江別",     en: "Ebetsu",       code: "", lat: 43.1106, lon: 141.5572, mel: null, tr: [] },
  { pre: "A", n: 10, ann: false, ja: "豊幌",     en: "Toyohoro",     code: "", lat: 43.1359, lon: 141.6240, mel: null, tr: [] },
  { pre: "A", n: 11, ann: false, ja: "幌向",     en: "Horomui",      code: "", lat: 43.1516, lon: 141.6560, mel: null, tr: [] },
  { pre: "A", n: 12, ann: false, ja: "上幌向",   en: "Kami-Horomui", code: "", lat: 43.1812, lon: 141.7141, mel: null, tr: [] },
  { pre: "A", n: 13, ann: false, ja: "岩見沢",   en: "Iwamizawa",    code: "", lat: 43.2041, lon: 141.7599, mel: null, tr: ["MRN"] },
  { pre: "A", n: 14, ann: false, ja: "峰延",     en: "Minenobu",     code: "", lat: 43.2643, lon: 141.8145, mel: null, tr: [] },
  { pre: "A", n: 15, ann: false, ja: "光珠内",   en: "Koshunai",     code: "", lat: 43.2925, lon: 141.8445, mel: null, tr: [] },
  { pre: "A", n: 16, ann: false, ja: "美唄",     en: "Bibai",        code: "", lat: 43.3300, lon: 141.8620, mel: null, tr: [] },
  { pre: "A", n: 17, ann: false, ja: "茶志内",   en: "Chashinai",    code: "", lat: 43.3696, lon: 141.8730, mel: null, tr: [] },
  { pre: "A", n: 18, ann: false, ja: "奈井江",   en: "Naie",         code: "", lat: 43.4236, lon: 141.8889, mel: null, tr: [] },
  { pre: "A", n: 19, ann: false, ja: "豊沼",     en: "Toyonuma",     code: "", lat: 43.4647, lon: 141.9014, mel: null, tr: [] },
  { pre: "A", n: 20, ann: false, ja: "砂川",     en: "Sunagawa",     code: "", lat: 43.4931, lon: 141.9090, mel: null, tr: [] },
  { pre: "A", n: 21, ann: false, ja: "滝川",     en: "Takikawa",     code: "", lat: 43.5551, lon: 141.9012, mel: null, tr: ["NMR"] },
  { pre: "A", n: 22, ann: false, ja: "江部乙",   en: "Ebeotsu",      code: "", lat: 43.6274, lon: 141.9359, mel: null, tr: [] },
  { pre: "A", n: 23, ann: false, ja: "妹背牛",   en: "Moseushi",     code: "", lat: 43.6906, lon: 141.9663, mel: null, tr: [] },
  { pre: "A", n: 24, ann: false, ja: "深川",     en: "Fukagawa",     code: "", lat: 43.7211, lon: 142.0417, mel: null, tr: [] },
  { pre: "A", n: 25, ann: false, ja: "納内",     en: "Osamunai",     code: "", lat: 43.7324, lon: 142.1301, mel: null, tr: [] },
  { pre: "A", n: 27, ann: false, ja: "近文",     en: "Chikabumi",    code: "", lat: 43.7895, lon: 142.3256, mel: null, tr: [] },
  { pre: "A", n: 28, ann: false, ja: "旭川",     en: "Asahikawa",    code: "", lat: 43.7630, lon: 142.3590, mel: null, tr: ["SOY", "SEK", "FRN"] }
];
