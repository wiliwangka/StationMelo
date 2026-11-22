// 京阪本線 KH01 淀屋橋 → KH40 三条 + 鴨東線 KH41 神宮丸太町 → KH42 出町柳, one through page (north-east-bound order).
// The 中之島線 (KH51–KH54) leaves at 天満橋 and is not on this page. Read by ../shared/app.js. Coordinates are approximate.
// Transfer keys are in ../shared/lines.js (the Kansai block at the end).
window.LINE = {
  code: "KH", ja: "京阪本線", key: "khl", loop: false, done: "全駅！",
  map: { type: "fit", even: 1, H: 1100, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 30 }
};

// Display names for melody files in ../shared/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = KH number (01 淀屋橋 … 42 出町柳).
window.STATIONS = [
  { n: 1,  ann: false, ja: "淀屋橋",        en: "Yodoyabashi",              code: "", lat: 34.6926, lon: 135.5015, mel: null, tr: ["OMM"] },
  { n: 2,  ann: false, ja: "北浜",          en: "Kitahama",                 code: "", lat: 34.6905, lon: 135.5070, mel: null, tr: ["OMSK"] },
  { n: 3,  ann: false, ja: "天満橋",        en: "Temmabashi",               code: "", lat: 34.6898, lon: 135.5154, side: "l", mel: null, tr: ["KHN", "OMTN"] },
  { n: 4,  ann: false, ja: "京橋",          en: "Kyobashi",                 code: "", lat: 34.6965, lon: 135.5340, mel: null, tr: ["JWO", "JWH", "OMNG"] },
  { n: 5,  ann: false, ja: "野江",          en: "Noe",                      code: "", lat: 34.7083, lon: 135.5403, mel: null, tr: [] },
  { n: 6,  ann: false, ja: "関目",          en: "Sekime",                   code: "", lat: 34.7146, lon: 135.5455, mel: null, tr: ["OMIM"] },
  { n: 7,  ann: false, ja: "森小路",        en: "Morishoji",                code: "", lat: 34.7202, lon: 135.5530, mel: null, tr: [] },
  { n: 8,  ann: false, ja: "千林",          en: "Sembayashi",               code: "", lat: 34.7236, lon: 135.5582, mel: null, tr: [] },
  { n: 9,  ann: false, ja: "滝井",          en: "Takii",                    code: "", lat: 34.7271, lon: 135.5620, mel: null, tr: [] },
  { n: 10, ann: false, ja: "土居",          en: "Doi",                      code: "", lat: 34.7300, lon: 135.5650, mel: null, tr: [] },
  { n: 11, ann: false, ja: "守口市",        en: "Moriguchishi",             code: "", lat: 34.7365, lon: 135.5640, mel: null, tr: ["OMTN"] },
  { n: 12, ann: false, ja: "西三荘",        en: "Nishisanso",               code: "", lat: 34.7426, lon: 135.5715, mel: null, tr: [] },
  { n: 13, ann: false, ja: "門真市",        en: "Kadomashi",                code: "", lat: 34.7472, lon: 135.5815, mel: null, tr: ["OSMO"] },
  { n: 14, ann: false, ja: "古川橋",        en: "Furukawabashi",            code: "", lat: 34.7487, lon: 135.5920, mel: null, tr: [] },
  { n: 15, ann: false, ja: "大和田",        en: "Owada",                    code: "", lat: 34.7530, lon: 135.6010, mel: null, tr: [] },
  { n: 16, ann: false, ja: "萱島",          en: "Kayashima",                code: "", lat: 34.7570, lon: 135.6110, mel: null, tr: [] },
  { n: 17, ann: false, ja: "寝屋川市",      en: "Neyagawashi",              code: "", lat: 34.7660, lon: 135.6265, mel: null, tr: [] },
  { n: 18, ann: false, ja: "香里園",        en: "Korien",                   code: "", lat: 34.7840, lon: 135.6355, mel: null, tr: [] },
  { n: 19, ann: false, ja: "光善寺",        en: "Kozenji",                  code: "", lat: 34.7978, lon: 135.6445, mel: null, tr: [] },
  { n: 20, ann: false, ja: "枚方公園",      en: "Hirakatakoen",             code: "", lat: 34.8098, lon: 135.6440, mel: null, tr: [] },
  { n: 21, ann: false, ja: "枚方市",        en: "Hirakatashi",              code: "", lat: 34.8160, lon: 135.6505, mel: null, tr: ["KHO"] },
  { n: 22, ann: false, ja: "御殿山",        en: "Gotenyama",                code: "", lat: 34.8238, lon: 135.6590, mel: null, tr: [] },
  { n: 23, ann: false, ja: "牧野",          en: "Makino",                   code: "", lat: 34.8365, lon: 135.6745, mel: null, tr: [] },
  { n: 24, ann: false, ja: "樟葉",          en: "Kuzuha",                   code: "", lat: 34.8555, lon: 135.6790, mel: null, tr: [] },
  { n: 25, ann: false, ja: "橋本",          en: "Hashimoto",                code: "", lat: 34.8775, lon: 135.6870, mel: null, tr: [] },
  { n: 26, ann: false, ja: "石清水八幡宮",  en: "Iwashimizu-hachimangu",    code: "", lat: 34.8865, lon: 135.7010, mel: null, tr: [] },
  { n: 27, ann: false, ja: "淀",            en: "Yodo",                     code: "", lat: 34.9060, lon: 135.7240, mel: null, tr: [] },
  { n: 28, ann: false, ja: "中書島",        en: "Chushojima",               code: "", lat: 34.9244, lon: 135.7625, mel: null, tr: ["KHU"] },
  { n: 29, ann: false, ja: "伏見桃山",      en: "Fushimi-momoyama",         code: "", lat: 34.9325, lon: 135.7680, mel: null, tr: [] },
  { n: 30, ann: false, ja: "丹波橋",        en: "Tambabashi",               code: "", lat: 34.9387, lon: 135.7680, mel: null, tr: ["KIN"] },
  { n: 31, ann: false, ja: "墨染",          en: "Sumizome",                 code: "", lat: 34.9480, lon: 135.7690, mel: null, tr: [] },
  { n: 32, ann: false, ja: "藤森",          en: "Fujinomori",               code: "", lat: 34.9545, lon: 135.7700, mel: null, tr: [] },
  { n: 33, ann: false, ja: "龍谷大前深草",  en: "Ryukokudai-mae-fukakusa",  code: "", lat: 34.9625, lon: 135.7705, mel: null, tr: [] },
  { n: 34, ann: false, ja: "伏見稲荷",      en: "Fushimi-inari",            code: "", lat: 34.9678, lon: 135.7703, mel: null, tr: ["JWD"] },
  { n: 35, ann: false, ja: "鳥羽街道",      en: "Toba-kaido",               code: "", lat: 34.9740, lon: 135.7705, mel: null, tr: [] },
  { n: 36, ann: false, ja: "東福寺",        en: "Tofukuji",                 code: "", lat: 34.9815, lon: 135.7698, mel: null, tr: ["JWD"] },
  { n: 37, ann: false, ja: "七条",          en: "Shichijo",                 code: "", lat: 34.9895, lon: 135.7715, mel: null, tr: [] },
  { n: 38, ann: false, ja: "清水五条",      en: "Kiyomizu-gojo",            code: "", lat: 34.9960, lon: 135.7710, mel: null, tr: [] },
  { n: 39, ann: false, ja: "祇園四条",      en: "Gion-shijo",               code: "", lat: 35.0040, lon: 135.7720, mel: null, tr: ["HKK"] },
  { n: 40, ann: false, ja: "三条",          en: "Sanjo",                    code: "", lat: 35.0090, lon: 135.7725, mel: null, tr: ["KTZ"] },
  { n: 41, ann: false, ja: "神宮丸太町",    en: "Jingu-marutamachi",        code: "", lat: 35.0175, lon: 135.7720, mel: null, tr: [] },
  { n: 42, ann: false, ja: "出町柳",        en: "Demachiyanagi",            code: "", lat: 35.0300, lon: 135.7730, mel: null, tr: ["EIZ"] }
];
