// JR大阪環状線 JR-O01 大阪 → JR-O19 福島 (外回り / clockwise order). Read by ../shared/app.js. Coordinates are approximate.
// Transfers list the lines JR West's station pages give, plus the subway and private stations joined to them
// (大阪 ↔ 梅田, 天満 ↔ 扇町, 鶴橋, 天王寺 ↔ 大阪阿部野橋, 新今宮 ↔ 動物園前, 野田 ↔ 玉川, 福島 ↔ 新福島).
// Transfer keys are in ../shared/lines.js (the Kansai block at the end).
window.LINE = {
  code: "O", ja: "大阪環状線", key: "jwo", loop: true, ride: true, done: "一周！",
  map: { type: "geo", K: 5900, lon0: 135.4618, lat1: 34.7058, padL: 128, padT: 64, W: 600, H: 500 }
};

// Display names for melody files in ../audio/melodies/.
window.MELODIES = {
  "mel-1729ea4f": "やっぱ好きやねん",
  "mel-22b41b08": "花火",
  "mel-835325e5": "さくらんぼ",
  "mel-8b9d221a": "ゆかいな牧場",
  "mel-416ae781": "法螺貝",
  "mel-afb8160f": "森のくまさん",
  "mel-0b5d8fda": "メリーさんのひつじ",
  "mel-f258f4af": "ヨーデル食べ放題",
  "mel-728b2f7f": "酒と泪と男と女",
  lifegoeson: "Life Goes On",
  "mel-e1accea9": "あの鐘を鳴らすのはあなた",
  "mel-8a23dd24": "交響曲第9番「新世界より」",
  "mel-51b3cfd9": "大黒様",
  "mel-5670dc72": "祭",
  "mel-bbe5a4b7": "てぃんさぐぬ花",
  senrohatsuzuku: "線路は続くよどこまでも",
  "mel-fc5612ed": "アメリカン・パトロール",
  "mel-06d138c2": "一週間",
  "mel-902a0ffe": "夢想花",
};

// Announcements: William's final audio folder (2026-12-12), one for every station.
// Announcements: "../audio/announcements/jr-osaka-loop-line/NN - <en>.mp3", NN = O number (01 大阪 … 19 福島).
window.STATIONS = [
  { n: 1,  ja: "大阪",        en: "Osaka",          code: "", lat: 34.7025, lon: 135.4959, side: "t", mel: "mel-1729ea4f", tr: ["JWA", "JWG", "JWF", "JWH", "OMM", "OMTN", "OMYB", "HKKB", "HKT", "HKK", "HSM"] },
  { n: 2,  ja: "天満",        en: "Temma",          code: "", lat: 34.7048, lon: 135.5124, side: "t", mel: "mel-22b41b08", tr: ["OMSK"] },
  { n: 3,  ja: "桜ノ宮",      en: "Sakuranomiya",   code: "", lat: 34.7058, lon: 135.5235, side: "t", mel: "mel-835325e5", tr: [] },
  { n: 4,  ja: "京橋",        en: "Kyobashi",       code: "", lat: 34.6967, lon: 135.5340, mel: "mel-8b9d221a", tr: ["JWH", "KHL", "OMNG"] },
  { n: 5,  ja: "大阪城公園",  en: "Osakajokoen",    code: "", lat: 34.6878, lon: 135.5345, mel: "mel-416ae781", tr: [] },
  { n: 6,  ja: "森ノ宮",      en: "Morinomiya",     code: "", lat: 34.6810, lon: 135.5338, mel: "mel-afb8160f", tr: ["OMCH", "OMNG"] },
  { n: 7,  ja: "玉造",        en: "Tamatsukuri",    code: "", lat: 34.6735, lon: 135.5332, mel: "mel-0b5d8fda", tr: ["OMNG"] },
  { n: 8,  ja: "鶴橋",        en: "Tsuruhashi",     code: "", lat: 34.6656, lon: 135.5305, mel: "mel-f258f4af", tr: ["KNR", "KIO", "OMSN"] },
  { n: 9,  ja: "桃谷",        en: "Momodani",       code: "", lat: 34.6585, lon: 135.5288, mel: "mel-728b2f7f", tr: [] },
  { n: 10, ja: "寺田町",      en: "Teradacho",      code: "", lat: 34.6485, lon: 135.5232, mel: "lifegoeson", tr: [] },
  { n: 11, ja: "天王寺",      en: "Tennoji",        code: "", lat: 34.6466, lon: 135.5145, side: "b", mel: "mel-e1accea9", tr: ["JWQ", "JWR", "OMM", "OMTN", "KIM", "HNK"] },
  { n: 12, ja: "新今宮",      en: "Shin-Imamiya",   code: "", lat: 34.6500, lon: 135.5013, side: "b", mel: "mel-8a23dd24", tr: ["JWQ", "NAN", "NANK", "OMM", "OMSK", "HNK"] },
  { n: 13, ja: "今宮",        en: "Imamiya",        code: "", lat: 34.6548, lon: 135.4935, mel: "mel-51b3cfd9", tr: ["JWQ"] },
  { n: 14, ja: "芦原橋",      en: "Ashiharabashi",  code: "", lat: 34.6605, lon: 135.4878, mel: "mel-5670dc72", tr: [] },
  { n: 15, ja: "大正",        en: "Taisho",         code: "", lat: 34.6680, lon: 135.4800, mel: "mel-bbe5a4b7", tr: ["OMNG"] },
  { n: 16, ja: "弁天町",      en: "Bentencho",      code: "", lat: 34.6690, lon: 135.4618, mel: "senrohatsuzuku", tr: ["OMCH"] },
  { n: 17, ja: "西九条",      en: "Nishikujo",      code: "", lat: 34.6825, lon: 135.4662, mel: "mel-fc5612ed", tr: ["JWP", "HNB"] },
  { n: 18, ja: "野田",        en: "Noda",           code: "", lat: 34.6915, lon: 135.4775, mel: "mel-06d138c2", tr: ["OMSN"] },
  { n: 19, ja: "福島",        en: "Fukushima",      code: "", lat: 34.6972, lon: 135.4868, side: "t", mel: "mel-902a0ffe", tr: ["JWH", "HSM"] }
];
