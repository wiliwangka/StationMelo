// 近鉄難波線 + 奈良線, one through page: A01 大阪難波 → A06 布施 → A28 近鉄奈良 (east-bound order). 大阪難波–大阪上本町 is
// the 難波線 and 大阪上本町–布施 runs beside the 大阪線; A22–A25 are on the 京都線 side of 大和西大寺, so the numbers skip.
// 阪神なんば線 trains run through from 神戸三宮 to 近鉄奈良. Read by ../shared/app.js. Coordinates are approximate.
// Transfer keys are in ../shared/lines.js (the Kansai block at the end).
window.LINE = {
  code: "A", ja: "近鉄奈良線", key: "knr", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.85, H: 900, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../shared/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = A number (01 大阪難波 … 21 菖蒲池, 26 大和西大寺 … 28 近鉄奈良).
window.STATIONS = [
  { n: 1,  ann: false, ja: "大阪難波",    en: "Osaka-Namba",           code: "", lat: 34.6667, lon: 135.5000, mel: null, tr: ["HNB", "OMM", "OMYB", "OMSN", "NAN", "NANK", "JWQ"], thru: ["HNB"] },
  { n: 2,  ann: false, ja: "近鉄日本橋",  en: "Kintetsu-Nippombashi",  code: "", lat: 34.6665, lon: 135.5060, mel: null, tr: ["OMSN", "OMSK"] },
  { n: 3,  ann: false, ja: "大阪上本町",  en: "Osaka-Uehommachi",      code: "", lat: 34.6655, lon: 135.5205, mel: null, tr: ["KIO", "OMTN", "OMSN"] },
  { n: 4,  ann: false, ja: "鶴橋",        en: "Tsuruhashi",            code: "", lat: 34.6656, lon: 135.5300, mel: null, tr: ["JWO", "KIO", "OMSN"] },
  { n: 5,  ann: false, ja: "今里",        en: "Imazato",               code: "", lat: 34.6660, lon: 135.5395, mel: null, tr: ["KIO"] },
  { n: 6,  ann: false, ja: "布施",        en: "Fuse",                  code: "", lat: 34.6640, lon: 135.5650, mel: null, tr: ["KIO"] },
  { n: 7,  ann: false, ja: "河内永和",    en: "Kawachi-Eiwa",          code: "", lat: 34.6680, lon: 135.5765, mel: null, tr: ["JWF"] },
  { n: 8,  ann: false, ja: "河内小阪",    en: "Kawachi-Kosaka",        code: "", lat: 34.6700, lon: 135.5870, mel: null, tr: [] },
  { n: 9,  ann: false, ja: "八戸ノ里",    en: "Yaenosato",             code: "", lat: 34.6720, lon: 135.5995, mel: null, tr: [] },
  { n: 10, ann: false, ja: "若江岩田",    en: "Wakae-Iwata",           code: "", lat: 34.6735, lon: 135.6115, mel: null, tr: [] },
  { n: 11, ann: false, ja: "河内花園",    en: "Kawachi-Hanazono",      code: "", lat: 34.6745, lon: 135.6215, mel: null, tr: [] },
  { n: 12, ann: false, ja: "東花園",      en: "Higashi-Hanazono",      code: "", lat: 34.6765, lon: 135.6325, mel: null, tr: [] },
  { n: 13, ann: false, ja: "瓢箪山",      en: "Hyotan-yama",           code: "", lat: 34.6790, lon: 135.6475, mel: null, tr: [] },
  { n: 14, ann: false, ja: "枚岡",        en: "Hiraoka",               code: "", lat: 34.6800, lon: 135.6560, mel: null, tr: [] },
  { n: 15, ann: false, ja: "額田",        en: "Nukata",                code: "", lat: 34.6820, lon: 135.6640, mel: null, tr: [] },
  { n: 16, ann: false, ja: "石切",        en: "Ishikiri",              code: "", lat: 34.6890, lon: 135.6745, mel: null, tr: [] },
  { n: 17, ann: false, ja: "生駒",        en: "Ikoma",                 code: "", lat: 34.6920, lon: 135.7005, mel: null, tr: ["KIK", "KIG"] },
  { n: 18, ann: false, ja: "東生駒",      en: "Higashi-Ikoma",         code: "", lat: 34.6905, lon: 135.7155, mel: null, tr: [] },
  { n: 19, ann: false, ja: "富雄",        en: "Tomio",                 code: "", lat: 34.6925, lon: 135.7410, mel: null, tr: [] },
  { n: 20, ann: false, ja: "学園前",      en: "Gakuen-mae",            code: "", lat: 34.6965, lon: 135.7595, mel: null, tr: [] },
  { n: 21, ann: false, ja: "菖蒲池",      en: "Ayameike",              code: "", lat: 34.6955, lon: 135.7700, mel: null, tr: [] },
  { n: 26, ann: false, ja: "大和西大寺",  en: "Yamato-Saidaiji",       code: "", lat: 34.6935, lon: 135.7835, mel: null, tr: ["KKY"] },
  { n: 27, ann: false, ja: "新大宮",      en: "Shin-Omiya",            code: "", lat: 34.6870, lon: 135.8110, mel: null, tr: [] },
  { n: 28, ann: false, ja: "近鉄奈良",    en: "Kintetsu-Nara",         code: "", lat: 34.6840, lon: 135.8275, mel: null, tr: [] }
];
