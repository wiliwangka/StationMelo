// 東海道線 (JT01 東京 → JT21 熱海, the JR East section), 下り order. Read by ../shared/app.js.
// Coordinates are approximate. Station codes and transfers are a first draft: please check.
window.LINE = {
  code: "JT", ja: "東海道線", key: "jt", loop: false, done: "全駅！",
  annNo: (s) => 22 - s.n, // William's recording runs 上り (Atami → Tokyo): "NN - X" is the announcement arriving at X
  map: { type: "fit", H: 826, padT: 40, padB: 60, padX: 150, side: "r", hW: 500, hPadX: 58, hLabel: 80, hAngle: 45, hGap: 16 }
};

// Display names for the departure-melody files in ../audio/melodies/.
window.MELODIES = {
  "jt-298d26": "チャイム3B1",
  "jt-05a310": "チャイム3B5",
  dreampark: "ドリーム・パーク", harukaze: "春風", tetsudoshoka: "鉄道唱歌", uewomuite1: "上を向いて歩こう Ver.1",
  sh23: "JR-SH2-3", cieloestrellado: "Cielo Estrellado", gotadelvient: "Gota del Vient", humptydumpty: "Humpty Dumpty",
  hamabenouta1: "浜辺の歌 Ver.1", kibounowadachia: "希望の轍 Ver.A", tanabatav1: "たなばたさま Ver.1",
  watercrown: "Water Crown", oborozukiyoa: "朧月夜 Ver.A", osarunokagoya1: "お猿のかごや Ver.1", sh53: "JR-SH5-3"
};

// `mel` = file in ../audio/melodies/ (without .mp3), `old` = the former melody where it differs.
// Melodies: William's recordings (MIDI recreations of the older set) checked against takumick.com/tokaido-melody
// and ekimero.com. 藤沢 (藤沢市歌) and 国府津 (みかんの花咲く丘) have newer local tunes we don't have yet,
// so they play their former melody for now.
// Announcements: "../audio/announcements/tokaido-line/NN - <en>.mp3", numbered 上り (see annNo); 熱海 has none (the recording starts there).
// Melodies (2026-12-13): William's departure-melody folder. `mel` is the tune heard riding ▶, `back` riding ◀ (where the two differ).
Object.assign(window.MELODIES, {
  "jt-aeab86": "JRE-IKST-021-08",
  "jt-62806f": "JRE-IKST-021-10",
  "jt-454aae": "みかんの花咲く丘 V1",
  "jt-b90712": "みかんの花咲く丘 V4"
});
window.STATIONS = [
  { n: 1,  ja: "東京",   en: "Tokyo",      code: "TYO", lat: 35.6812, lon: 139.7671, side: "l", mel: "dreampark",            tr: ["SKT", "SKH", "SKJ", "SKR", "SKY", "SKA", "JY", "JK", "JC", "JO", "JE", "JU", "JTK", "M"], thru: ["JU", "JTK", "JJ"] },
  { n: 2,  ja: "新橋",   en: "Shimbashi",  code: "SMB", lat: 35.6663, lon: 139.7583, mel: "harukaze",            tr: ["JY", "JK", "JO", "G", "A", "U"] },
  { n: 3,  ja: "品川",   en: "Shinagawa",  code: "SGW", lat: 35.6285, lon: 139.7387, mel: "tetsudoshoka", tr: ["SKT", "JY", "JK", "JO", "KK"] },
  { n: 4,  ja: "川崎",   en: "Kawasaki",   code: "KWS", lat: 35.5311, lon: 139.6970, mel: "uewomuite1",            tr: ["JK", "JN", "KK"] },
  { n: 5,  ja: "横浜",   en: "Yokohama",   code: "YHM", lat: 35.4658, lon: 139.6223, mel: "sh23",          tr: ["JK", "JO", "JH", "JS", "TY", "MM", "KK", "SO", "YB"] },
  { n: 6,  ja: "戸塚",   en: "Totsuka",    code: "TTK", lat: 35.4011, lon: 139.5343, mel: "cieloestrellado",  tr: ["JO", "JS", "YB"] },
  { n: 7,  ja: "大船",   en: "Ofuna",      code: "OFN", lat: 35.3540, lon: 139.5313, mel: "gotadelvient",  tr: ["JO", "JS", "JK", "SMR"] },
  { n: 8,  ja: "藤沢",   en: "Fujisawa",   code: "FJS", lat: 35.3388, lon: 139.4876, mel: "jt-aeab86", back: "jt-62806f", old: "jt-05a310", oldBack: "jt-298d26",            tr: ["OE", "EN"] },
  { n: 9,  ja: "辻堂",   en: "Tsujido",    code: "",    lat: 35.3364, lon: 139.4469, mel: "hamabenouta1",            tr: [] },
  { n: 10, ja: "茅ケ崎", en: "Chigasaki",  code: "",    lat: 35.3305, lon: 139.4068, mel: "kibounowadachia",            tr: ["SG"] },
  { n: 11, ja: "平塚",   en: "Hiratsuka",  code: "HRT", lat: 35.3280, lon: 139.3497, mel: "tanabatav1",            tr: [] },
  { n: 12, ja: "大磯",   en: "Oiso",       code: "",    lat: 35.3093, lon: 139.3125, mel: "watercrown",    tr: [] },
  { n: 13, ja: "二宮",   en: "Ninomiya",   code: "",    lat: 35.2993, lon: 139.2556, mel: "oborozukiyoa",            tr: [] },
  { n: 14, ja: "国府津", en: "Kozu",       code: "",    lat: 35.2777, lon: 139.2131, mel: "jt-454aae", back: "jt-b90712", old: "cieloestrellado",            tr: ["CB"] },
  { n: 15, ja: "鴨宮",   en: "Kamonomiya", code: "",    lat: 35.2696, lon: 139.1786, side: "l", mel: "watercrown",    tr: [] },
  { n: 16, ja: "小田原", en: "Odawara",    code: "ODW", lat: 35.2564, lon: 139.1551, mel: "osarunokagoya1",            tr: ["SKT", "OH", "HT", "ID"] },
  { n: 17, ja: "早川",   en: "Hayakawa",   code: "",    lat: 35.2370, lon: 139.1427, mel: "gotadelvient",  tr: [] },
  { n: 18, ja: "根府川", en: "Nebukawa",   code: "",    lat: 35.1990, lon: 139.1376, mel: "watercrown",    tr: [] },
  { n: 19, ja: "真鶴",   en: "Manazuru",   code: "",    lat: 35.1574, lon: 139.1333, mel: "watercrown",    tr: [] },
  { n: 20, ja: "湯河原", en: "Yugawara",   code: "",    lat: 35.1460, lon: 139.1083, side: "l", mel: "watercrown",    tr: [] },
  { n: 21, ja: "熱海",   en: "Atami",      code: "ATM", lat: 35.1037, lon: 139.0778, mel: "sh53", tr: ["SKT", "IT", "CA"], thru: ["IT"] }
];
