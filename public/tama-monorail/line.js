// 多摩都市モノレール TT01 多摩センター → TT19 上北台.
// Read by ../shared/app.js. Coordinates and station numbers from the station_database open data (rounded).
window.LINE = {
  code: "TT", ja: "多摩モノレール", key: "tt", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 600, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 24 }
};

// Display names for the melody files in ../shared/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = position in riding order (01 多摩センター … 19 上北台).
window.STATIONS = [
  { n: 1,    ann: false, ja: "多摩センター", en: "Tama Center", code: "", lat: 35.6237, lon: 139.4228, mel: null, tr: ["KOS", "OT"] },
  { n: 2,    ann: false, ja: "松が谷", en: "Matsugaya", code: "", lat: 35.6317, lon: 139.4222, mel: null, tr: [] },
  { n: 3,    ann: false, ja: "大塚・帝京大学", en: "Otsuka-Teikyo-Daigaku", code: "", lat: 35.6369, lon: 139.4165, mel: null, tr: [] },
  { n: 4,    ann: false, ja: "中央大学・明星大学", en: "Chuo-Daigaku-Meisei-Daigaku", code: "", lat: 35.6420, lon: 139.4087, mel: null, tr: [] },
  { n: 5,    ann: false, ja: "多摩動物公園", en: "Tama-dobutsukoen", code: "", lat: 35.6492, lon: 139.4046, mel: null, tr: ["KOD"] },
  { n: 6,    ann: false, ja: "程久保", en: "Hodokubo", code: "", lat: 35.6551, lon: 139.4107, mel: null, tr: [] },
  { n: 7,    ann: false, ja: "高幡不動", en: "Takahata-fudo", code: "", lat: 35.6624, lon: 139.4130, mel: null, tr: ["KO", "KOD"] },
  { n: 8,    ann: false, ja: "万願寺", en: "Manganji", code: "", lat: 35.6712, lon: 139.4201, mel: null, tr: [] },
  { n: 9,    ann: false, ja: "甲州街道", en: "Koshukaido", code: "", lat: 35.6783, lon: 139.4092, mel: null, tr: [] },
  { n: 10,   ann: false, ja: "柴崎体育館", en: "Shibasaki-Taiikukan", code: "", lat: 35.6895, lon: 139.4092, mel: null, tr: [] },
  { n: 11,   ann: false, ja: "立川南", en: "Tachikawa-Minami", code: "", lat: 35.6961, lon: 139.4125, mel: null, tr: ["JC", "OM", "JN"] },
  { n: 12,   ann: false, ja: "立川北", en: "Tachikawa-Kita", code: "", lat: 35.6995, lon: 139.4125, mel: null, tr: ["JC", "OM", "JN"] },
  { n: 13,   ann: false, ja: "高松", en: "Takamatsu", code: "", lat: 35.7102, lon: 139.4132, mel: null, tr: [] },
  { n: 14,   ann: false, ja: "立飛", en: "Tachihi", code: "", lat: 35.7147, lon: 139.4174, mel: null, tr: [] },
  { n: 15,   ann: false, ja: "泉体育館", en: "Izumi-Taiikukan", code: "", lat: 35.7188, lon: 139.4195, mel: null, tr: [] },
  { n: 16,   ann: false, ja: "砂川七番", en: "Sunagawa-Nanaban", code: "", lat: 35.7233, lon: 139.4181, mel: null, tr: [] },
  { n: 17,   ann: false, ja: "玉川上水", en: "Tamagawa-Josui", code: "", lat: 35.7318, lon: 139.4184, mel: null, tr: ["SSH"] },
  { n: 18,   ann: false, ja: "桜街道", en: "Sakurakaido", code: "", lat: 35.7390, lon: 139.4167, mel: null, tr: [] },
  { n: 19,   ann: false, ja: "上北台", en: "Kamikitadai", code: "", lat: 35.7458, lon: 139.4158, mel: null, tr: [] }
];
