// 東急池上線 IK01 五反田 → IK15 蒲田.
// Read by ../shared/app.js. Coordinates and station numbers from the station_database open data (rounded).
window.LINE = {
  code: "IK", ja: "東急池上線", key: "ik", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 600, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 24 }
};

// Display names for the melody files in ../audio/melodies/ (no recordings yet).
window.MELODIES = {
  "ik-dbc04d": "五反田 2番線 発車ベル",
  "ik-f1a0be": "蒲田 1・2番線 発車ベル",};

// Announcements: William's final audio folder (2026-12-12), one for every station.
// No melody recordings for this line yet, so every `mel` is null.
// Announcements: "../audio/announcements/ikegami-line/NN - <en>.mp3", NN = position in riding order (01 五反田 … 15 蒲田).
window.STATIONS = [
  { n: 1,    ja: "五反田", en: "Gotanda", code: "", lat: 35.6260, lon: 139.7238, mel: "ik-dbc04d", tr: ["JY", "A"] },
  { n: 2,    ja: "大崎広小路", en: "Osakihirokoji", code: "", lat: 35.6222, lon: 139.7223, mel: null, tr: [] },
  { n: 3,    ja: "戸越銀座", en: "Togoshi-ginza", code: "", lat: 35.6159, lon: 139.7149, mel: null, tr: ["A"] },
  { n: 4,    ja: "荏原中延", en: "Ebara-nakanobu", code: "", lat: 35.6101, lon: 139.7122, mel: null, tr: [] },
  { n: 5,    ja: "旗の台", en: "Hatanodai", code: "", lat: 35.6049, lon: 139.7023, mel: null, tr: ["OMT"] },
  { n: 6,    ja: "長原", en: "Nagahara", code: "", lat: 35.6022, lon: 139.6979, mel: null, tr: [] },
  { n: 7,    ja: "洗足池", en: "Senzoku-ike", code: "", lat: 35.5996, lon: 139.6909, mel: null, tr: [] },
  { n: 8,    ja: "石川台", en: "Ishikawa-dai", code: "", lat: 35.5969, lon: 139.6851, mel: null, tr: [] },
  { n: 9,    ja: "雪が谷大塚", en: "Yukigayaotsuka", code: "", lat: 35.5920, lon: 139.6811, mel: null, tr: [] },
  { n: 10,   ja: "御嶽山", en: "Ontakesan", code: "", lat: 35.5852, lon: 139.6825, mel: null, tr: [] },
  { n: 11,   ja: "久が原", en: "Kugahara", code: "", lat: 35.5795, lon: 139.6857, mel: null, tr: [] },
  { n: 12,   ja: "千鳥町", en: "Chidoricho", code: "", lat: 35.5730, lon: 139.6914, mel: null, tr: [] },
  { n: 13,   ja: "池上", en: "Ikegami", code: "", lat: 35.5720, lon: 139.7028, mel: null, tr: [] },
  { n: 14,   ja: "蓮沼", en: "Hasunuma", code: "", lat: 35.5642, lon: 139.7085, mel: null, tr: [] },
  { n: 15,   ja: "蒲田", en: "Kamata", code: "", lat: 35.5625, lon: 139.7160, mel: "ik-f1a0be", tr: ["JK", "TM"] }
];
