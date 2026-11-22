// 横浜シーサイドライン 金沢シーサイドライン SL01 新杉田 → SL14 金沢八景.
// Read by ../shared/app.js. Coordinates and station numbers from the station_database open data (rounded).
window.LINE = {
  code: "SL", ja: "金沢シーサイドライン", key: "ksl", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 600, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 24 }
};

// Display names for the melody files in ../shared/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = position in riding order (01 新杉田 … 14 金沢八景).
window.STATIONS = [
  { n: 1,    ann: false, ja: "新杉田", en: "Shin-Sugita", code: "", lat: 35.3869, lon: 139.6195, mel: null, tr: ["JK"] },
  { n: 2,    ann: false, ja: "南部市場", en: "Nambu-Shijo", code: "", lat: 35.3802, lon: 139.6332, mel: null, tr: [] },
  { n: 3,    ann: false, ja: "鳥浜", en: "Torihama", code: "", lat: 35.3772, lon: 139.6417, mel: null, tr: [] },
  { n: 4,    ann: false, ja: "並木北", en: "Namiki-Kita", code: "", lat: 35.3720, lon: 139.6427, mel: null, tr: [] },
  { n: 5,    ann: false, ja: "並木中央", en: "Namiki-Chuo", code: "", lat: 35.3655, lon: 139.6429, mel: null, tr: [] },
  { n: 6,    ann: false, ja: "幸浦", en: "Sachiura", code: "", lat: 35.3584, lon: 139.6437, mel: null, tr: [] },
  { n: 7,    ann: false, ja: "産業振興センター", en: "Sangyo-Shinko-Center", code: "", lat: 35.3534, lon: 139.6463, mel: null, tr: [] },
  { n: 8,    ann: false, ja: "福浦", en: "Fukuura", code: "", lat: 35.3496, lon: 139.6485, mel: null, tr: [] },
  { n: 9,    ann: false, ja: "市大医学部", en: "Shidai-Igakubu", code: "", lat: 35.3440, lon: 139.6502, mel: null, tr: [] },
  { n: 10,   ann: false, ja: "八景島", en: "Hakkeijima", code: "", lat: 35.3409, lon: 139.6408, mel: null, tr: [] },
  { n: 11,   ann: false, ja: "海の公園柴口", en: "Uminokoen-Shibaguchi", code: "", lat: 35.3421, lon: 139.6358, mel: null, tr: [] },
  { n: 12,   ann: false, ja: "海の公園南口", en: "Uminokoen-Minamiguchi", code: "", lat: 35.3372, lon: 139.6321, mel: null, tr: [] },
  { n: 13,   ann: false, ja: "野島公園", en: "Nojimakoen", code: "", lat: 35.3306, lon: 139.6315, mel: null, tr: [] },
  { n: 14,   ann: false, ja: "金沢八景", en: "Kanazawa-hakkei", code: "", lat: 35.3312, lon: 139.6202, mel: null, tr: ["KK", "KKZ"] }
];
