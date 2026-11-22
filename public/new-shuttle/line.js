// 埼玉新都市交通 伊奈線 (ニューシャトル) NS01 大宮 → NS13 内宿.
// Read by ../shared/app.js. Coordinates and station numbers from the station_database open data (rounded).
window.LINE = {
  code: "NS", ja: "ニューシャトル", key: "ns", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 600, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 24 }
};

// Display names for the melody files in ../shared/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = position in riding order (01 大宮 … 13 内宿).
window.STATIONS = [
  { n: 1,    ann: false, ja: "大宮", en: "Omiya", code: "OMY", lat: 35.9064, lon: 139.6241, mel: null, tr: ["SKH", "SKJ", "JU", "JA", "KWG", "JK", "JS", "TD", "SKR", "SKY", "SKA"] },
  { n: 2,    ann: false, ja: "鉄道博物館", en: "Tetsudo-Hakubutsukan", code: "", lat: 35.9203, lon: 139.6178, mel: null, tr: [] },
  { n: 3,    ann: false, ja: "加茂宮", en: "Kamonomiya", code: "", lat: 35.9357, lon: 139.6167, mel: null, tr: [] },
  { n: 4,    ann: false, ja: "東宮原", en: "Higashi-Miyahara", code: "", lat: 35.9426, lon: 139.6181, mel: null, tr: [] },
  { n: 5,    ann: false, ja: "今羽", en: "Komba", code: "", lat: 35.9499, lon: 139.6194, mel: null, tr: [] },
  { n: 6,    ann: false, ja: "吉野原", en: "Yoshinohara", code: "", lat: 35.9571, lon: 139.6209, mel: null, tr: [] },
  { n: 7,    ann: false, ja: "原市", en: "Haraichi", code: "", lat: 35.9641, lon: 139.6225, mel: null, tr: [] },
  { n: 8,    ann: false, ja: "沼南", en: "Shonan", code: "", lat: 35.9712, lon: 139.6235, mel: null, tr: [] },
  { n: 9,    ann: false, ja: "丸山", en: "Maruyama", code: "", lat: 35.9799, lon: 139.6247, mel: null, tr: [] },
  { n: 10,   ann: false, ja: "志久", en: "Shiku", code: "", lat: 35.9911, lon: 139.6223, mel: null, tr: [] },
  { n: 11,   ann: false, ja: "伊奈中央", en: "Ina-Chuo", code: "", lat: 35.9995, lon: 139.6171, mel: null, tr: [] },
  { n: 12,   ann: false, ja: "羽貫", en: "Hanuki", code: "", lat: 36.0073, lon: 139.6086, mel: null, tr: [] },
  { n: 13,   ann: false, ja: "内宿", en: "Uchijuku", code: "", lat: 36.0142, lon: 139.5999, mel: null, tr: [] }
];
