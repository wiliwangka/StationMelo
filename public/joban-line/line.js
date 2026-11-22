// JR 常磐線 品川 → 上野 → 取手 (下り order). Read by ../shared/app.js. Coordinates are approximate.
// 品川 – 東京 – 上野 is the 上野東京ライン, which 快速 / 中距離 trains run through on: those stations keep their JT numbers (`pre: "JT"`).
// One page for the 快速 (JJ01 上野 – JJ10 取手) and 各駅停車 (JL19 綾瀬 – JL32 取手) stops: 快速 stations keep their
// JJ number, 各停-only stations use `pre: "JL"`. 各停 trains run through from the 千代田線 at 綾瀬; 中距離 trains
// continue past 取手 to 土浦 / 水戸 (no numbers there, so not on this page).
window.LINE = {
  code: "JJ", ja: "常磐線", key: "jj", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 900, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hAngle: 45, hGap: 26 }
};

// Display names for the melody files in ../shared/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = position in riding order (01 品川 … 22 取手).
window.STATIONS = [
  { n: 3,    ann: false, pre: "JT", ja: "品川",    en: "Shinagawa",      code: "SGW",  lat: 35.6285, lon: 139.7387, mel: null, tr: ["SKT", "JY", "JK", "JT", "JO", "KK"] },
  { n: 2,    ann: false, pre: "JT", ja: "新橋",    en: "Shimbashi",      code: "SMB",  lat: 35.6663, lon: 139.7583, mel: null, tr: ["JY", "JK", "JT", "JO", "G", "A", "U"] },
  { n: 1,    ann: false, pre: "JT", ja: "東京",    en: "Tokyo",          code: "TYO",  lat: 35.6812, lon: 139.7671, mel: null, tr: ["SKT", "SKH", "SKJ", "SKR", "SKY", "SKA", "JY", "JK", "JC", "JT", "JO", "JE", "JU", "M"] },
  { n: 1,    ann: false, ja: "上野",    en: "Ueno",           code: "UEN",  lat: 35.7138, lon: 139.7773, mel: null, tr: ["SKH", "SKJ", "SKR", "SKY", "SKA", "JY", "JK", "JU", "G", "H", "KS"] },
  { n: 2,    ann: false, ja: "日暮里",   en: "Nippori",        code: "NPR",  lat: 35.7281, lon: 139.7707, mel: null, tr: ["JY", "JK", "KS", "NT"] },
  { n: 3,    ann: false, ja: "三河島",   en: "Mikawashima",    code: "",     lat: 35.7333, lon: 139.7772, mel: null, tr: [] },
  { n: 4,    ann: false, ja: "南千住",   en: "Minami-senju",   code: "",     lat: 35.7335, lon: 139.7990, mel: null, tr: ["H", "TX"] },
  { n: 5,    ann: false, ja: "北千住",   en: "Kita-senju",     code: "KTS",  lat: 35.7497, lon: 139.8049, mel: null, tr: ["JL", "H", "C", "TSK", "TX"] },
  { n: 19,   ann: false, pre: "JL", ja: "綾瀬",    en: "Ayase",          code: "",     lat: 35.7623, lon: 139.8247, mel: null, tr: ["C"] },
  { n: 20,   ann: false, pre: "JL", ja: "亀有",    en: "Kameari",        code: "",     lat: 35.7664, lon: 139.8478, mel: null, tr: [] },
  { n: 21,   ann: false, pre: "JL", ja: "金町",    en: "Kanamachi",      code: "",     lat: 35.7690, lon: 139.8706, mel: null, tr: ["KSKM"] },
  { n: 6,    ann: false, ja: "松戸",    en: "Matsudo",        code: "MTD",  lat: 35.7843, lon: 139.9007, mel: null, tr: ["JL", "KSMT"] },
  { n: 23,   ann: false, pre: "JL", ja: "北松戸",   en: "Kita-matsudo",   code: "",     lat: 35.8008, lon: 139.9118, mel: null, tr: [] },
  { n: 24,   ann: false, pre: "JL", ja: "馬橋",    en: "Mabashi",        code: "",     lat: 35.8113, lon: 139.9172, mel: null, tr: ["RT"] },
  { n: 25,   ann: false, pre: "JL", ja: "新松戸",   en: "Shin-matsudo",   code: "",     lat: 35.8257, lon: 139.9213, mel: null, tr: ["JM", "RT"] },
  { n: 26,   ann: false, pre: "JL", ja: "北小金",   en: "Kita-kogane",    code: "",     lat: 35.8336, lon: 139.9318, mel: null, tr: [] },
  { n: 27,   ann: false, pre: "JL", ja: "南柏",    en: "Minami-kashiwa", code: "",     lat: 35.8448, lon: 139.9545, mel: null, tr: [] },
  { n: 7,    ann: false, ja: "柏",     en: "Kashiwa",        code: "KSW",  lat: 35.8622, lon: 139.9708, mel: null, tr: ["JL", "TD"] },
  { n: 29,   ann: false, pre: "JL", ja: "北柏",    en: "Kita-kashiwa",   code: "",     lat: 35.8756, lon: 139.9890, mel: null, tr: [] },
  { n: 8,    ann: false, ja: "我孫子",   en: "Abiko",          code: "",     lat: 35.8728, lon: 140.0108, mel: null, tr: ["JL", "JNR"] },
  { n: 9,    ann: false, ja: "天王台",   en: "Tennodai",       code: "",     lat: 35.8731, lon: 140.0414, mel: null, tr: ["JL"] },
  { n: 10,   ann: false, ja: "取手",    en: "Toride",         code: "",     lat: 35.8955, lon: 140.0631, mel: null, tr: ["JL", "KTD"] }
];
