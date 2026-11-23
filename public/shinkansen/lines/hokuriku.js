// 北陸新幹線 (東京 → 敦賀, 575.6 km), 下り order. Read by ../shared/app.js.
// Coordinates are approximate. The line has no official station numbers, so the badge uses "HS" + order.
// 熊谷 and 本庄早稲田 are served only by some あさま trains; they are kept so the ride matches the track.
window.LINE = {
  code: "HS", ja: "北陸新幹線", key: "hs", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.75, H: 1000, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 40, hLabel: 92, hGap: 26 }
};

// Display names for the departure-melody files in ../shared/melodies/ (new ones are prefixed hs-).
window.MELODIES = {
  "hs-jrebell": "新幹線 発車ベル", "hs-sarabaseishun": "さらば青春の光", "hs-greatmessenger": "Great Messenger",
  "hs-shinanonokuni": "信濃の国", "hs-furusato": "ふるさと", "hs-natsuwakinu": "夏は来ぬ", "hs-haruyokoi": "春よ来い",
  "hs-kirameki": "煌〜水の都から〜", "hs-toyama": "富山駅 オリジナル (須藤晃)", "hs-shintakaoka": "新高岡駅 オリジナル (太田豊)",
  "hs-kanazawa": "金沢駅 オリジナル (中田ヤスタカ)", "hs-komatsu": "小松駅 オリジナル", "hs-kagaonsen": "加賀温泉駅 オリジナル",
  "hs-awaraonsen": "芦原温泉駅 オリジナル", "hs-yukyunoichijodani": "Symphonic「悠久の一乗谷」",
  "hs-echizentakefu": "越前たけふ駅 オリジナル", "hs-koikoitsuruga": "来い来い敦賀"
};

// `mel` = file in ../shared/melodies/ (without .mp3); `back` = the ◀ (上り) melody where it differs.
// Melodies, a first draft from train-shiori.com and travel.watch.impress.co.jp (2023 JR West release):
// 長野 → 敦賀 each have a local melody. The JR East stations 東京 → 上田 play the standard Shinkansen bell,
// except 高崎, where 布袋寅泰's two songs were introduced in 2021 (下り さらば青春の光, 上り Great Messenger);
// whether they still play is unconfirmed. Audio is William's to supply (see the PR's checklist).
// Announcements: "train announcement/NN - <en>.mp3", numbered 下り (NN = arriving at that station; 東京 = departure).
window.STATIONS = [
  { n: 1,  ja: "東京",           en: "Tokyo",              code: "TYO", lat: 35.6812, lon: 139.7671, side: "b", mel: "hs-jrebell", tr: ["SKT", "SKH", "SKJ", "SKY", "SKA", "JY", "JK", "JC", "JT", "JO", "JE", "JU", "M", "JJ"] },
  { n: 2,  ja: "上野",           en: "Ueno",               code: "UEN", lat: 35.7138, lon: 139.7773, mel: "hs-jrebell", tr: ["SKH", "SKJ", "SKY", "SKA", "JY", "JK", "JU", "JJ", "G", "H", "KS"] },
  { n: 3,  ja: "大宮",           en: "Omiya",              code: "OMY", lat: 35.9064, lon: 139.6237, mel: "hs-jrebell", tr: ["SKH", "SKJ", "SKY", "SKA", "JK", "JU", "JA", "KWG", "JS", "TD", "NS"] },
  { n: 4,  ja: "熊谷",           en: "Kumagaya",           code: "",    lat: 36.1393, lon: 139.3900, mel: "hs-jrebell", tr: ["SKJ", "JU", "CHC"] },
  { n: 5,  ja: "本庄早稲田",     en: "Honjo-Waseda",       code: "",    lat: 36.2185, lon: 139.1795, mel: "hs-jrebell", tr: ["SKJ"] },
  { n: 6,  ja: "高崎",           en: "Takasaki",           code: "TKS", lat: 36.3229, lon: 139.0127, mel: "hs-sarabaseishun", back: "hs-greatmessenger", tr: ["SKJ", "JU", "JOL", "SNE", "HC", "JSD"] },
  { n: 7,  ja: "安中榛名",       en: "Annaka-Haruna",      code: "",    lat: 36.3627, lon: 138.8410, mel: "hs-jrebell", tr: [] },
  { n: 8,  ja: "軽井沢",         en: "Karuizawa",          code: "KRZ", lat: 36.3428, lon: 138.6353, mel: "hs-jrebell", tr: ["SNR"] },
  { n: 9,  ja: "佐久平",         en: "Sakudaira",          code: "",    lat: 36.2774, lon: 138.4625, mel: "hs-jrebell", tr: ["KUM"] },
  { n: 10, ja: "上田",           en: "Ueda",               code: "",    lat: 36.3966, lon: 138.2491, mel: "hs-jrebell", tr: ["SNR", "UDB"] },
  { n: 11, ja: "長野",           en: "Nagano",             code: "NGN", lat: 36.6431, lon: 138.1889, mel: "hs-shinanonokuni", tr: ["SNE", "SNO", "IIY", "SNR", "NGD"] },
  { n: 12, ja: "飯山",           en: "Iiyama",             code: "",    lat: 36.8456, lon: 138.3590, mel: "hs-furusato", tr: ["IIY"] },
  { n: 13, ja: "上越妙高",       en: "Joetsumyoko",        code: "",    lat: 37.0796, lon: 138.2567, side: "l", mel: "hs-natsuwakinu", tr: ["ETR"] },
  { n: 14, ja: "糸魚川",         en: "Itoigawa",           code: "",    lat: 37.0441, lon: 137.8617, mel: "hs-haruyokoi", tr: ["ETR", "OIT"] },
  { n: 15, ja: "黒部宇奈月温泉", en: "Kurobe-Unazukionsen", code: "",   lat: 36.8747, lon: 137.4810, mel: "hs-kirameki", tr: ["TCR"] },
  { n: 16, ja: "富山",           en: "Toyama",             code: "TYM", lat: 36.7013, lon: 137.2134, mel: "hs-toyama", tr: ["AIR", "TKH", "TCR", "TCT"] },
  { n: 17, ja: "新高岡",         en: "Shin-Takaoka",       code: "",    lat: 36.7280, lon: 137.0110, mel: "hs-shintakaoka", tr: ["JHN"] },
  { n: 18, ja: "金沢",           en: "Kanazawa",           code: "KNZ", lat: 36.5780, lon: 136.6480, mel: "hs-kanazawa", tr: ["IRI", "NNO", "HKA"] },
  { n: 19, ja: "小松",           en: "Komatsu",            code: "",    lat: 36.4028, lon: 136.4537, mel: "hs-komatsu", tr: ["IRI"] },
  { n: 20, ja: "加賀温泉",       en: "Kagaonsen",          code: "",    lat: 36.3159, lon: 136.3570, mel: "hs-kagaonsen", tr: ["IRI"] },
  { n: 21, ja: "芦原温泉",       en: "Awaraonsen",         code: "", side: "l",    lat: 36.2253, lon: 136.2289, mel: "hs-awaraonsen", tr: ["HPL"] },
  { n: 22, ja: "福井",           en: "Fukui",              code: "FKI", lat: 36.0623, lon: 136.2229, mel: "hs-yukyunoichijodani", tr: ["HPL", "KTB", "ECR", "FKR"] },
  { n: 23, ja: "越前たけふ",     en: "Echizen-Takefu",     code: "",    lat: 35.9206, lon: 136.2085, mel: "hs-echizentakefu", tr: [] },
  { n: 24, ja: "敦賀",           en: "Tsuruga",            code: "TRG", lat: 35.6455, lon: 136.0767, mel: "hs-koikoitsuruga", tr: ["HPL", "BWK", "OBM"] }
];
