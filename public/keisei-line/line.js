// 京成本線 KS01 京成上野 → KS42 成田空港 (下り order), plus the 押上線 (KS49 京成立石 → KS45 押上) as a branch from
// KS09 青砥. Read by ../shared/app.js. Coordinates are approximate. Station numbers follow Keisei's numbering
// (KS43–KS44 are the 東成田線, KS50–KS52 the 金町線, so they are not on this page).
// The branch stations come last; `from: 8` joins 京成立石 to 青砥 (index 8), so the map draws a "Y" and ◀ / ▶ and
// auto mode follow the track (◀ / ▶ at 青砥 open a branch picker; auto mode rides by station number, e.g. KS42 → KS01,
// then jumps to KS49 and rides down to KS45 押上, see app.js). The 押上 page link
// matters: the 都営浅草線 runs through onto the 押上線, so 浅草線 / 半蔵門線 押上 chips open this page there.
window.LINE = {
  code: "KS", ja: "京成本線", key: "ks", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  // No melody files yet, so the map's shared / special melody marking is given by hand (see melShare in core.js):
  // 京成 plays its standard melody almost everywhere; 四ツ木 (キャプテン翼's home town) has its own.
  melShare: { name: "京成 標準メロディ", special: { "四ツ木": "キャプテン翼メロディ" } },
  map: { type: "fit", even: 1, rot: -96, H: 1100, padT: 40, padB: 60, padX: 150, side: "r", hW: 600, hPadX: 50, hLabel: 80, hGap: 34 }
};

// Transfer lines only this page uses.
for (const [k, v] of Object.entries({
  KSOS: { kind: "fill", code: "KS", color: "#005aaa", ja: "京成押上線",            en: "Keisei Oshiage Line" },
  KSKM: { kind: "fill", code: "KS", color: "#005aaa", ja: "京成金町線",            en: "Keisei Kanamachi Line" },
  KSCB: { kind: "fill", code: "KS", color: "#005aaa", ja: "京成千葉線",            en: "Keisei Chiba Line" },
  KSMT: { kind: "fill", code: "KS", color: "#ee86a7", ja: "京成松戸線",            en: "Keisei Matsudo Line" },
  KSHS: { kind: "fill", code: "HS", color: "#00a5df", ja: "北総線",                en: "Hokusō Line" },
  KSSA: { kind: "fill", code: "KS", color: "#ff8800", ja: "成田スカイアクセス線",  en: "Narita Sky Access Line" },
  KSTH: { kind: "fill", code: "KS", color: "#005aaa", ja: "京成東成田線",          en: "Keisei Higashi-Narita Line" },
  TSK:  { kind: "fill", code: "TS", color: "#0f6cc3", ja: "東武スカイツリーライン", en: "Tōbu Skytree Line" },
  YM:   { kind: "fill", code: "",   color: "#e5007f", ja: "山万ユーカリが丘線",    en: "Yamaman Yūkarigaoka Line" },
  JNR:  { kind: "jr",   code: "",   color: "#a8a39d", ja: "成田線",                en: "Narita Line" }
})) if (!window.LINES[k]) window.LINES[k] = v;

// Display names for melody files in ../audio/melodies/ (none on the site yet, see below).
window.MELODIES = {};

// Keisei plays its own departure / approach chimes rather than per-station melodies; no audio is on the site yet,
// so every `mel` is null and every `ann` is false. Once William's files are in, set `mel` and drop `ann: false`.
// Announcements: "../audio/announcements/keisei-line/NN - <en>.mp3", NN = position in this list
// (01 京成上野 … 42 成田空港, then 43 京成立石 … 47 押上).
window.STATIONS = [
  { n: 1,  ann: false, side: "l", ja: "京成上野",     en: "Keisei Ueno",        code: "", lat: 35.7115, lon: 139.7735, mel: null, tr: ["SKH", "SKJ", "SKR", "SKY", "SKA", "JY", "JK", "JU", "JTK", "JJ", "G", "H"] },
  { n: 2,  ann: false, ja: "日暮里",       en: "Nippori",            code: "", lat: 35.7281, lon: 139.7707, mel: null, tr: ["JY", "JK", "JJ", "NT"] },
  { n: 3,  ann: false, ja: "新三河島",     en: "Shin-mikawashima",   code: "", lat: 35.7378, lon: 139.7775, mel: null, tr: [] },
  { n: 4,  ann: false, ja: "町屋",         en: "Machiya",            code: "", lat: 35.7425, lon: 139.7807, mel: null, tr: ["C", "SA"] },
  { n: 5,  ann: false, ja: "千住大橋",     en: "Senju-ohashi",       code: "", lat: 35.7424, lon: 139.7973, mel: null, tr: [] },
  { n: 6,  ann: false, ja: "京成関屋",     en: "Keisei Sekiya",      code: "", lat: 35.7436, lon: 139.8125, mel: null, tr: ["TSK"] },
  { n: 7,  ann: false, ja: "堀切菖蒲園",   en: "Horikiri-shobuen",   code: "", lat: 35.7477, lon: 139.8277, mel: null, tr: [] },
  { n: 8,  ann: false, ja: "お花茶屋",     en: "Ohanajaya",          code: "", lat: 35.7475, lon: 139.8398, mel: null, tr: [] },
  { n: 9,  ann: false, ja: "青砥",         en: "Aoto",               code: "", lat: 35.7458, lon: 139.8563, mel: null, tr: ["KSOS"] },
  { n: 10, ann: false, ja: "京成高砂",     en: "Keisei Takasago",    code: "", lat: 35.7505, lon: 139.8668, mel: null, tr: ["KSKM", "KSHS", "KSSA"] },
  { n: 11, ann: false, ja: "京成小岩",     en: "Keisei Koiwa",       code: "", lat: 35.7426, lon: 139.8846, mel: null, tr: [] },
  { n: 12, ann: false, ja: "江戸川",       en: "Edogawa",            code: "", lat: 35.7378, lon: 139.8962, mel: null, tr: [] },
  { n: 13, ann: false, ja: "国府台",       en: "Konodai",            code: "", lat: 35.7383, lon: 139.9016, mel: null, tr: [] },
  { n: 14, ann: false, ja: "市川真間",     en: "Ichikawamama",       code: "", lat: 35.7300, lon: 139.9104, mel: null, tr: [] },
  { n: 15, ann: false, ja: "菅野",         en: "Sugano",             code: "", lat: 35.7254, lon: 139.9168, mel: null, tr: [] },
  { n: 16, ann: false, ja: "京成八幡",     en: "Keisei Yawata",      code: "", lat: 35.7213, lon: 139.9259, mel: null, tr: ["S", "JB"] },
  { n: 17, ann: false, ja: "鬼越",         en: "Onigoe",             code: "", lat: 35.7176, lon: 139.9378, mel: null, tr: [] },
  { n: 18, ann: false, ja: "京成中山",     en: "Keisei Nakayama",    code: "", lat: 35.7148, lon: 139.9455, mel: null, tr: [] },
  { n: 19, ann: false, ja: "東中山",       en: "Higashi-nakayama",   code: "", lat: 35.7135, lon: 139.9528, mel: null, tr: [] },
  { n: 20, ann: false, ja: "京成西船",     en: "Keisei Nishifuna",   code: "", lat: 35.7101, lon: 139.9600, mel: null, tr: [] },
  { n: 21, ann: false, ja: "海神",         en: "Kaijin",             code: "", lat: 35.7058, lon: 139.9729, mel: null, tr: [] },
  { n: 22, ann: false, ja: "京成船橋",     en: "Keisei Funabashi",   code: "", lat: 35.6995, lon: 139.9855, mel: null, tr: ["JB", "JO", "TD"] },
  { n: 23, ann: false, ja: "大神宮下",     en: "Daijingushita",      code: "", lat: 35.6934, lon: 139.9981, mel: null, tr: [] },
  { n: 24, ann: false, ja: "船橋競馬場",   en: "Funabashikeibajo",   code: "", lat: 35.6893, lon: 140.0049, mel: null, tr: [] },
  { n: 25, ann: false, ja: "谷津",         en: "Yatsu",              code: "", lat: 35.6870, lon: 140.0168, mel: null, tr: [] },
  { n: 26, ann: false, ja: "京成津田沼",   en: "Keisei Tsudanuma",   code: "", lat: 35.6834, lon: 140.0244, mel: null, tr: ["KSCB", "KSMT"] },
  { n: 27, ann: false, ja: "京成大久保",   en: "Keisei Okubo",       code: "", lat: 35.6875, lon: 140.0466, mel: null, tr: [] },
  { n: 28, ann: false, ja: "実籾",         en: "Mimomi",             code: "", lat: 35.6886, lon: 140.0643, mel: null, tr: [] },
  { n: 29, ann: false, ja: "八千代台",     en: "Yachiyodai",         code: "", lat: 35.6990, lon: 140.0790, mel: null, tr: [] },
  { n: 30, ann: false, ja: "京成大和田",   en: "Keisei Owada",       code: "", lat: 35.7149, lon: 140.0997, mel: null, tr: [] },
  { n: 31, ann: false, ja: "勝田台",       en: "Katsutadai",         code: "", lat: 35.7154, lon: 140.1213, mel: null, tr: ["TR"] },
  { n: 32, ann: false, ja: "志津",         en: "Shizu",              code: "", lat: 35.7106, lon: 140.1421, mel: null, tr: [] },
  { n: 33, ann: false, ja: "ユーカリが丘", en: "Yukarigaoka",        code: "", lat: 35.7175, lon: 140.1606, mel: null, tr: ["YM"] },
  { n: 34, ann: false, ja: "京成臼井",     en: "Keisei Usui",        code: "", lat: 35.7222, lon: 140.1798, mel: null, tr: [] },
  { n: 35, ann: false, ja: "京成佐倉",     en: "Keisei Sakura",      code: "", lat: 35.7268, lon: 140.2242, mel: null, tr: [] },
  { n: 36, ann: false, ja: "大佐倉",       en: "Osakura",            code: "", lat: 35.7299, lon: 140.2401, mel: null, tr: [] },
  { n: 37, ann: false, ja: "京成酒々井",   en: "Keisei Shisui",      code: "", lat: 35.7311, lon: 140.2644, mel: null, tr: [] },
  { n: 38, ann: false, side: "l", ja: "宗吾参道",     en: "Sogosando",          code: "", lat: 35.7417, lon: 140.2891, mel: null, tr: [] },
  { n: 39, ann: false, ja: "公津の杜",     en: "Kozunomori",         code: "", lat: 35.7604, lon: 140.2986, mel: null, tr: [] },
  { n: 40, ann: false, ja: "京成成田",     en: "Keisei Narita",      code: "", lat: 35.7766, lon: 140.3132, mel: null, tr: ["KSTH", "JNR"] },
  { n: 41, ann: false, ja: "空港第2ビル",  en: "Airport Terminal 2", code: "", lat: 35.7731, lon: 140.3876, mel: null, tr: ["KSSA", "JNR"] },
  { n: 42, ann: false, side: "l", ja: "成田空港",     en: "Narita Airport",     code: "", lat: 35.7641, lon: 140.3863, mel: null, tr: ["KSSA", "JNR"] },
  // 押上線, riding out from 青砥
  { n: 49, ann: false, side: "l", from: 8, ja: "京成立石", en: "Keisei Tateishi",   code: "", lat: 35.7380, lon: 139.8478, mel: null, tr: [] },
  { n: 48, ann: false, side: "l", ja: "四ツ木",       en: "Yotsugi",            code: "", lat: 35.7330, lon: 139.8360, mel: null, tr: [] },
  { n: 47, ann: false, side: "l", ja: "八広",         en: "Yahiro",             code: "", lat: 35.7265, lon: 139.8287, mel: null, tr: [] },
  { n: 46, ann: false, side: "l", ja: "京成曳舟",     en: "Keisei Hikifune",    code: "", lat: 35.7195, lon: 139.8186, mel: null, tr: [] },
  { n: 45, ann: false, side: "l", ja: "押上",         en: "Oshiage",            code: "", lat: 35.7104, lon: 139.8130, mel: null, tr: ["A", "Z", "TSK"], thru: ["A"] }
];
