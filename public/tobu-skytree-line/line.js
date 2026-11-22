// 東武スカイツリーライン (伊勢崎線) TS01 浅草 → TS30 東武動物公園, with three branches: TS03 押上 from 曳舟 (the 半蔵門線 through route), the 亀戸線 (TS41 小村井 → TS44 亀戸) from 曳舟 and the 大師線 (TS51 大師前) from 西新井.
// Read by ../shared/app.js. Coordinates and station numbers from the station_database open data (rounded).
// Branch stations come last; a station's `from` is the index of its junction, so the map draws a "Y" and ◀ / ▶ and
// auto mode follow the track.
window.LINE = {
  code: "TS", ja: "東武スカイツリーライン", key: "tsk", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 1, H: 980, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 30 }
};

// Display names for the melody files in ../shared/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = position in riding order (01 浅草 … 35 大師前).
window.STATIONS = [
  { n: 1,    ann: false, ja: "浅草", en: "Asakusa", code: "", lat: 35.7119, lon: 139.7982, mel: null, tr: ["G", "A"] },
  { n: 2,    ann: false, side: "t", ja: "とうきょうスカイツリー", en: "Tokyo Skytree", code: "", lat: 35.7104, lon: 139.8093, mel: null, tr: ["Z", "A", "KSOS"] },
  { n: 4,    ann: false, side: "r", ja: "曳舟", en: "Hikifune", code: "", lat: 35.7184, lon: 139.8166, mel: null, tr: ["KSOS"] },
  { n: 5,    ann: false, ja: "東向島", en: "Higashi-mukojima", code: "", lat: 35.7243, lon: 139.8193, mel: null, tr: [] },
  { n: 6,    ann: false, ja: "鐘ヶ淵", en: "Kanegafuchi", code: "", lat: 35.7337, lon: 139.8203, mel: null, tr: [] },
  { n: 7,    ann: false, ja: "堀切", en: "Horikiri", code: "", lat: 35.7430, lon: 139.8177, mel: null, tr: [] },
  { n: 8,    ann: false, ja: "牛田", en: "Ushida", code: "", lat: 35.7446, lon: 139.8118, mel: null, tr: [] },
  { n: 9,    ann: false, ja: "北千住", en: "Kita-Senju", code: "KTS", lat: 35.7497, lon: 139.8049, mel: null, tr: ["JJ", "H", "C", "TX", "JL"] },
  { n: 10,   ann: false, ja: "小菅", en: "Kosuge", code: "", lat: 35.7590, lon: 139.8129, mel: null, tr: [] },
  { n: 11,   ann: false, ja: "五反野", en: "Gotanno", code: "", lat: 35.7659, lon: 139.8096, mel: null, tr: [] },
  { n: 12,   ann: false, ja: "梅島", en: "Umejima", code: "", lat: 35.7724, lon: 139.7979, mel: null, tr: [] },
  { n: 13,   ann: false, side: "l", ja: "西新井", en: "Nishiarai", code: "", lat: 35.7773, lon: 139.7904, mel: null, tr: [] },
  { n: 14,   ann: false, ja: "竹ノ塚", en: "Takenotsuka", code: "", lat: 35.7944, lon: 139.7908, mel: null, tr: [] },
  { n: 15,   ann: false, ja: "谷塚", en: "Yatsuka", code: "", lat: 35.8149, lon: 139.8015, mel: null, tr: [] },
  { n: 16,   ann: false, ja: "草加", en: "Soka", code: "", lat: 35.8285, lon: 139.8034, mel: null, tr: [] },
  { n: 17,   ann: false, ja: "獨協大学前〈草加松原〉", en: "Dokkyo-daigakumae", code: "", lat: 35.8433, lon: 139.8006, mel: null, tr: [] },
  { n: 18,   ann: false, ja: "新田", en: "Shinden", code: "", lat: 35.8541, lon: 139.7954, mel: null, tr: [] },
  { n: 19,   ann: false, ja: "蒲生", en: "Gamo", code: "", lat: 35.8669, lon: 139.7917, mel: null, tr: [] },
  { n: 20,   ann: false, ja: "新越谷", en: "Shin-koshigaya", code: "", lat: 35.8752, lon: 139.7899, mel: null, tr: [] },
  { n: 21,   ann: false, ja: "越谷", en: "Koshigaya", code: "", lat: 35.8875, lon: 139.7862, mel: null, tr: [] },
  { n: 22,   ann: false, ja: "北越谷", en: "Kita-koshigaya", code: "", lat: 35.9017, lon: 139.7800, mel: null, tr: [] },
  { n: 23,   ann: false, ja: "大袋", en: "Obukuro", code: "", lat: 35.9244, lon: 139.7779, mel: null, tr: [] },
  { n: 24,   ann: false, ja: "せんげん台", en: "Sengendai", code: "", lat: 35.9358, lon: 139.7745, mel: null, tr: [] },
  { n: 25,   ann: false, ja: "武里", en: "Takesato", code: "", lat: 35.9491, lon: 139.7707, mel: null, tr: [] },
  { n: 26,   ann: false, ja: "一ノ割", en: "Ichinowari", code: "", lat: 35.9641, lon: 139.7662, mel: null, tr: [] },
  { n: 27,   ann: false, ja: "春日部", en: "Kasukabe", code: "", lat: 35.9801, lon: 139.7523, mel: null, tr: ["TD"] },
  { n: 28,   ann: false, ja: "北春日部", en: "Kita-kasukabe", code: "", lat: 35.9907, lon: 139.7440, mel: null, tr: [] },
  { n: 29,   ann: false, ja: "姫宮", en: "Himemiya", code: "", lat: 36.0044, lon: 139.7387, mel: null, tr: [] },
  { n: 30,   ann: false, ja: "東武動物公園", en: "Tobu-dobutsu-koen", code: "", lat: 36.0246, lon: 139.7269, mel: null, tr: ["TN"] },
  { n: 3,    ann: false, from: 2, side: "r", ja: "押上", en: "Oshiage", code: "", lat: 35.7107, lon: 139.8129, mel: null, tr: ["KSOS", "Z", "A", "KS"] },
  { n: 41,   ann: false, from: 2, side: "l", ja: "小村井", en: "Omurai", code: "", lat: 35.7103, lon: 139.8276, mel: null, tr: [] },
  { n: 42,   ann: false, side: "l", ja: "東あずま", en: "Higashi-azuma", code: "", lat: 35.7071, lon: 139.8319, mel: null, tr: [] },
  { n: 43,   ann: false, side: "l", ja: "亀戸水神", en: "Kameidosuijin", code: "", lat: 35.7000, lon: 139.8334, mel: null, tr: [] },
  { n: 44,   ann: false, side: "l", ja: "亀戸", en: "Kameido", code: "", lat: 35.6973, lon: 139.8263, mel: null, tr: ["JB"] },
  { n: 51,   ann: false, from: 11, side: "r", ja: "大師前", en: "Daishimae", code: "", lat: 35.7790, lon: 139.7816, mel: null, tr: [] }
];
