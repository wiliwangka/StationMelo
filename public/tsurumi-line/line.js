// JR 鶴見線 JI01 鶴見 → JI10 扇町, plus the 海芝浦支線 (JI51 新芝浦, JI52 海芝浦) from 浅野 and the 大川支線 (JI61 大川) from 安善.
// Read by ../shared/app.js. Coordinates and station numbers from the station_database open data (rounded).
// Branch stations come last; a station's `from` is the index of its junction, so the map draws a "Y" and ◀ / ▶ and
// auto mode follow the track.
window.LINE = {
  code: "JI", ja: "鶴見線", key: "tsurumi", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 600, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 24 }
};

// Display names for the melody files in ../shared/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = position in riding order (01 鶴見 … 13 大川).
window.STATIONS = [
  { n: 1,    ann: false, ja: "鶴見", en: "Tsurumi", code: "", lat: 35.5084, lon: 139.6761, mel: null, tr: ["JK", "KK"] },
  { n: 2,    ann: false, ja: "国道", en: "Kokudo", code: "", lat: 35.5008, lon: 139.6756, mel: null, tr: [] },
  { n: 3,    ann: false, ja: "鶴見小野", en: "Tsurumiono", code: "", lat: 35.4970, lon: 139.6812, mel: null, tr: [] },
  { n: 4,    ann: false, ja: "弁天橋", en: "Bentembashi", code: "", lat: 35.4958, lon: 139.6895, mel: null, tr: [] },
  { n: 5,    ann: false, ja: "浅野", en: "Asano", code: "", lat: 35.4976, lon: 139.6957, mel: null, tr: [] },
  { n: 6,    ann: false, ja: "安善", en: "Anzen", code: "", lat: 35.4997, lon: 139.7007, mel: null, tr: [] },
  { n: 7,    ann: false, ja: "武蔵白石", en: "Musashi-Shiraishi", code: "", lat: 35.5019, lon: 139.7065, mel: null, tr: [] },
  { n: 8,    ann: false, ja: "浜川崎", en: "Hama-Kawasaki", code: "", lat: 35.5104, lon: 139.7135, mel: null, tr: ["JN"] },
  { n: 9,    ann: false, ja: "昭和", en: "Showa", code: "", lat: 35.5068, lon: 139.7239, mel: null, tr: [] },
  { n: 10,   ann: false, ja: "扇町", en: "Ogimachi", code: "", lat: 35.5015, lon: 139.7221, mel: null, tr: [] },
  { n: 51,   ann: false, from: 4, ja: "新芝浦", en: "Shin-Shibaura", code: "", lat: 35.4919, lon: 139.7001, mel: null, tr: [] },
  { n: 52,   ann: false, ja: "海芝浦", en: "Umi-Shibaura", code: "", lat: 35.4861, lon: 139.7006, mel: null, tr: [] },
  { n: 61,   ann: false, from: 5, ja: "大川", en: "Okawa", code: "", lat: 35.4956, lon: 139.7110, mel: null, tr: [] }
];
