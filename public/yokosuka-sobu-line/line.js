// 横須賀・総武快速線 (JO01 久里浜 → JO19 東京 → JO28 千葉), the through service in station-number order.
// Read by ../shared/app.js. Coordinates are approximate. Transfers follow rosen-zu.net's JO station list.
// Scope: Kurihama–Chiba (the JO-numbered stations). Through trains beyond Chiba (成田空港, 上総一ノ宮, 君津…) are not included.
window.LINE = {
  code: "JO", ja: "横須賀・総武快速線", key: "jo", loop: false, done: "全駅！",
  annNo: (s) => 29 - s.n,
  map: { type: "fit", even: 0.8, H: 1000, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 40, hLabel: 80, hGap: 30 }
};

// Display names for the departure-melody files in ../shared/melodies/.
window.MELODIES = {
  gotadelvient: "Gota del Vient", gotadelvientkyu: "Gota del Vient (旧更新Ver.)", watercrown: "Water Crown",
  kiginomezame: "木々の目覚め V1", komorebinosanpomichi: "木もれ日の散歩道", susukinokogen: "すすきの高原 V1",
  sf1043: "SF10-43", seseragikane: "せせらぎ (鐘強調Ver.)", ml24: "ML24", hidamariv1: "陽だまり V1",
  twilight: "twilight", bellb: "ベル B", rakurakutetsudoryoko: "楽々鉄道旅行", holidayv2: "ホリデイ V2", shr83: "JR-SHR8-3"
};

// `mel` = file in ../shared/melodies/ (without .mp3). From William's melody list (発車メロディ集 video): where a station
// has one tune per direction, the 東行 (toward Tokyo / Chiba, the order of this page) one is used; 品川 uses P15 ML24 and
// 東京 uses 地下2,3 twilight. 千葉 is not in the video, so it has no melody yet.
// Announcements: William's recording runs Chiba → Ofuna, "NN - X" is the announcement arriving at X, so NN = 29 - JO number.
// 久里浜–北鎌倉 and 千葉 have none (ann: false).
window.STATIONS = [
  { n: 1,  ja: "久里浜",     en: "Kurihama",        code: "",    lat: 35.2316, lon: 139.7020, side: "t", mel: "gotadelvient", ann: false, tr: ["KKK"] },
  { n: 2,  ja: "衣笠",       en: "Kinugasa",        code: "",    lat: 35.2617, lon: 139.6795, side: "t", mel: "gotadelvient", ann: false, tr: [] },
  { n: 3,  ja: "横須賀",     en: "Yokosuka",        code: "",    lat: 35.2838, lon: 139.6624, side: "t", mel: "gotadelvient", ann: false, tr: [] },
  { n: 4,  ja: "田浦",       en: "Taura",           code: "",    lat: 35.3075, lon: 139.6284, side: "t", mel: "watercrown", ann: false, tr: [] },
  { n: 5,  ja: "東逗子",     en: "Higashi-Zushi",   code: "",    lat: 35.3027, lon: 139.6012, side: "t", mel: "gotadelvient", ann: false, tr: [] },
  { n: 6,  ja: "逗子",       en: "Zushi",           code: "",    lat: 35.2967, lon: 139.5784, side: "t", mel: "gotadelvient", ann: false, tr: ["JS", "KKZ"] },
  { n: 7,  ja: "鎌倉",       en: "Kamakura",        code: "",    lat: 35.3190, lon: 139.5505, side: "t", mel: "kiginomezame", ann: false, tr: ["JS", "EN"] },
  { n: 8,  ja: "北鎌倉",     en: "Kita-Kamakura",   code: "",    lat: 35.3371, lon: 139.5462, side: "t", mel: "gotadelvient", ann: false, tr: ["JS"] },
  { n: 9,  ja: "大船",       en: "Ofuna",           code: "OFN", lat: 35.3540, lon: 139.5310, mel: "gotadelvientkyu", tr: ["JT", "JK", "JS", "SMR"] },
  { n: 10, ja: "戸塚",       en: "Totsuka",         code: "",    lat: 35.4010, lon: 139.5340, mel: "komorebinosanpomichi", tr: ["JT", "JS", "YB"] },
  { n: 11, ja: "東戸塚",     en: "Higashi-Totsuka", code: "",    lat: 35.4245, lon: 139.5598, mel: "gotadelvient", tr: ["JS"] },
  { n: 12, ja: "保土ケ谷",   en: "Hodogaya",        code: "",    lat: 35.4469, lon: 139.5975, mel: "gotadelvient", tr: ["JS"] },
  { n: 13, ja: "横浜",       en: "Yokohama",        code: "YHM", lat: 35.4660, lon: 139.6223, mel: "gotadelvient", tr: ["JT", "JK", "JH", "JS", "TY", "KK", "SO", "MM", "YB"] },
  { n: 14, ja: "新川崎",     en: "Shin-Kawasaki",   code: "",    lat: 35.5455, lon: 139.6685, mel: "susukinokogen", tr: ["JS"] },
  { n: 15, ja: "武蔵小杉",   en: "Musashi-Kosugi",  code: "",    lat: 35.5763, lon: 139.6610, mel: "sf1043", tr: ["JN", "JS", "TY", "MG"] },
  { n: 16, ja: "西大井",     en: "Nishi-Oi",        code: "",    lat: 35.6018, lon: 139.7217, mel: "seseragikane", tr: ["JS"] },
  { n: 17, ja: "品川",       en: "Shinagawa",       code: "SGW", lat: 35.6285, lon: 139.7387, mel: "ml24", tr: ["SKT", "JY", "JK", "JT", "JJ", "KK"] },
  { n: 18, ja: "新橋",       en: "Shimbashi",       code: "SMB", lat: 35.6663, lon: 139.7583, mel: "hidamariv1", tr: ["JY", "JK", "JT", "JJ", "G", "A", "U"] },
  { n: 19, ja: "東京",       en: "Tokyo",           code: "TYO", lat: 35.6812, lon: 139.7671, mel: "twilight", tr: ["SKT", "SKH", "SKJ", "SKR", "SKY", "SKA", "JY", "JK", "JT", "JC", "JU", "JJ", "JE", "M"] },
  { n: 20, ja: "新日本橋",   en: "Shin-Nihombashi", code: "",    lat: 35.6890, lon: 139.7735, mel: "bellb", tr: ["G", "Z"] },
  { n: 21, ja: "馬喰町",     en: "Bakurocho",       code: "",    lat: 35.6938, lon: 139.7826, mel: "bellb", tr: ["A", "S"] },
  { n: 22, ja: "錦糸町",     en: "Kinshicho",       code: "KNC", lat: 35.6967, lon: 139.8145, mel: "gotadelvient", tr: ["JB", "Z"] },
  { n: 23, ja: "新小岩",     en: "Shin-Koiwa",      code: "",    lat: 35.7168, lon: 139.8580, side: "b", mel: "gotadelvient", tr: ["JB"] },
  { n: 24, ja: "市川",       en: "Ichikawa",        code: "",    lat: 35.7290, lon: 139.9087, side: "b", mel: "rakurakutetsudoryoko", tr: ["JB"] },
  { n: 25, ja: "船橋",       en: "Funabashi",       code: "FNB", lat: 35.7020, lon: 139.9852, side: "b", mel: "holidayv2", tr: ["JB", "TD", "KS"] },
  { n: 26, ja: "津田沼",     en: "Tsudanuma",       code: "TDN", lat: 35.6912, lon: 140.0207, side: "b", mel: "holidayv2", tr: ["JB", "KS"] },
  { n: 27, ja: "稲毛",       en: "Inage",           code: "",    lat: 35.6374, lon: 140.0925, side: "b", mel: "shr83", tr: ["JB"] },
  { n: 28, ja: "千葉",       en: "Chiba",           code: "CHB", lat: 35.6130, lon: 140.1130, side: "b", mel: null, ann: false, tr: ["JB", "UC", "KSCB", "CM"], thru: ["UC"] }
];
