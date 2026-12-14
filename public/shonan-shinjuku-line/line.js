// JR 湘南新宿ライン JS24 大宮 → JS09 大船 (南行 order), then the 横須賀線 branch JS08 北鎌倉 – JS06 逗子.
// Read by ../shared/app.js. Coordinates are approximate. Station numbers and transfers follow JR East's JS numbering
// (JS24 大宮 – JS06 逗子) and rosen-zu.net's JS station list (2025-06).
// Only JS-numbered stations are on the page: the 東海道線 stations past 大船 (JT08 藤沢 – JT16 小田原), where
// trains run on as 東海道線, are not; 大船 draws a dotted 東海道線 line instead (`thru`). The 横須賀線 branch
// (JS08 北鎌倉 – JS06 逗子) comes last, `from: 15` joining it to 大船, so the map draws a "Y".
window.LINE = {
  code: "JS", ja: "湘南新宿ライン", key: "js", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", rot: 30, even: 0.8, H: 1000, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 30 }
};

// Display names for the departure-melody files in ../audio/melodies/ (all already on the site, see below).
window.MELODIES = {
  seseragikane: "せせらぎ (鐘強調Ver.)", sf1043: "SF10-43", susukinokogen: "すすきの高原 V1", gotadelvient: "Gota del Vient",
  komorebinosanpomichi: "木もれ日の散歩道", gotadelvientkyu: "Gota del Vient (旧更新Ver.)", kiginomezame: "木々の目覚め V1",
  ikst01802: "JRE-IKST-018-02",
  ikst01801: "JRE-IKST-018-01",
  "ikst01802-30ec": "JRE-IKST-018-02 (微低)",
  "ikst01801-363b": "JRE-IKST-018-01 (微低)",
  "mel-9b914883": "俺たちの明日",
  "mel-b5467120": "今宵の月のように",
  ikst00601: "JRE-IKST-006-01 (都会の街並み 南行)",
  ikst00602: "JRE-IKST-006-02 (都会の街並み 北行)",
  "mel-4a7d3665": "第三の男 H",
  "mel-01007350": "第三の男 G",
};

// Melodies: there is no 湘南新宿ライン recording yet. Where its trains leave from a platform another page already
// covers, that page's tune is reused: 西大井–大船 and 北鎌倉–逗子 share the 横須賀線 platforms (William's recordings on
// the 横須賀・総武快速線 page). 大宮–大崎 have no melody yet (the 埼京線 / 宇都宮線 pages have none either).
// Announcements: William's final audio folder (2026-12-12): "../audio/announcements/shonan-shinjuku-line/NN - <en>.mp3", NN = position in this
// list (01 大宮 … 16 大船, 17 北鎌倉 … 19 逗子).
window.STATIONS = [
  { n: 24, ja: "大宮",     en: "Omiya",           code: "OMY", lat: 35.9064, lon: 139.6237, mel: "ikst01802", back: "ikst01801", tr: ["SKH", "SKJ", "SKR", "SKY", "SKA", "JK", "JU", "JTK", "JA", "KWG", "TD", "NS"], thru: ["JU", "JTK"] },
  { n: 23, ja: "浦和",     en: "Urawa",           code: "URW", lat: 35.8585, lon: 139.6572, mel: "ikst01802-30ec", back: "ikst01801-363b", tr: ["JK", "JU", "JTK"] },
  { n: 22, ja: "赤羽",     en: "Akabane",         code: "ABN", lat: 35.7779, lon: 139.7209, mel: "mel-9b914883", back: "mel-b5467120", tr: ["JK", "JU", "JTK", "JA"] },
  { n: 21, ja: "池袋",     en: "Ikebukuro",       code: "IKB", lat: 35.7295, lon: 139.7109, mel: "ikst01802", back: "ikst01801", tr: ["JY", "JA", "TJ", "SI", "M", "Y", "F"] },
  { n: 20, ja: "新宿",     en: "Shinjuku",        code: "SJK", lat: 35.6896, lon: 139.7006, mel: "ikst00601", back: "ikst00602", tr: ["JY", "JC", "JB", "JA", "OH", "KO", "M", "S", "E"] },
  { n: 19, ja: "渋谷",     en: "Shibuya",         code: "SBY", lat: 35.6580, lon: 139.7016, mel: "ikst00601", back: "ikst00602", tr: ["JY", "JA", "G", "Z", "F", "TY", "DT", "IN"] },
  { n: 18, ja: "恵比寿",   en: "Ebisu",           code: "EBS", lat: 35.6467, lon: 139.7101, mel: "mel-4a7d3665", back: "mel-01007350", tr: ["JY", "JA", "H"] },
  { n: 17, ja: "大崎",     en: "Osaki",           code: "OSK", lat: 35.6197, lon: 139.7286, mel: "ikst01802", back: "ikst01801", tr: ["JY", "JA", "R"] },
  { n: 16, ja: "西大井",   en: "Nishi-Oi",        code: "",    lat: 35.6018, lon: 139.7217, mel: "seseragikane", tr: ["JO"] },
  { n: 15, ja: "武蔵小杉", en: "Musashi-Kosugi",  code: "",    lat: 35.5763, lon: 139.6596, mel: "sf1043", tr: ["JO", "JN", "TY", "MG"] },
  { n: 14, ja: "新川崎",   en: "Shin-Kawasaki",   code: "",    lat: 35.5455, lon: 139.6685, mel: "susukinokogen", tr: ["JO"] },
  { n: 13, ja: "横浜",     en: "Yokohama",        code: "YHM", lat: 35.4660, lon: 139.6223, mel: "gotadelvient", tr: ["JT", "JO", "JK", "JH", "TY", "KK", "SO", "MM", "YB"] },
  { n: 12, ja: "保土ケ谷", en: "Hodogaya",        code: "",    lat: 35.4469, lon: 139.5975, mel: "gotadelvient", tr: ["JO"] },
  { n: 11, ja: "東戸塚",   en: "Higashi-Totsuka", code: "",    lat: 35.4245, lon: 139.5598, mel: "gotadelvient", tr: ["JO"] },
  { n: 10, ja: "戸塚",     en: "Totsuka",         code: "TTK", lat: 35.4010, lon: 139.5340, mel: "komorebinosanpomichi", tr: ["JT", "JO", "YB"] },
  { n: 9,  ja: "大船",     en: "Ofuna",           code: "OFN", lat: 35.3540, lon: 139.5310, mel: "gotadelvientkyu", tr: ["JT", "JO", "JK", "SMR"], thru: ["JT"] },
  { n: 8,  from: 15, leg: "横須賀線", ja: "北鎌倉", en: "Kita-Kamakura", code: "", lat: 35.3371, lon: 139.5462, mel: "gotadelvient", tr: ["JO"] },
  { n: 7,  ja: "鎌倉",     en: "Kamakura",        code: "",    lat: 35.3190, lon: 139.5505, mel: "kiginomezame", tr: ["JO", "EN"] },
  { n: 6,  ja: "逗子",     en: "Zushi",           code: "",    lat: 35.2967, lon: 139.5784, mel: "gotadelvient", tr: ["JO", "KKZ"] }
];
