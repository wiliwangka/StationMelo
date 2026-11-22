// JR 青梅線 JC19 立川 → JC74 奥多摩, plus the 五日市線 (JC81 熊川 → JC86 武蔵五日市) as a branch from JC55 拝島.
// Read by ../shared/app.js. Coordinates and station numbers from the station_database open data (rounded).
// Branch stations come last; a station's `from` is the index of its junction, so the map draws a "Y" and ◀ / ▶ and
// auto mode follow the track.
window.LINE = {
  code: "JC", ja: "青梅線・五日市線", key: "ome", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 868, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 30 }
};

// Display names for the melody files in ../shared/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = position in riding order (01 立川 … 31 武蔵五日市).
window.STATIONS = [
  { n: 19,   ann: false, ja: "立川", en: "Tachikawa", code: "TCK", lat: 35.6982, lon: 139.4137, mel: null, tr: ["JN", "JC", "TT"] },
  { n: 51,   ann: false, ja: "西立川", en: "Nishi-Tachikawa", code: "", lat: 35.7035, lon: 139.3936, mel: null, tr: [] },
  { n: 52,   ann: false, ja: "東中神", en: "Higashi-Nakagami", code: "", lat: 35.7063, lon: 139.3845, mel: null, tr: [] },
  { n: 53,   ann: false, ja: "中神", en: "Nakagami", code: "", lat: 35.7091, lon: 139.3758, mel: null, tr: [] },
  { n: 54,   ann: false, ja: "昭島", en: "Akishima", code: "", lat: 35.7133, lon: 139.3616, mel: null, tr: [] },
  { n: 55,   ann: false, ja: "拝島", en: "Haijima", code: "", lat: 35.7213, lon: 139.3435, mel: null, tr: ["HC", "SSH"] },
  { n: 56,   ann: false, ja: "牛浜", en: "Ushihama", code: "", lat: 35.7345, lon: 139.3337, mel: null, tr: [] },
  { n: 57,   ann: false, ja: "福生", en: "Fussa", code: "", lat: 35.7425, lon: 139.3278, mel: null, tr: [] },
  { n: 58,   ann: false, ja: "羽村", en: "Hamura", code: "", lat: 35.7581, lon: 139.3162, mel: null, tr: [] },
  { n: 59,   ann: false, ja: "小作", en: "Ozaku", code: "", lat: 35.7760, lon: 139.3022, mel: null, tr: [] },
  { n: 60,   ann: false, ja: "河辺", en: "Kabe", code: "", lat: 35.7847, lon: 139.2840, mel: null, tr: [] },
  { n: 61,   ann: false, ja: "東青梅", en: "Higashi-Ome", code: "", lat: 35.7898, lon: 139.2728, mel: null, tr: [] },
  { n: 62,   ann: false, ja: "青梅", en: "Ome", code: "", lat: 35.7905, lon: 139.2581, mel: null, tr: [] },
  { n: 63,   ann: false, ja: "宮ノ平", en: "Miyanohira", code: "", lat: 35.7875, lon: 139.2373, mel: null, tr: [] },
  { n: 64,   ann: false, ja: "日向和田", en: "Hinatawada", code: "", lat: 35.7887, lon: 139.2295, mel: null, tr: [] },
  { n: 65,   ann: false, ja: "石神前", en: "Ishigamimae", code: "", lat: 35.7968, lon: 139.2251, mel: null, tr: [] },
  { n: 66,   ann: false, ja: "二俣尾", en: "Futamatao", code: "", lat: 35.8039, lon: 139.2162, mel: null, tr: [] },
  { n: 67,   ann: false, ja: "軍畑", en: "Ikusabata", code: "", lat: 35.8074, lon: 139.2074, mel: null, tr: [] },
  { n: 68,   ann: false, ja: "沢井", en: "Sawai", code: "", lat: 35.8059, lon: 139.1933, mel: null, tr: [] },
  { n: 69,   ann: false, ja: "御嶽", en: "Mitake", code: "", lat: 35.8015, lon: 139.1826, mel: null, tr: [] },
  { n: 70,   ann: false, ja: "川井", en: "Kawai", code: "", lat: 35.8137, lon: 139.1643, mel: null, tr: [] },
  { n: 71,   ann: false, ja: "古里", en: "Kori", code: "", lat: 35.8162, lon: 139.1521, mel: null, tr: [] },
  { n: 72,   ann: false, ja: "鳩ノ巣", en: "Hatonosu", code: "", lat: 35.8151, lon: 139.1289, mel: null, tr: [] },
  { n: 73,   ann: false, ja: "白丸", en: "Shiromaru", code: "", lat: 35.8117, lon: 139.1149, mel: null, tr: [] },
  { n: 74,   ann: false, ja: "奥多摩", en: "Oku-Tama", code: "", lat: 35.8094, lon: 139.0970, mel: null, tr: [] },
  { n: 81,   ann: false, from: 5, ja: "熊川", en: "Kumagawa", code: "", lat: 35.7283, lon: 139.3358, mel: null, tr: [] },
  { n: 82,   ann: false, ja: "東秋留", en: "Higashi-Akiru", code: "", lat: 35.7259, lon: 139.3117, mel: null, tr: [] },
  { n: 83,   ann: false, ja: "秋川", en: "Akigawa", code: "", lat: 35.7280, lon: 139.2867, mel: null, tr: [] },
  { n: 84,   ann: false, ja: "武蔵引田", en: "Musashi-Hikida", code: "", lat: 35.7297, lon: 139.2699, mel: null, tr: [] },
  { n: 85,   ann: false, ja: "武蔵増戸", en: "Musashi-Masuko", code: "", lat: 35.7310, lon: 139.2564, mel: null, tr: [] },
  { n: 86,   ann: false, ja: "武蔵五日市", en: "Musashi-Itsukaichi", code: "", lat: 35.7322, lon: 139.2280, mel: null, tr: [] }
];
