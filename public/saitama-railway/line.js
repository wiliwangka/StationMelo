// 埼玉高速鉄道線 (埼玉スタジアム線) SR19 赤羽岩淵 → SR26 浦和美園. Trains run through from the 南北線 (../namboku-line/).
// Read by ../shared/app.js. Coordinates and station numbers from the station_database open data (rounded).
window.LINE = {
  code: "SR", ja: "埼玉高速鉄道線", key: "sr", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 600, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 16 }
};

// Display names for the melody files in ../shared/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = position in riding order (01 赤羽岩淵 … 08 浦和美園).
window.STATIONS = [
  { n: 19,   ann: false, ja: "赤羽岩淵", en: "Akabane-iwabuchi", code: "", lat: 35.7834, lon: 139.7221, mel: null, tr: ["N", "JK", "JA", "JU"] },
  { n: 20,   ann: false, ja: "川口元郷", en: "Kawaguchi-Motogo", code: "", lat: 35.8002, lon: 139.7300, mel: null, tr: [] },
  { n: 21,   ann: false, ja: "南鳩ヶ谷", en: "Minami-Hatogaya", code: "", lat: 35.8168, lon: 139.7361, mel: null, tr: [] },
  { n: 22,   ann: false, ja: "鳩ヶ谷", en: "Hatogaya", code: "", lat: 35.8309, lon: 139.7360, mel: null, tr: [] },
  { n: 23,   ann: false, ja: "新井宿", en: "Araijuku", code: "", lat: 35.8430, lon: 139.7379, mel: null, tr: [] },
  { n: 24,   ann: false, ja: "戸塚安行", en: "Tozuka-Angyo", code: "", lat: 35.8589, lon: 139.7537, mel: null, tr: [] },
  { n: 25,   ann: false, ja: "東川口", en: "Higashi-kawaguchi", code: "", lat: 35.8752, lon: 139.7441, mel: null, tr: ["JM"] },
  { n: 26,   ann: false, ja: "浦和美園", en: "Urawa-Misono", code: "", lat: 35.8937, lon: 139.7278, mel: null, tr: [] }
];
