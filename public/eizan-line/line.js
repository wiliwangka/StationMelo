// 叡山電車 (叡電): 叡山本線 E01 出町柳 → E06 宝ケ池, then the 鞍馬線 E09 八幡前 → E17 鞍馬 (the きらら route) as the
// main line, with the rest of the 叡山本線 (E07 三宅八幡, E08 八瀬比叡山口) as a branch from 宝ケ池 (`from: 5`).
// 叡山本線 5.6 km + 鞍馬線 8.8 km. Coordinates from Wikidata (rounded); announcements in ride order.
window.LINE = {
  code: "E", ja: "叡山電車", key: "eiz", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1, // announcements are numbered in ride order
  map: { type: "fit", even: 0.6, H: 640, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 58, hLabel: 80, hGap: 18 }
};

// Display names for melody files in ../shared/melodies/. None yet (no audio on the site for this line), so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, set `mel` and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = ride order (01 出町柳 … 17 八瀬比叡山口).
window.STATIONS = [
  { n: 1, ann: false,              ja: "出町柳",        en: "Demachiyanagi",                   code: "", lat: 35.0305, lon: 135.7733, mel: null, tr: ["KHL"] },
  { n: 2, ann: false,              ja: "元田中",        en: "Mototanaka",                      code: "", lat: 35.0349, lon: 135.7809, mel: null, tr: [] },
  { n: 3, ann: false,              ja: "茶山・京都芸術大学",  en: "Chayama-Kyoto Geijutsu Daigaku",  code: "", lat: 35.0381, lon: 135.7845, mel: null, tr: [] },
  { n: 4, ann: false,              ja: "一乗寺",        en: "Ichijoji",                        code: "", lat: 35.0441, lon: 135.7874, mel: null, tr: [] },
  { n: 5, ann: false,              ja: "修学院",        en: "Shugakuin",                       code: "", lat: 35.0504, lon: 135.7905, mel: null, tr: [] },
  { n: 6, ann: false,              ja: "宝ケ池",        en: "Takaragaike",                     code: "", lat: 35.0582, lon: 135.7924, mel: null, tr: [] },
  { n: 9, ann: false,              ja: "八幡前",        en: "Hachiman-mae",                    code: "", lat: 35.0664, lon: 135.7925, mel: null, tr: [] },
  { n: 10, ann: false,             ja: "岩倉",         en: "Iwakura",                         code: "", lat: 35.0713, lon: 135.7866, mel: null, tr: [] },
  { n: 11, ann: false,             ja: "木野",         en: "Kino",                            code: "", lat: 35.0709, lon: 135.7766, mel: null, tr: [] },
  { n: 12, ann: false,             ja: "京都精華大前",     en: "Kyoto Seika-dai-mae",             code: "", lat: 35.0731, lon: 135.7688, mel: null, tr: [] },
  { n: 13, ann: false,             ja: "二軒茶屋",       en: "Nikenchaya",                      code: "", lat: 35.0778, lon: 135.7658, mel: null, tr: [] },
  { n: 14, ann: false,             ja: "市原",         en: "Ichihara",                        code: "", lat: 35.0883, lon: 135.7631, mel: null, tr: [] },
  { n: 15, ann: false,             ja: "二ノ瀬",        en: "Ninose",                          code: "", lat: 35.0981, lon: 135.7625, mel: null, tr: [] },
  { n: 16, ann: false,             ja: "貴船口",        en: "Kibuneguchi",                     code: "", lat: 35.1059, lon: 135.7639, mel: null, tr: [] },
  { n: 17, ann: false,             ja: "鞍馬",         en: "Kurama",                          code: "", lat: 35.1130, lon: 135.7725, mel: null, tr: ["KRC"] },
  { n: 7, ann: false, from: 5,     ja: "三宅八幡",       en: "Miyake-Hachiman",                 code: "", lat: 35.0624, lon: 135.7962, mel: null, tr: [] },
  { n: 8, ann: false,              ja: "八瀬比叡山口",     en: "Yase-Hieizanguchi",               code: "", lat: 35.0652, lon: 135.8085, mel: null, tr: ["EZC"] }
];
