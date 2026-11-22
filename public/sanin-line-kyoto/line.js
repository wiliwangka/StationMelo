// JR西日本 山陰本線 京都 → 城崎温泉 (下り order, 158.0 km): the 嵯峨野線 JR-E01 京都 – E16 園部, then the unnumbered
// stations past 園部 (`n: null`) via 綾部 and 福知山 to 城崎温泉, the route of the 特急きのさき and (to 福知山) はしだて.
// Coordinates from Wikidata (rounded). Announcements are numbered in ride order (01 京都 … 41 城崎温泉).
window.LINE = {
  code: "E", ja: "山陰本線 嵯峨野線", key: "snk", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1, // announcements are numbered in ride order
  map: { type: "fit", even: 0.85, H: 1000, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 30 }
};

// Display names for melody files in ../shared/melodies/. None yet (no audio on the site for this line), so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, set `mel` and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = ride order (01 京都 … 41 城崎温泉).
window.STATIONS = [
  { pre: "E", n: 1, ann: false,    ja: "京都",      en: "Kyoto",                           code: "", lat: 34.9857, lon: 135.7586, mel: null, tr: ["SKT", "JWA", "JWB", "JWD", "KMK", "KIN"] },
  { pre: "E", n: 2, ann: false,    ja: "梅小路京都西",  en: "Umekoji-Kyotonishi",              code: "", lat: 34.9888, lon: 135.7432, mel: null, tr: [] },
  { pre: "E", n: 3, ann: false,    ja: "丹波口",     en: "Tambaguchi",                      code: "", lat: 34.9954, lon: 135.7420, mel: null, tr: [] },
  { pre: "E", n: 4, ann: false,    ja: "二条",      en: "Nijo",                            code: "", lat: 35.0110, lon: 135.7417, mel: null, tr: ["KTZ"] },
  { pre: "E", n: 5, ann: false,    ja: "円町",      en: "Emmachi",                         code: "", lat: 35.0182, lon: 135.7306, mel: null, tr: [] },
  { pre: "E", n: 6, ann: false,    ja: "花園",      en: "Hanazono",                        code: "", lat: 35.0186, lon: 135.7178, mel: null, tr: [] },
  { pre: "E", n: 7, ann: false,    ja: "太秦",      en: "Uzumasa",                         code: "", lat: 35.0171, lon: 135.7010, mel: null, tr: [] },
  { pre: "E", n: 8, ann: false,    ja: "嵯峨嵐山",    en: "Saga-Arashiyama",                 code: "", lat: 35.0187, lon: 135.6813, mel: null, tr: ["SGK", "RDN"] },
  { pre: "E", n: 9, ann: false,    ja: "保津峡",     en: "Hozukyo",                         code: "", lat: 35.0230, lon: 135.6403, mel: null, tr: [] },
  { pre: "E", n: 10, ann: false,   ja: "馬堀",      en: "Umahori",                         code: "", lat: 35.0106, lon: 135.6020, mel: null, tr: ["SGK"] },
  { pre: "E", n: 11, ann: false,   ja: "亀岡",      en: "Kameoka",                         code: "", lat: 35.0166, lon: 135.5825, mel: null, tr: [] },
  { pre: "E", n: 12, ann: false,   ja: "並河",      en: "Namikawa",                        code: "", lat: 35.0325, lon: 135.5549, mel: null, tr: [] },
  { pre: "E", n: 13, ann: false,   ja: "千代川",     en: "Chiyokawa",                       code: "", lat: 35.0488, lon: 135.5482, mel: null, tr: [] },
  { pre: "E", n: 14, ann: false,   ja: "八木",      en: "Yagi",                            code: "", lat: 35.0692, lon: 135.5317, mel: null, tr: [] },
  { pre: "E", n: 15, ann: false,   ja: "吉富",      en: "Yoshitomi",                       code: "", lat: 35.0919, lon: 135.4990, mel: null, tr: [] },
  { pre: "E", n: 16, ann: false,   ja: "園部",      en: "Sonobe",                          code: "", lat: 35.1026, lon: 135.4832, mel: null, tr: [] },
  { n: null, ann: false,           ja: "船岡",      en: "Funaoka",                         code: "", lat: 35.1335, lon: 135.4918, mel: null, tr: [] },
  { n: null, ann: false,           ja: "日吉",      en: "Hiyoshi",                         code: "", lat: 35.1629, lon: 135.5032, mel: null, tr: [] },
  { n: null, ann: false,           ja: "鍼灸大学前",   en: "Shinkyu-Daigakumae",              code: "", lat: 35.1792, lon: 135.4898, mel: null, tr: [] },
  { n: null, ann: false,           ja: "胡麻",      en: "Goma",                            code: "", lat: 35.1953, lon: 135.4686, mel: null, tr: [] },
  { n: null, ann: false,           ja: "下山",      en: "Shimoyama",                       code: "", lat: 35.2122, lon: 135.4227, mel: null, tr: [] },
  { n: null, ann: false,           ja: "和知",      en: "Wachi",                           code: "", lat: 35.2611, lon: 135.3991, mel: null, tr: [] },
  { n: null, ann: false,           ja: "安栖里",     en: "Aseri",                           code: "", lat: 35.2661, lon: 135.3853, mel: null, tr: [] },
  { n: null, ann: false,           ja: "立木",      en: "Tachiki",                         code: "", lat: 35.2743, lon: 135.3373, mel: null, tr: [] },
  { n: null, ann: false,           ja: "山家",      en: "Yamaga",                          code: "", lat: 35.2938, lon: 135.3186, mel: null, tr: [] },
  { n: null, ann: false,           ja: "綾部",      en: "Ayabe",                           code: "", lat: 35.3021, lon: 135.2526, mel: null, tr: ["MZR"] },
  { n: null, ann: false,           ja: "高津",      en: "Takatsu",                         code: "", lat: 35.3051, lon: 135.2077, mel: null, tr: [] },
  { n: null, ann: false,           ja: "石原",      en: "Isa",                             code: "", lat: 35.3010, lon: 135.1808, mel: null, tr: [] },
  { n: null, ann: false,           ja: "福知山",     en: "Fukuchiyama",                     code: "", lat: 35.2966, lon: 135.1185, mel: null, tr: ["FKC", "KTR"] },
  { n: null, ann: false,           ja: "上川口",     en: "Kamikawaguchi",                   code: "", lat: 35.3296, lon: 135.0730, mel: null, tr: [] },
  { n: null, ann: false,           ja: "下夜久野",    en: "Shimo-Yakuno",                    code: "", lat: 35.3202, lon: 134.9980, mel: null, tr: [] },
  { n: null, ann: false,           ja: "上夜久野",    en: "Kami-Yakuno",                     code: "", lat: 35.3418, lon: 134.9317, mel: null, tr: [] },
  { n: null, ann: false,           ja: "梁瀬",      en: "Yanase",                          code: "", lat: 35.3228, lon: 134.8807, mel: null, tr: [] },
  { n: null, ann: false,           ja: "和田山",     en: "Wadayama",                        code: "", lat: 35.3412, lon: 134.8518, mel: null, tr: ["BTN"] },
  { n: null, ann: false,           ja: "養父",      en: "Yabu",                            code: "", lat: 35.3709, lon: 134.8117, mel: null, tr: [] },
  { n: null, ann: false,           ja: "八鹿",      en: "Yoka",                            code: "", lat: 35.4144, lon: 134.7814, mel: null, tr: [] },
  { n: null, ann: false,           ja: "江原",      en: "Ebara",                           code: "", lat: 35.4695, lon: 134.7758, mel: null, tr: [] },
  { n: null, ann: false,           ja: "国府",      en: "Kokufu",                          code: "", lat: 35.4964, lon: 134.8002, mel: null, tr: [] },
  { n: null, ann: false,           ja: "豊岡",      en: "Toyooka",                         code: "", lat: 35.5449, lon: 134.8130, mel: null, tr: ["KTR"] },
  { n: null, ann: false,           ja: "玄武洞",     en: "Gembudo",                         code: "", lat: 35.5887, lon: 134.7993, mel: null, tr: [] },
  { n: null, ann: false,           ja: "城崎温泉",    en: "Kinosaki Onsen",                  code: "", lat: 35.6238, lon: 134.8134, mel: null, tr: [] }
];
