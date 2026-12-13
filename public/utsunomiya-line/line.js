// JR 宇都宮線 (東北本線) 東京 → 宇都宮, through from 東京 on the 上野東京ライン. Read by ../shared/app.js.
// Coordinates are approximate. JU numbers stop at 大宮 (JU01 東京 – JU07 大宮, shared with the 高崎線, which has its
// own page ../takasaki-line/ and shows as a chip at 大宮); stations beyond have none (`n: null`).
window.LINE = {
  code: "JU", ja: "宇都宮線", key: "ju", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.85, rot: -173, H: 1000, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 30 }
};

// Display names for the melody files in ../audio/melodies/.
window.MELODIES = {
  ikst02101: "JRE-IKST-021-01",
  ikst01301: "JRE-IKST-013-01",
  ikst02102: "JRE-IKST-021-02",
  kogen: "高原",
  "ikst02101-d734": "JRE-IKST-021-01 (微低)",
  "ikst02102-95d7": "JRE-IKST-021-02 (微低)",
  ikst01802: "JRE-IKST-018-02",
  "ikst02101-b19b": "JRE-IKST-021-01 (微低エコー強調)",
  "ikst02102-a4c2": "JRE-IKST-021-02 (微低エコー強調)",
  "mel-efc8ac98": "雅楽谷の森〜蓮田のタカラ〜 A",
  "mel-9224729c": "雅楽谷の森〜蓮田のタカラ〜 B",
  ikst02104: "JRE-IKST-021-04",
  ikst02112: "JRE-IKST-021-12",
  ikst02105: "JRE-IKST-021-05",
  "mel-5bdfd65a": "カリフォルニア・シャワー 上りver",
};

// Announcements: William's final audio folder (2026-12-12), one for every station.
// Melodies: from the same folder (ekimero.com station recordings, or YouTube cuts where ekimero has none); `mel` plays riding ▶, `back` riding ◀.
// Announcements: "../audio/announcements/utsunomiya-line/NN - <en>.mp3", NN = position in riding order (01 東京 … 24 宇都宮).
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
  { n: 7,    ja: "大宮",        en: "Omiya",               code: "OMY",  lat: 35.9064, lon: 139.6237, mel: "ikst02101", back: "ikst01802", tr: ["SKH", "SKJ", "SKR", "SKY", "SKA", "JTK", "JK", "JA", "JS", "KWG", "TD", "NS"] },
  { n: null, ja: "土呂",        en: "Toro",                code: "",     lat: 35.9334, lon: 139.6280, mel: "ikst02101-b19b", back: "ikst02102-a4c2", tr: [] },
  { n: null, ja: "東大宮",       en: "Higashi-omiya",       code: "",     lat: 35.9535, lon: 139.6375, mel: "ikst02101", back: "ikst02102", tr: [] },
  { n: null, ja: "蓮田",        en: "Hasuda",              code: "",     lat: 35.9837, lon: 139.6525, mel: "mel-efc8ac98", back: "mel-9224729c", tr: [] },
  { n: null, ja: "白岡",        en: "Shiraoka",            code: "",     lat: 36.0193, lon: 139.6672, mel: "ikst02101", back: "ikst02104", tr: [] },
  { n: null, ja: "新白岡",       en: "Shin-shiraoka",       code: "",     lat: 36.0410, lon: 139.6733, mel: "ikst02101", back: "ikst02102", tr: [] },
  { n: null, ja: "久喜",        en: "Kuki",                code: "",     lat: 36.0656, lon: 139.6770, mel: "ikst02101-d734", back: "ikst02102-95d7", tr: ["TSK"] },
  { n: null, ja: "東鷲宮",       en: "Higashi-washinomiya", code: "",     lat: 36.0939, lon: 139.6737, mel: "ikst02101", back: "ikst02102", tr: [] },
  { n: null, ja: "栗橋",        en: "Kurihashi",           code: "",     lat: 36.1373, lon: 139.6996, mel: "ikst02101", back: "ikst02102", tr: ["TN"] },
  { n: null, ja: "古河",        en: "Koga",                code: "",     lat: 36.1925, lon: 139.7069, mel: "ikst02112", tr: [] },
  { n: null, ja: "野木",        en: "Nogi",                code: "",     lat: 36.2299, lon: 139.7343, mel: "ikst02101-b19b", back: "ikst02102-a4c2", tr: [] },
  { n: null, ja: "間々田",       en: "Mamada",              code: "",     lat: 36.2697, lon: 139.7591, mel: "ikst02101-b19b", back: "ikst02102-a4c2", tr: [] },
  { n: null, ja: "小山",        en: "Oyama",               code: "OYM",  lat: 36.3132, lon: 139.8063, mel: "ikst02105", back: "ikst02102", tr: ["SKH", "MTL", "RML"] },
  { n: null, ja: "小金井",       en: "Koganei",             code: "",     lat: 36.3687, lon: 139.8572, mel: "ikst02101", back: "ikst02102", tr: [] },
  { n: null, ja: "自治医大",      en: "Jichi-idai",          code: "",     lat: 36.3965, lon: 139.8673, mel: "ikst02101", back: "ikst02102", tr: [] },
  { n: null, ja: "石橋",        en: "Ishibashi",           code: "",     lat: 36.4384, lon: 139.8697, mel: "ikst02101", back: "ikst02102", tr: [] },
  { n: null, ja: "雀宮",        en: "Suzumenomiya",        code: "",     lat: 36.4980, lon: 139.8786, mel: "ikst02101-d734", back: "ikst02102-95d7", tr: [] },
  { n: null, ja: "宇都宮",       en: "Utsunomiya",          code: "UTM",  lat: 36.5590, lon: 139.8984, mel: "mel-5bdfd65a", tr: ["SKH", "SKY", "NKL", "THL", "ULR"] }
];
