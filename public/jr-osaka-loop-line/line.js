// JR大阪環状線 JR-O01 大阪 → JR-O19 福島 (外回り / clockwise order). Read by ../shared/app.js. Coordinates are approximate.
// Transfers list the lines JR West's station pages give, plus the subway and private stations joined to them
// (大阪 ↔ 梅田, 天満 ↔ 扇町, 鶴橋, 天王寺 ↔ 大阪阿部野橋, 新今宮 ↔ 動物園前, 野田 ↔ 玉川, 福島 ↔ 新福島).
// Transfer keys are in ../shared/lines.js (the Kansai block at the end).
window.LINE = {
  code: "O", ja: "大阪環状線", key: "jwo", loop: true, done: "一周！",
  map: { type: "geo", K: 5900, lon0: 135.4618, lat1: 34.7058, padL: 128, padT: 64, W: 600, H: 500 }
};

// Display names for melody files in ../audio/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "../audio/announcements/jr-osaka-loop-line/NN - <en>.mp3", NN = O number (01 大阪 … 19 福島).
window.STATIONS = [
  { n: 1,  ann: false, ja: "大阪",        en: "Osaka",          code: "", lat: 34.7025, lon: 135.4959, side: "t", mel: null, tr: ["JWA", "JWG", "JWF", "JWH", "OMM", "OMTN", "OMYB", "HKKB", "HKT", "HKK", "HSM"] },
  { n: 2,  ann: false, ja: "天満",        en: "Temma",          code: "", lat: 34.7048, lon: 135.5124, side: "t", mel: null, tr: ["OMSK"] },
  { n: 3,  ann: false, ja: "桜ノ宮",      en: "Sakuranomiya",   code: "", lat: 34.7058, lon: 135.5235, side: "t", mel: null, tr: [] },
  { n: 4,  ann: false, ja: "京橋",        en: "Kyobashi",       code: "", lat: 34.6967, lon: 135.5340, mel: null, tr: ["JWH", "KHL", "OMNG"] },
  { n: 5,  ann: false, ja: "大阪城公園",  en: "Osakajokoen",    code: "", lat: 34.6878, lon: 135.5345, mel: null, tr: [] },
  { n: 6,  ann: false, ja: "森ノ宮",      en: "Morinomiya",     code: "", lat: 34.6810, lon: 135.5338, mel: null, tr: ["OMCH", "OMNG"] },
  { n: 7,  ann: false, ja: "玉造",        en: "Tamatsukuri",    code: "", lat: 34.6735, lon: 135.5332, mel: null, tr: ["OMNG"] },
  { n: 8,  ann: false, ja: "鶴橋",        en: "Tsuruhashi",     code: "", lat: 34.6656, lon: 135.5305, mel: null, tr: ["KNR", "KIO", "OMSN"] },
  { n: 9,  ann: false, ja: "桃谷",        en: "Momodani",       code: "", lat: 34.6585, lon: 135.5288, mel: null, tr: [] },
  { n: 10, ann: false, ja: "寺田町",      en: "Teradacho",      code: "", lat: 34.6485, lon: 135.5232, mel: null, tr: [] },
  { n: 11, ann: false, ja: "天王寺",      en: "Tennoji",        code: "", lat: 34.6466, lon: 135.5145, side: "b", mel: null, tr: ["JWQ", "JWR", "OMM", "OMTN", "KIM", "HNK"] },
  { n: 12, ann: false, ja: "新今宮",      en: "Shin-Imamiya",   code: "", lat: 34.6500, lon: 135.5013, side: "b", mel: null, tr: ["JWQ", "NAN", "NANK", "OMM", "OMSK", "HNK"] },
  { n: 13, ann: false, ja: "今宮",        en: "Imamiya",        code: "", lat: 34.6548, lon: 135.4935, mel: null, tr: ["JWQ"] },
  { n: 14, ann: false, ja: "芦原橋",      en: "Ashiharabashi",  code: "", lat: 34.6605, lon: 135.4878, mel: null, tr: [] },
  { n: 15, ann: false, ja: "大正",        en: "Taisho",         code: "", lat: 34.6680, lon: 135.4800, mel: null, tr: ["OMNG"] },
  { n: 16, ann: false, ja: "弁天町",      en: "Bentencho",      code: "", lat: 34.6690, lon: 135.4618, mel: null, tr: ["OMCH"] },
  { n: 17, ann: false, ja: "西九条",      en: "Nishikujo",      code: "", lat: 34.6825, lon: 135.4662, mel: null, tr: ["JWP", "HNB"] },
  { n: 18, ann: false, ja: "野田",        en: "Noda",           code: "", lat: 34.6915, lon: 135.4775, mel: null, tr: ["OMSN"] },
  { n: 19, ann: false, ja: "福島",        en: "Fukushima",      code: "", lat: 34.6972, lon: 135.4868, side: "t", mel: null, tr: ["JWH", "HSM"] }
];
