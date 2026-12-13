// JR 高崎線 東京 → 大宮 → 高崎, through from 東京 on the 上野東京ライン. Read by ../shared/app.js.
// Coordinates are approximate. JU numbers stop at 大宮 (JU01 東京 – JU07 大宮, shared with the 宇都宮線, which has its
// own page ../utsunomiya-line/ and shows as a chip at 大宮); stations beyond have none (`n: null`).
window.LINE = {
  code: "JU", ja: "高崎線", key: "jtk", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.85, H: 1000, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 30 }
};

// Display names for the melody files in ../audio/melodies/.
window.MELODIES = {
  ikst02101: "JRE-IKST-021-01",
  ikst01301: "JRE-IKST-013-01",
  ikst02102: "JRE-IKST-021-02",
  kogen: "高原",
  "ikst02101-d734": "JRE-IKST-021-01 (微低)",
  "ikst02102-95d7": "JRE-IKST-021-02 (微低)",
  ikst00801: "JRE-IKST-008-01",
  ikst00901: "JRE-IKST-009-01",
  ikst00902: "JRE-IKST-009-02",
  "mel-49ac4f8b": "上尾市歌 B",
  "mel-0da6d6a3": "上尾市歌 A",
  "hands-e81e34": "HANDS〜大きな手から、小さな手へ〜 C",
  "mel-8936a157": "夢伝説",
  "mel-18dabdba": "熊谷市歌 B",
  "mel-2fc23d95": "熊谷市歌 A",
  "mel-1e4a46de": "おねぎのマーチ",
  ikst02602: "JRE-IKST-026-02",
};

// Announcements: William's final audio folder (2026-12-12), one for every station.
// Melodies: from the same folder (ekimero.com station recordings, or YouTube cuts where ekimero has none); `mel` plays riding ▶, `back` riding ◀.
// Announcements: "../audio/announcements/takasaki-line/NN - <en>.mp3", NN = position in riding order (01 東京 … 25 高崎).
// Melodies (2026-12-13): William's departure-melody folder. `mel` is the tune heard riding ▶, `back` riding ◀ (where the two differ).
Object.assign(window.MELODIES, {
  "jj-9f4b1e": "線路の彼方",
  "jtk-a7142c": "あざみ野 V2"
});
window.STATIONS = [
  { n: 1,    ja: "東京",        en: "Tokyo",               code: "TYO",  lat: 35.6812, lon: 139.7671, mel: "ikst02101", back: "ikst01301", tr: ["SKT", "SKH", "SKJ", "SKR", "SKY", "SKA", "JY", "JK", "JC", "JT", "JO", "JE", "M"], thru: ["JT"] },
  { n: 2,    ja: "上野",        en: "Ueno",                code: "UEN",  lat: 35.7138, lon: 139.7773, mel: "ikst02101", back: "ikst02102", tr: ["SKH", "SKJ", "SKR", "SKY", "SKA", "JY", "JK", "JJ", "G", "H", "KS"] },
  { n: 3,    ja: "尾久",        en: "Oku",                 code: "",     lat: 35.7470, lon: 139.7537, mel: "jj-9f4b1e", back: "jtk-a7142c", tr: [] },
  { n: 4,    ja: "赤羽",        en: "Akabane",             code: "ABN",  lat: 35.7779, lon: 139.7209, mel: "kogen", tr: ["JK", "JA", "JS"] },
  { n: 5,    ja: "浦和",        en: "Urawa",               code: "URW",  lat: 35.8585, lon: 139.6572, mel: "ikst02101-d734", back: "ikst02102-95d7", tr: ["JK", "JS"] },
  { n: 6,    ja: "さいたま新都心",   en: "Saitama-shintoshin",  code: "",     lat: 35.8935, lon: 139.6331, mel: "ikst02101", back: "ikst02102", tr: ["JK"] },
  { n: 7,    ja: "大宮",        en: "Omiya",               code: "OMY",  lat: 35.9064, lon: 139.6237, mel: "ikst00801", back: "ikst00901", tr: ["SKH", "SKJ", "SKR", "SKY", "SKA", "JU", "JK", "JA", "JS", "KWG", "TD", "NS"] },
  { n: null, ja: "宮原",        en: "Miyahara",            code: "",     lat: 35.9367, lon: 139.6077, mel: "ikst00902", back: "ikst00901", tr: [] },
  { n: null, ja: "上尾",        en: "Ageo",                code: "",     lat: 35.9772, lon: 139.5925, mel: "mel-49ac4f8b", tr: [] },
  { n: null, ja: "北上尾",       en: "Kita-ageo",           code: "",     lat: 35.9980, lon: 139.5776, mel: "mel-0da6d6a3", tr: [] },
  { n: null, ja: "桶川",        en: "Okegawa",             code: "",     lat: 36.0047, lon: 139.5583, mel: "ikst00902", back: "ikst00901", tr: [] },
  { n: null, ja: "北本",        en: "Kitamoto",            code: "",     lat: 36.0270, lon: 139.5300, mel: "ikst00902", back: "ikst00901", tr: [] },
  { n: null, ja: "鴻巣",        en: "Konosu",              code: "",     lat: 36.0603, lon: 139.5197, mel: "hands-e81e34", tr: [] },
  { n: null, ja: "北鴻巣",       en: "Kita-konosu",         code: "",     lat: 36.0917, lon: 139.4892, mel: null, tr: [] },
  { n: null, ja: "吹上",        en: "Fukiage",             code: "",     lat: 36.1028, lon: 139.4545, mel: null, tr: [] },
  { n: null, ja: "行田",        en: "Gyoda",               code: "",     lat: 36.1200, lon: 139.4230, mel: "mel-8936a157", tr: [] },
  { n: null, ja: "熊谷",        en: "Kumagaya",            code: "",     lat: 36.1393, lon: 139.3898, mel: "mel-18dabdba", tr: ["SKJ", "SKR", "CHC"] },
  { n: null, ja: "籠原",        en: "Kagohara",            code: "",     lat: 36.1645, lon: 139.3324, mel: "mel-2fc23d95", tr: [] },
  { n: null, ja: "深谷",        en: "Fukaya",              code: "",     lat: 36.1923, lon: 139.2812, mel: "mel-1e4a46de", tr: [] },
  { n: null, ja: "岡部",        en: "Okabe",               code: "",     lat: 36.2091, lon: 139.2350, mel: "ikst00902", back: "ikst00901", tr: [] },
  { n: null, ja: "本庄",        en: "Honjo",               code: "",     lat: 36.2367, lon: 139.1859, mel: "ikst00902", back: "ikst00901", tr: [] },
  { n: null, ja: "神保原",       en: "Jimbohara",           code: "",     lat: 36.2564, lon: 139.1404, mel: "ikst00902", back: "ikst00901", tr: [] },
  { n: null, ja: "新町",        en: "Shimmachi",           code: "",     lat: 36.2753, lon: 139.0981, mel: "ikst00902", back: "ikst00901", tr: [] },
  { n: null, ja: "倉賀野",       en: "Kuragano",            code: "",     lat: 36.3025, lon: 139.0491, mel: "ikst00902", back: "ikst00901", tr: ["HC"] },
  { n: null, ja: "高崎",        en: "Takasaki",            code: "TKS",  lat: 36.3229, lon: 139.0127, mel: "ikst02602", tr: ["SKJ", "SKR", "JOL", "SNE", "RML", "HC", "JSD"] }
];
