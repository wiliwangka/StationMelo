// JR 高崎線 東京 → 大宮 → 高崎, through from 東京 on the 上野東京ライン. Read by ../shared/app.js.
// Coordinates are approximate. JU numbers stop at 大宮 (JU01 東京 – JU07 大宮, shared with the 宇都宮線, which has its
// own page ../utsunomiya-line/ and shows as a chip at 大宮); stations beyond have none (`n: null`).
window.LINE = {
  code: "JU", ja: "高崎線", key: "jtk", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.85, H: 1000, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 30 }
};

// Display names for the melody files in ../audio/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "../audio/announcements/takasaki-line/NN - <en>.mp3", NN = position in riding order (01 東京 … 25 高崎).
window.STATIONS = [
  { n: 1,    ann: false, ja: "東京",        en: "Tokyo",               code: "TYO",  lat: 35.6812, lon: 139.7671, mel: null, tr: ["SKT", "SKH", "SKJ", "SKR", "SKY", "SKA", "JY", "JK", "JC", "JT", "JO", "JE", "M"], thru: ["JT"] },
  { n: 2,    ann: false, ja: "上野",        en: "Ueno",                code: "UEN",  lat: 35.7138, lon: 139.7773, mel: null, tr: ["SKH", "SKJ", "SKR", "SKY", "SKA", "JY", "JK", "JJ", "G", "H", "KS"] },
  { n: 3,    ann: false, ja: "尾久",        en: "Oku",                 code: "",     lat: 35.7470, lon: 139.7537, mel: null, tr: [] },
  { n: 4,    ann: false, ja: "赤羽",        en: "Akabane",             code: "ABN",  lat: 35.7779, lon: 139.7209, mel: null, tr: ["JK", "JA", "JS"] },
  { n: 5,    ann: false, ja: "浦和",        en: "Urawa",               code: "URW",  lat: 35.8585, lon: 139.6572, mel: null, tr: ["JK", "JS"] },
  { n: 6,    ann: false, ja: "さいたま新都心",   en: "Saitama-shintoshin",  code: "",     lat: 35.8935, lon: 139.6331, mel: null, tr: ["JK"] },
  { n: 7,    ann: false, ja: "大宮",        en: "Omiya",               code: "OMY",  lat: 35.9064, lon: 139.6237, mel: null, tr: ["SKH", "SKJ", "SKR", "SKY", "SKA", "JU", "JK", "JA", "JS", "KWG", "TD", "NS"] },
  { n: null, ann: false, ja: "宮原",        en: "Miyahara",            code: "",     lat: 35.9367, lon: 139.6077, mel: null, tr: [] },
  { n: null, ann: false, ja: "上尾",        en: "Ageo",                code: "",     lat: 35.9772, lon: 139.5925, mel: null, tr: [] },
  { n: null, ann: false, ja: "北上尾",       en: "Kita-ageo",           code: "",     lat: 35.9980, lon: 139.5776, mel: null, tr: [] },
  { n: null, ann: false, ja: "桶川",        en: "Okegawa",             code: "",     lat: 36.0047, lon: 139.5583, mel: null, tr: [] },
  { n: null, ann: false, ja: "北本",        en: "Kitamoto",            code: "",     lat: 36.0270, lon: 139.5300, mel: null, tr: [] },
  { n: null, ann: false, ja: "鴻巣",        en: "Konosu",              code: "",     lat: 36.0603, lon: 139.5197, mel: null, tr: [] },
  { n: null, ann: false, ja: "北鴻巣",       en: "Kita-konosu",         code: "",     lat: 36.0917, lon: 139.4892, mel: null, tr: [] },
  { n: null, ann: false, ja: "吹上",        en: "Fukiage",             code: "",     lat: 36.1028, lon: 139.4545, mel: null, tr: [] },
  { n: null, ann: false, ja: "行田",        en: "Gyoda",               code: "",     lat: 36.1200, lon: 139.4230, mel: null, tr: [] },
  { n: null, ann: false, ja: "熊谷",        en: "Kumagaya",            code: "",     lat: 36.1393, lon: 139.3898, mel: null, tr: ["SKJ", "SKR", "CHC"] },
  { n: null, ann: false, ja: "籠原",        en: "Kagohara",            code: "",     lat: 36.1645, lon: 139.3324, mel: null, tr: [] },
  { n: null, ann: false, ja: "深谷",        en: "Fukaya",              code: "",     lat: 36.1923, lon: 139.2812, mel: null, tr: [] },
  { n: null, ann: false, ja: "岡部",        en: "Okabe",               code: "",     lat: 36.2091, lon: 139.2350, mel: null, tr: [] },
  { n: null, ann: false, ja: "本庄",        en: "Honjo",               code: "",     lat: 36.2367, lon: 139.1859, mel: null, tr: [] },
  { n: null, ann: false, ja: "神保原",       en: "Jimbohara",           code: "",     lat: 36.2564, lon: 139.1404, mel: null, tr: [] },
  { n: null, ann: false, ja: "新町",        en: "Shimmachi",           code: "",     lat: 36.2753, lon: 139.0981, mel: null, tr: [] },
  { n: null, ann: false, ja: "倉賀野",       en: "Kuragano",            code: "",     lat: 36.3025, lon: 139.0491, mel: null, tr: ["HC"] },
  { n: null, ann: false, ja: "高崎",        en: "Takasaki",            code: "TKS",  lat: 36.3229, lon: 139.0127, mel: null, tr: ["SKJ", "SKR", "JOL", "SNE", "RML", "HC", "JSD"] }
];
