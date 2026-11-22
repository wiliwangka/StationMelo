// JR西日本 紀勢本線 和歌山 → 新宮 (下り order, 200.7 km, the "きのくに線" section the 特急くろしお runs on from
// 新大阪 / 天王寺 via the 阪和線). 和歌山市–紀和–和歌山 (also 紀勢本線) is left out; the 和歌山市 chip on the 南海本線 page
// opens this page at the nearest station. East of 新宮 the line is JR東海's (KSE). No station numbers: `n: null`.
// Coordinates from Wikidata (rounded). Announcements are numbered in ride order (01 和歌山 … 54 新宮).
// 特急くろしお stops (most trains): 和歌山, 海南, 箕島, 藤並, 湯浅, 御坊, 南部, 紀伊田辺, 白浜, 周参見, 串本, 古座, 太地, 紀伊勝浦, 新宮.
window.LINE = {
  code: "", ja: "紀勢本線 きのくに線", key: "kino", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1, // announcements are numbered in ride order
  map: { type: "fit", even: 0.85, H: 1100, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 30 }
};

// Display names for melody files in ../shared/melodies/. None yet (no audio on the site for this line), so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, set `mel` and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = ride order (01 和歌山 … 54 新宮).
window.STATIONS = [
  { n: null, ann: false,           ja: "和歌山",    en: "Wakayama",                        code: "", lat: 34.2321, lon: 135.1910, mel: null, tr: ["JWR", "WKN", "WKD"] },
  { n: null, ann: false,           ja: "宮前",     en: "Miyamae",                         code: "", lat: 34.2132, lon: 135.1888, mel: null, tr: [] },
  { n: null, ann: false,           ja: "紀三井寺",   en: "Kimiidera",                       code: "", lat: 34.1879, lon: 135.1877, mel: null, tr: [] },
  { n: null, ann: false,           ja: "黒江",     en: "Kuroe",                           code: "", lat: 34.1704, lon: 135.2101, mel: null, tr: [] },
  { n: null, ann: false,           ja: "海南",     en: "Kainan",                          code: "", lat: 34.1545, lon: 135.2142, mel: null, tr: [] },
  { n: null, ann: false,           ja: "冷水浦",    en: "Shimizuura",                      code: "", lat: 34.1419, lon: 135.1940, mel: null, tr: [] },
  { n: null, ann: false,           ja: "加茂郷",    en: "Kamogo",                          code: "", lat: 34.1257, lon: 135.1598, mel: null, tr: [] },
  { n: null, ann: false,           ja: "下津",     en: "Shimotsu",                        code: "", lat: 34.1081, lon: 135.1455, mel: null, tr: [] },
  { n: null, ann: false,           ja: "初島",     en: "Hatsushima",                      code: "", lat: 34.0998, lon: 135.1152, mel: null, tr: [] },
  { n: null, ann: false,           ja: "箕島",     en: "Minoshima",                       code: "", lat: 34.0853, lon: 135.1244, mel: null, tr: [] },
  { n: null, ann: false,           ja: "紀伊宮原",   en: "Kii-Miyahara",                    code: "", lat: 34.0782, lon: 135.1697, mel: null, tr: [] },
  { n: null, ann: false,           ja: "藤並",     en: "Fujinami",                        code: "", lat: 34.0579, lon: 135.1972, mel: null, tr: [] },
  { n: null, ann: false,           ja: "湯浅",     en: "Yuasa",                           code: "", lat: 34.0321, lon: 135.1800, mel: null, tr: [] },
  { n: null, ann: false,           ja: "広川ビーチ",  en: "Hirokawa Beach",                  code: "", lat: 34.0132, lon: 135.1629, mel: null, tr: [] },
  { n: null, ann: false,           ja: "紀伊由良",   en: "Kii-Yura",                        code: "", lat: 33.9689, lon: 135.1285, mel: null, tr: [] },
  { n: null, ann: false,           ja: "紀伊内原",   en: "Kii-Uchihara",                    code: "", lat: 33.9259, lon: 135.1452, mel: null, tr: [] },
  { n: null, ann: false,           ja: "御坊",     en: "Gobo",                            code: "", lat: 33.9077, lon: 135.1592, mel: null, tr: ["KSY"] },
  { n: null, ann: false,           ja: "道成寺",    en: "Dojoji",                          code: "", lat: 33.9112, lon: 135.1762, mel: null, tr: [] },
  { n: null, ann: false,           ja: "和佐",     en: "Wasa",                            code: "", lat: 33.8974, lon: 135.2070, mel: null, tr: [] },
  { n: null, ann: false,           ja: "稲原",     en: "Inahara",                         code: "", lat: 33.8528, lon: 135.2288, mel: null, tr: [] },
  { n: null, ann: false,           ja: "印南",     en: "Inami",                           code: "", lat: 33.8189, lon: 135.2201, mel: null, tr: [] },
  { n: null, ann: false,           ja: "切目",     en: "Kirime",                          code: "", lat: 33.7969, lon: 135.2412, mel: null, tr: [] },
  { n: null, ann: false,           ja: "岩代",     en: "Iwashiro",                        code: "", lat: 33.7804, lon: 135.2802, mel: null, tr: [] },
  { n: null, ann: false,           ja: "南部",     en: "Minabe",                          code: "", lat: 33.7668, lon: 135.3242, mel: null, tr: [] },
  { n: null, ann: false,           ja: "芳養",     en: "Haya",                            code: "", lat: 33.7474, lon: 135.3552, mel: null, tr: [] },
  { n: null, ann: false,           ja: "紀伊田辺",   en: "Kii-Tanabe",                      code: "", lat: 33.7338, lon: 135.3837, mel: null, tr: [] },
  { n: null, ann: false,           ja: "紀伊新庄",   en: "Kii-Shinjo",                      code: "", lat: 33.7210, lon: 135.4023, mel: null, tr: [] },
  { n: null, ann: false,           ja: "朝来",     en: "Asso",                            code: "", lat: 33.6962, lon: 135.4171, mel: null, tr: [] },
  { n: null, ann: false,           ja: "白浜",     en: "Shirahama",                       code: "", lat: 33.6758, lon: 135.3871, mel: null, tr: [] },
  { n: null, ann: false,           ja: "紀伊富田",   en: "Kii-Tonda",                       code: "", lat: 33.6527, lon: 135.3933, mel: null, tr: [] },
  { n: null, ann: false,           ja: "椿",      en: "Tsubaki",                         code: "", lat: 33.6099, lon: 135.4040, mel: null, tr: [] },
  { n: null, ann: false,           ja: "紀伊日置",   en: "Kii-Hiki",                        code: "", lat: 33.5850, lon: 135.4580, mel: null, tr: [] },
  { n: null, ann: false,           ja: "周参見",    en: "Susami",                          code: "", lat: 33.5477, lon: 135.4950, mel: null, tr: [] },
  { n: null, ann: false,           ja: "見老津",    en: "Mirozu",                          code: "", lat: 33.5153, lon: 135.5752, mel: null, tr: [] },
  { n: null, ann: false,           ja: "江住",     en: "Esumi",                           code: "", lat: 33.5092, lon: 135.6038, mel: null, tr: [] },
  { n: null, ann: false,           ja: "和深",     en: "Wabuka",                          code: "", lat: 33.5012, lon: 135.6550, mel: null, tr: [] },
  { n: null, ann: false,           ja: "田子",     en: "Tako",                            code: "", lat: 33.4902, lon: 135.6770, mel: null, tr: [] },
  { n: null, ann: false,           ja: "田並",     en: "Tanami",                          code: "", lat: 33.4880, lon: 135.7190, mel: null, tr: [] },
  { n: null, ann: false,           ja: "紀伊有田",   en: "Kii-Arita",                       code: "", lat: 33.4907, lon: 135.7364, mel: null, tr: [] },
  { n: null, ann: false,           ja: "串本",     en: "Kushimoto",                       code: "", lat: 33.4757, lon: 135.7816, mel: null, tr: [] },
  { n: null, ann: false,           ja: "紀伊姫",    en: "Kii-Hime",                        code: "", lat: 33.4974, lon: 135.7965, mel: null, tr: [] },
  { n: null, ann: false,           ja: "古座",     en: "Koza",                            code: "", lat: 33.5193, lon: 135.8209, mel: null, tr: [] },
  { n: null, ann: false,           ja: "紀伊田原",   en: "Kii-Tahara",                      code: "", lat: 33.5365, lon: 135.8683, mel: null, tr: [] },
  { n: null, ann: false,           ja: "紀伊浦神",   en: "Kii-Uragami",                     code: "", lat: 33.5606, lon: 135.8940, mel: null, tr: [] },
  { n: null, ann: false,           ja: "下里",     en: "Shimosato",                       code: "", lat: 33.5823, lon: 135.9220, mel: null, tr: [] },
  { n: null, ann: false,           ja: "太地",     en: "Taiji",                           code: "", lat: 33.5912, lon: 135.9270, mel: null, tr: [] },
  { n: null, ann: false,           ja: "湯川",     en: "Yukawa",                          code: "", lat: 33.6095, lon: 135.9250, mel: null, tr: [] },
  { n: null, ann: false,           ja: "紀伊勝浦",   en: "Kii-Katsuura",                    code: "", lat: 33.6283, lon: 135.9417, mel: null, tr: [] },
  { n: null, ann: false,           ja: "紀伊天満",   en: "Kii-Temma",                       code: "", lat: 33.6368, lon: 135.9345, mel: null, tr: [] },
  { n: null, ann: false,           ja: "那智",     en: "Nachi",                           code: "", lat: 33.6441, lon: 135.9365, mel: null, tr: [] },
  { n: null, ann: false,           ja: "宇久井",    en: "Ukui",                            code: "", lat: 33.6626, lon: 135.9720, mel: null, tr: [] },
  { n: null, ann: false,           ja: "紀伊佐野",   en: "Kii-Sano",                        code: "", lat: 33.6798, lon: 135.9702, mel: null, tr: [] },
  { n: null, ann: false,           ja: "三輪崎",    en: "Miwasaki",                        code: "", lat: 33.6895, lon: 135.9849, mel: null, tr: [] },
  { n: null, ann: false,           ja: "新宮",     en: "Shingu",                          code: "", lat: 33.7252, lon: 135.9944, mel: null, tr: ["KSE"] }
];
