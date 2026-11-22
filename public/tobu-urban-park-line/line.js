// 東武アーバンパークライン (野田線) TD01 大宮 → TD35 船橋.
// Read by ../shared/app.js. Coordinates and station numbers from the station_database open data (rounded).
window.LINE = {
  code: "TD", ja: "東武アーバンパークライン", key: "td", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 980, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 30 }
};

// Display names for the melody files in ../shared/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = position in riding order (01 大宮 … 35 船橋).
window.STATIONS = [
  { n: 1,    ann: false, ja: "大宮", en: "Omiya", code: "OMY", lat: 35.9064, lon: 139.6241, mel: null, tr: ["SKH", "SKJ", "JU", "JA", "KWG", "JK", "JS", "NS", "SKR", "SKY", "SKA"] },
  { n: 2,    ann: false, ja: "北大宮", en: "Kita-omiya", code: "", lat: 35.9172, lon: 139.6247, mel: null, tr: [] },
  { n: 3,    ann: false, ja: "大宮公園", en: "Omiya-koen", code: "", lat: 35.9237, lon: 139.6329, mel: null, tr: [] },
  { n: 4,    ann: false, ja: "大和田", en: "Owada", code: "", lat: 35.9294, lon: 139.6505, mel: null, tr: [] },
  { n: 5,    ann: false, ja: "七里", en: "Nanasato", code: "", lat: 35.9365, lon: 139.6659, mel: null, tr: [] },
  { n: 6,    ann: false, ja: "岩槻", en: "Iwatsuki", code: "", lat: 35.9502, lon: 139.6932, mel: null, tr: [] },
  { n: 7,    ann: false, ja: "東岩槻", en: "Higashi-iwatsuki", code: "", lat: 35.9633, lon: 139.7122, mel: null, tr: [] },
  { n: 8,    ann: false, ja: "豊春", en: "Toyoharu", code: "", lat: 35.9680, lon: 139.7260, mel: null, tr: [] },
  { n: 9,    ann: false, ja: "八木崎", en: "Yagisaki", code: "", lat: 35.9784, lon: 139.7418, mel: null, tr: [] },
  { n: 10,   ann: false, ja: "春日部", en: "Kasukabe", code: "", lat: 35.9801, lon: 139.7523, mel: null, tr: ["TSK"] },
  { n: 11,   ann: false, ja: "藤の牛島", en: "Fujino-ushijima", code: "", lat: 35.9803, lon: 139.7780, mel: null, tr: [] },
  { n: 12,   ann: false, ja: "南桜井", en: "Minami-sakurai", code: "", lat: 35.9804, lon: 139.8080, mel: null, tr: [] },
  { n: 13,   ann: false, ja: "川間", en: "Kawama", code: "", lat: 35.9792, lon: 139.8339, mel: null, tr: [] },
  { n: 14,   ann: false, ja: "七光台", en: "Nanakodai", code: "", lat: 35.9709, lon: 139.8529, mel: null, tr: [] },
  { n: 15,   ann: false, ja: "清水公園", en: "Shimizu-koen", code: "", lat: 35.9594, lon: 139.8597, mel: null, tr: [] },
  { n: 16,   ann: false, ja: "愛宕", en: "Atago", code: "", lat: 35.9502, lon: 139.8648, mel: null, tr: [] },
  { n: 17,   ann: false, ja: "野田市", en: "Nodashi", code: "", lat: 35.9437, lon: 139.8707, mel: null, tr: [] },
  { n: 18,   ann: false, ja: "梅郷", en: "Umesato", code: "", lat: 35.9316, lon: 139.8911, mel: null, tr: [] },
  { n: 19,   ann: false, ja: "運河", en: "Unga", code: "", lat: 35.9144, lon: 139.9061, mel: null, tr: [] },
  { n: 20,   ann: false, ja: "江戸川台", en: "Edogawadai", code: "", lat: 35.8973, lon: 139.9104, mel: null, tr: [] },
  { n: 21,   ann: false, ja: "初石", en: "Hatsuishi", code: "", lat: 35.8838, lon: 139.9179, mel: null, tr: [] },
  { n: 22,   ann: false, ja: "流山おおたかの森", en: "Nagareyama-otakanomori", code: "", lat: 35.8721, lon: 139.9259, mel: null, tr: ["TX"] },
  { n: 23,   ann: false, ja: "豊四季", en: "Toyoshiki", code: "", lat: 35.8666, lon: 139.9393, mel: null, tr: [] },
  { n: 24,   ann: false, ja: "柏", en: "Kashiwa", code: "KSW", lat: 35.8623, lon: 139.9711, mel: null, tr: ["JJ", "JL"] },
  { n: 25,   ann: false, ja: "新柏", en: "Shin-kashiwa", code: "", lat: 35.8381, lon: 139.9670, mel: null, tr: [] },
  { n: 26,   ann: false, ja: "増尾", en: "Masuo", code: "", lat: 35.8297, lon: 139.9766, mel: null, tr: [] },
  { n: 27,   ann: false, ja: "逆井", en: "Sakasai", code: "", lat: 35.8233, lon: 139.9838, mel: null, tr: [] },
  { n: 28,   ann: false, ja: "高柳", en: "Takayanagi", code: "", lat: 35.8082, lon: 139.9989, mel: null, tr: [] },
  { n: 29,   ann: false, ja: "六実", en: "Mutsumi", code: "", lat: 35.7937, lon: 139.9992, mel: null, tr: [] },
  { n: 30,   ann: false, ja: "新鎌ヶ谷", en: "Shin-Kamagaya", code: "", lat: 35.7802, lon: 139.9995, mel: null, tr: ["KSSA", "KSMT", "KSHS"] },
  { n: 31,   ann: false, ja: "鎌ヶ谷", en: "Kamagaya", code: "", lat: 35.7638, lon: 139.9973, mel: null, tr: [] },
  { n: 32,   ann: false, ja: "馬込沢", en: "Magomezawa", code: "", lat: 35.7416, lon: 139.9922, mel: null, tr: [] },
  { n: 33,   ann: false, ja: "塚田", en: "Tsukada", code: "", lat: 35.7221, lon: 139.9829, mel: null, tr: [] },
  { n: 34,   ann: false, ja: "新船橋", en: "Shin-funabashi", code: "", lat: 35.7110, lon: 139.9798, mel: null, tr: [] },
  { n: 35,   ann: false, ja: "船橋", en: "Funabashi", code: "FNB", lat: 35.7019, lon: 139.9847, mel: null, tr: ["JB", "JO", "KS"] }
];
