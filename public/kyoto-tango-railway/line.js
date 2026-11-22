// 京都丹後鉄道 (丹鉄, WILLER TRAINS): 宮福線 福知山 → 宮津 (30.4 km), then 宮豊線 宮津 → 天橋立 → 豊岡 (58.9 km), with the
// 宮舞線 宮津 → 西舞鶴 (24.7 km) as a branch: `from: 13` joins 栗田 to 宮津 (index 13), so the map draws a "Y" and auto mode
// rides out to 豊岡, back to 宮津 and out to 西舞鶴. The 特急はしだて runs 京都–福知山–宮津–天橋立 over this line.
// No station numbers on the page (`n: null`). Coordinates from Wikidata (rounded); announcements in ride order.
window.LINE = {
  code: "", ja: "京都丹後鉄道", key: "ktr", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1, // announcements are numbered in ride order
  map: { type: "fit", even: 0.7, H: 900, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../shared/melodies/. None yet (no audio on the site for this line), so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, set `mel` and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = ride order (01 福知山 … 32 西舞鶴).
window.STATIONS = [
  { n: null, ann: false,           ja: "福知山",       en: "Fukuchiyama",                     code: "", lat: 35.2966, lon: 135.1185, mel: null, tr: ["JWE", "FKC"] },
  { n: null, ann: false,           ja: "福知山市民病院口",  en: "Fukuchiyama-shimin-byoinguchi",   code: "", lat: 35.3064, lon: 135.1084, mel: null, tr: [] },
  { n: null, ann: false,           ja: "荒河かしの木台",   en: "Aragakashinokidai",               code: "", lat: 35.3193, lon: 135.1057, mel: null, tr: [] },
  { n: null, ann: false,           ja: "牧",         en: "Maki",                            code: "", lat: 35.3381, lon: 135.1017, mel: null, tr: [] },
  { n: null, ann: false,           ja: "下天津",       en: "Shimo-Amazu",                     code: "", lat: 35.3598, lon: 135.1115, mel: null, tr: [] },
  { n: null, ann: false,           ja: "公庄",        en: "Gujo",                            code: "", lat: 35.3716, lon: 135.1289, mel: null, tr: [] },
  { n: null, ann: false,           ja: "大江",        en: "Oe",                              code: "", lat: 35.3889, lon: 135.1475, mel: null, tr: [] },
  { n: null, ann: false,           ja: "大江高校前",     en: "Oe-Kokomae",                      code: "", lat: 35.3953, lon: 135.1525, mel: null, tr: [] },
  { n: null, ann: false,           ja: "二俣",        en: "Futamata",                        code: "", lat: 35.4134, lon: 135.1543, mel: null, tr: [] },
  { n: null, ann: false,           ja: "大江山口内宮",    en: "Oeyamaguchi-Naiku",               code: "", lat: 35.4322, lon: 135.1583, mel: null, tr: [] },
  { n: null, ann: false,           ja: "辛皮",        en: "Karakawa",                        code: "", lat: 35.4624, lon: 135.1730, mel: null, tr: [] },
  { n: null, ann: false,           ja: "喜多",        en: "Kita",                            code: "", lat: 35.5094, lon: 135.1874, mel: null, tr: [] },
  { n: null, ann: false,           ja: "宮村",        en: "Miyamura",                        code: "", lat: 35.5232, lon: 135.1924, mel: null, tr: [] },
  { n: null, ann: false,           ja: "宮津",        en: "Miyazu",                          code: "", lat: 35.5349, lon: 135.1990, mel: null, tr: [] },
  { n: null, ann: false,           ja: "天橋立",       en: "Amanohashidate",                  code: "", lat: 35.5577, lon: 135.1829, mel: null, tr: [] },
  { n: null, ann: false,           ja: "岩滝口",       en: "Iwatakiguchi",                    code: "", lat: 35.5504, lon: 135.1515, mel: null, tr: [] },
  { n: null, ann: false,           ja: "与謝野",       en: "Yosano",                          code: "", lat: 35.5435, lon: 135.1264, mel: null, tr: [] },
  { n: null, ann: false,           ja: "京丹後大宮",     en: "Kyotango-Omiya",                  code: "", lat: 35.5793, lon: 135.0940, mel: null, tr: [] },
  { n: null, ann: false,           ja: "峰山",        en: "Mineyama",                        code: "", lat: 35.6263, lon: 135.0730, mel: null, tr: [] },
  { n: null, ann: false,           ja: "網野",        en: "Amino",                           code: "", lat: 35.6676, lon: 135.0251, mel: null, tr: [] },
  { n: null, ann: false,           ja: "夕日ヶ浦木津温泉",  en: "Yuhigaura-Kitsu-onsen",           code: "", lat: 35.6500, lon: 134.9725, mel: null, tr: [] },
  { n: null, ann: false,           ja: "小天橋",       en: "Shotenkyo",                       code: "", lat: 35.6305, lon: 134.9290, mel: null, tr: [] },
  { n: null, ann: false,           ja: "かぶと山",      en: "Kabutoyama",                      code: "", lat: 35.6069, lon: 134.9199, mel: null, tr: [] },
  { n: null, ann: false,           ja: "久美浜",       en: "Kumihama",                        code: "", lat: 35.6024, lon: 134.8950, mel: null, tr: [] },
  { n: null, ann: false,           ja: "コウノトリの郷",   en: "Konotori-no-sato",                code: "", lat: 35.5526, lon: 134.8350, mel: null, tr: [] },
  { n: null, ann: false,           ja: "豊岡",        en: "Toyooka",                         code: "", lat: 35.5449, lon: 134.8130, mel: null, tr: ["JWE"] },
  { n: null, ann: false, from: 13, ja: "栗田",        en: "Kunda",                           code: "", lat: 35.5435, lon: 135.2353, mel: null, tr: [] },
  { n: null, ann: false,           ja: "丹後由良",      en: "Tango-Yura",                      code: "", lat: 35.5159, lon: 135.2800, mel: null, tr: [] },
  { n: null, ann: false,           ja: "丹後神崎",      en: "Tango-Kanzaki",                   code: "", lat: 35.5064, lon: 135.2940, mel: null, tr: [] },
  { n: null, ann: false,           ja: "東雲",        en: "Shinonome",                       code: "", lat: 35.4750, lon: 135.2850, mel: null, tr: [] },
  { n: null, ann: false,           ja: "四所",        en: "Shisho",                          code: "", lat: 35.4464, lon: 135.2907, mel: null, tr: [] },
  { n: null, ann: false,           ja: "西舞鶴",       en: "Nishi-Maizuru",                   code: "", lat: 35.4419, lon: 135.3304, mel: null, tr: ["MZR"] }
];
