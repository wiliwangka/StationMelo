// 北総線 KS10 京成高砂 → HS14 印旛日本医大, then on over the 成田スカイアクセス線 (京成成田空港線) to KS43 成田湯川, KS41 空港第2ビル and KS42 成田空港 (the スカイライナー route).
// Read by ../shared/app.js. Coordinates and station numbers from the station_database open data (rounded).
window.LINE = {
  code: "HS", ja: "北総線・成田スカイアクセス線", key: "hokuso", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 600, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hAngle: 45, hGap: 24 }
};

// Display names for the melody files in ../shared/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = position in riding order (01 京成高砂 … 18 成田空港).
window.STATIONS = [
  { n: 10,   ann: false, pre: "KS", ja: "京成高砂", en: "Keisei Takasago", code: "", lat: 35.7509, lon: 139.8669, mel: null, tr: ["KS", "KSOS", "KSKM"] },
  { n: 1,    ann: false, ja: "新柴又", en: "Shin-Shibamata", code: "", lat: 35.7510, lon: 139.8794, mel: null, tr: [] },
  { n: 2,    ann: false, ja: "矢切", en: "Yagiri", code: "", lat: 35.7575, lon: 139.8997, mel: null, tr: [] },
  { n: 3,    ann: false, ja: "北国分", en: "Kita-Kokubun", code: "", lat: 35.7629, lon: 139.9143, mel: null, tr: [] },
  { n: 4,    ann: false, ja: "秋山", en: "Akiyama", code: "", lat: 35.7653, lon: 139.9307, mel: null, tr: [] },
  { n: 5,    ann: false, ja: "東松戸", en: "Higashi-matsudo", code: "", lat: 35.7706, lon: 139.9438, mel: null, tr: ["JM"] },
  { n: 6,    ann: false, ja: "松飛台", en: "Matsuhidai", code: "", lat: 35.7754, lon: 139.9577, mel: null, tr: [] },
  { n: 7,    ann: false, ja: "大町", en: "Omachi", code: "", lat: 35.7751, lon: 139.9736, mel: null, tr: [] },
  { n: 8,    ann: false, ja: "新鎌ヶ谷", en: "Shin-Kamagaya", code: "", lat: 35.7802, lon: 139.9995, mel: null, tr: ["TD", "KSMT"] },
  { n: 9,    ann: false, ja: "西白井", en: "Nishi-Shiroi", code: "", lat: 35.7844, lon: 140.0315, mel: null, tr: [] },
  { n: 10,   ann: false, ja: "白井", en: "Shiroi", code: "", lat: 35.7847, lon: 140.0541, mel: null, tr: [] },
  { n: 11,   ann: false, ja: "小室", en: "Komuro", code: "", lat: 35.7870, lon: 140.0761, mel: null, tr: [] },
  { n: 12,   ann: false, ja: "千葉ニュータウン中央", en: "Chiba New Town Chuo", code: "", lat: 35.8002, lon: 140.1162, mel: null, tr: [] },
  { n: 13,   ann: false, ja: "印西牧の原", en: "Inzai-Makinohara", code: "", lat: 35.8036, lon: 140.1669, mel: null, tr: [] },
  { n: 14,   ann: false, ja: "印旛日本医大", en: "Imba-Nihon-Idai", code: "", lat: 35.7875, lon: 140.2031, mel: null, tr: [] },
  { n: 43,   ann: false, pre: "KS", ja: "成田湯川", en: "Narita Yukawa", code: "", lat: 35.7997, lon: 140.2911, mel: null, tr: [] },
  { n: 41,   ann: false, pre: "KS", ja: "空港第2ビル", en: "Airport Terminal 2", code: "", lat: 35.7733, lon: 140.3879, mel: null, tr: ["JNR", "KS"] },
  { n: 42,   ann: false, pre: "KS", ja: "成田空港", en: "Narita Airport", code: "", lat: 35.7640, lon: 140.3846, mel: null, tr: ["JNR", "KS"] }
];
