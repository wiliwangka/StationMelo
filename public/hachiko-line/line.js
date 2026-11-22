// JR 八高線 八王子 → 高麗川 → 高崎 (the line officially ends at 倉賀野; trains run on to 高崎). No station numbers: `n: null`.
// Read by ../shared/app.js. Coordinates and station numbers from the station_database open data (rounded).
window.LINE = {
  code: "", ja: "八高線", key: "hachiko", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 672, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 24 }
};

// Display names for the melody files in ../shared/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = position in riding order (01 八王子 … 24 高崎).
window.STATIONS = [
  { n: null, ann: false, ja: "八王子", en: "Hachioji", code: "HJJ", lat: 35.6556, lon: 139.3390, mel: null, tr: ["JH", "JC", "KO"] },
  { n: null, ann: false, ja: "北八王子", en: "Kita-Hachioji", code: "", lat: 35.6692, lon: 139.3633, mel: null, tr: [] },
  { n: null, ann: false, ja: "小宮", en: "Komiya", code: "", lat: 35.6858, lon: 139.3685, mel: null, tr: [] },
  { n: null, ann: false, ja: "拝島", en: "Haijima", code: "", lat: 35.7213, lon: 139.3435, mel: null, tr: ["OM", "ITK", "SSH"] },
  { n: null, ann: false, ja: "東福生", en: "Higashi-Fussa", code: "", lat: 35.7458, lon: 139.3359, mel: null, tr: [] },
  { n: null, ann: false, ja: "箱根ヶ崎", en: "Hakonegasaki", code: "", lat: 35.7712, lon: 139.3468, mel: null, tr: [] },
  { n: null, ann: false, ja: "金子", en: "Kaneko", code: "", lat: 35.8108, lon: 139.3285, mel: null, tr: [] },
  { n: null, ann: false, ja: "東飯能", en: "Higashi-hanno", code: "", lat: 35.8529, lon: 139.3260, mel: null, tr: ["SI"] },
  { n: null, ann: false, ja: "高麗川", en: "Komagawa", code: "", lat: 35.8963, lon: 139.3381, mel: null, tr: ["KWG"] },
  { n: null, ann: false, ja: "毛呂", en: "Moro", code: "", lat: 35.9408, lon: 139.3092, mel: null, tr: [] },
  { n: null, ann: false, ja: "越生", en: "Ogose", code: "", lat: 35.9626, lon: 139.2994, mel: null, tr: ["TJO"] },
  { n: null, ann: false, ja: "明覚", en: "Myokaku", code: "", lat: 36.0033, lon: 139.2888, mel: null, tr: [] },
  { n: null, ann: false, ja: "小川町", en: "Ogawamachi", code: "", lat: 36.0590, lon: 139.2604, mel: null, tr: ["TJ"] },
  { n: null, ann: false, ja: "竹沢", en: "Takezawa", code: "", lat: 36.0755, lon: 139.2300, mel: null, tr: [] },
  { n: null, ann: false, ja: "折原", en: "Orihara", code: "", lat: 36.0963, lon: 139.1952, mel: null, tr: [] },
  { n: null, ann: false, ja: "寄居", en: "Yorii", code: "", lat: 36.1180, lon: 139.1942, mel: null, tr: ["TJ", "CHC"] },
  { n: null, ann: false, ja: "用土", en: "Yodo", code: "", lat: 36.1539, lon: 139.2008, mel: null, tr: [] },
  { n: null, ann: false, ja: "松久", en: "Matsuhisa", code: "", lat: 36.1729, lon: 139.1821, mel: null, tr: [] },
  { n: null, ann: false, ja: "児玉", en: "Kodama", code: "", lat: 36.1926, lon: 139.1358, mel: null, tr: [] },
  { n: null, ann: false, ja: "丹荘", en: "Tansho", code: "", lat: 36.2167, lon: 139.1023, mel: null, tr: [] },
  { n: null, ann: false, ja: "群馬藤岡", en: "Gumma-Fujioka", code: "", lat: 36.2503, lon: 139.0834, mel: null, tr: [] },
  { n: null, ann: false, ja: "北藤岡", en: "Kita-Fujioka", code: "", lat: 36.2825, lon: 139.0808, mel: null, tr: [] },
  { n: null, ann: false, ja: "倉賀野", en: "Kuragano", code: "", lat: 36.3002, lon: 139.0495, mel: null, tr: ["JU"] },
  { n: null, ann: false, ja: "高崎", en: "Takasaki", code: "TKS", lat: 36.3222, lon: 139.0124, mel: null, tr: ["SKJ", "SKR", "JU", "SNE", "RML", "JOL", "JSD", "RYM"] }
];
