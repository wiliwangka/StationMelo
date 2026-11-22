// 南海本線 NK01 難波 → NK45 和歌山市 (south-bound order). Read by ../shared/app.js. Coordinates are approximate.
// NK02 今宮戎 and NK04 萩ノ茶屋 have platforms on the 高野線 tracks only, and NK31 りんくうタウン / NK32 関西空港 are on
// the 空港線 (from 泉佐野), so those numbers are not on this page.
// Transfer keys are in ../shared/lines.js (the Kansai block at the end).
window.LINE = {
  code: "NK", ja: "南海本線", key: "nan", loop: false, done: "全駅！",
  map: { type: "fit", even: 1, H: 1100, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 58, hLabel: 80, hAngle: 45, hGap: 30 }
};

// Display names for melody files in ../shared/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = NK number (01 難波 … 45 和歌山市).
window.STATIONS = [
  { n: 1,  ann: false, ja: "難波",          en: "Namba",                code: "", lat: 34.6625, lon: 135.5017, mel: null, tr: ["NANK", "OMM", "OMYB", "OMSN", "KNR", "HNB", "JWQ"] },
  { n: 3,  ann: false, ja: "新今宮",        en: "Shin-Imamiya",         code: "", lat: 34.6500, lon: 135.5013, mel: null, tr: ["NANK", "JWO", "JWQ", "OMM", "OMSK", "HNK"] },
  { n: 5,  ann: false, ja: "天下茶屋",      en: "Tengachaya",           code: "", lat: 34.6370, lon: 135.4995, mel: null, tr: ["NANK", "OMSK"] },
  { n: 6,  ann: false, ja: "岸里玉出",      en: "Kishinosato-Tamade",   code: "", lat: 34.6310, lon: 135.4960, mel: null, tr: ["NANK", "NKS", "OMYB"] },
  { n: 7,  ann: false, ja: "粉浜",          en: "Kohama",               code: "", lat: 34.6205, lon: 135.4945, mel: null, tr: [] },
  { n: 8,  ann: false, ja: "住吉大社",      en: "Sumiyoshitaisha",      code: "", lat: 34.6120, lon: 135.4925, mel: null, tr: ["HNK"] },
  { n: 9,  ann: false, ja: "住ノ江",        en: "Suminoe",              code: "", lat: 34.6040, lon: 135.4880, mel: null, tr: [] },
  { n: 10, ann: false, ja: "七道",          en: "Shichido",             code: "", lat: 34.5930, lon: 135.4795, mel: null, tr: [] },
  { n: 11, ann: false, ja: "堺",            en: "Sakai",                code: "", lat: 34.5810, lon: 135.4690, mel: null, tr: [] },
  { n: 12, ann: false, ja: "湊",            en: "Minato",               code: "", lat: 34.5690, lon: 135.4635, mel: null, tr: [] },
  { n: 13, ann: false, ja: "石津川",        en: "Ishizugawa",           code: "", lat: 34.5570, lon: 135.4580, mel: null, tr: [] },
  { n: 14, ann: false, ja: "諏訪ノ森",      en: "Suwanomori",           code: "", lat: 34.5460, lon: 135.4540, mel: null, tr: [] },
  { n: 15, ann: false, ja: "浜寺公園",      en: "Hamaderakoen",         code: "", lat: 34.5395, lon: 135.4480, mel: null, tr: ["HNK"] },
  { n: 16, ann: false, ja: "羽衣",          en: "Hagoromo",             code: "", lat: 34.5330, lon: 135.4425, mel: null, tr: ["NKT", "JWR"] },
  { n: 17, ann: false, ja: "高石",          en: "Takaishi",             code: "", lat: 34.5225, lon: 135.4360, mel: null, tr: [] },
  { n: 18, ann: false, ja: "北助松",        en: "Kitasukematsu",        code: "", lat: 34.5120, lon: 135.4290, mel: null, tr: [] },
  { n: 19, ann: false, ja: "松ノ浜",        en: "Matsunohama",          code: "", lat: 34.5050, lon: 135.4240, mel: null, tr: [] },
  { n: 20, ann: false, ja: "泉大津",        en: "Izumiotsu",            code: "", lat: 34.5000, lon: 135.4110, mel: null, tr: [] },
  { n: 21, ann: false, ja: "忠岡",          en: "Tadaoka",              code: "", lat: 34.4880, lon: 135.4005, mel: null, tr: [] },
  { n: 22, ann: false, ja: "春木",          en: "Haruki",               code: "", lat: 34.4760, lon: 135.3905, mel: null, tr: [] },
  { n: 23, ann: false, ja: "和泉大宮",      en: "Izumiomiya",           code: "", lat: 34.4675, lon: 135.3810, mel: null, tr: [] },
  { n: 24, ann: false, ja: "岸和田",        en: "Kishiwada",            code: "", lat: 34.4610, lon: 135.3720, mel: null, tr: [] },
  { n: 25, ann: false, ja: "蛸地蔵",        en: "Takojizo",             code: "", lat: 34.4525, lon: 135.3615, mel: null, tr: [] },
  { n: 26, ann: false, ja: "貝塚",          en: "Kaizuka",              code: "", lat: 34.4385, lon: 135.3545, mel: null, tr: ["MZM"] },
  { n: 27, ann: false, ja: "二色浜",        en: "Nishikinohama",        code: "", lat: 34.4270, lon: 135.3400, mel: null, tr: [] },
  { n: 28, ann: false, ja: "鶴原",          en: "Tsuruhara",            code: "", lat: 34.4165, lon: 135.3220, mel: null, tr: [] },
  { n: 29, ann: false, ja: "井原里",        en: "Iharanosato",          code: "", lat: 34.4085, lon: 135.3110, mel: null, tr: [] },
  { n: 30, ann: false, ja: "泉佐野",        en: "Izumisano",            code: "", lat: 34.4060, lon: 135.3030, mel: null, tr: ["NKA"] },
  { n: 33, ann: false, ja: "羽倉崎",        en: "Hagurazaki",           code: "", lat: 34.3880, lon: 135.2850, mel: null, tr: [] },
  { n: 34, ann: false, ja: "吉見ノ里",      en: "Yoshiminosato",        code: "", lat: 34.3780, lon: 135.2710, mel: null, tr: [] },
  { n: 35, ann: false, ja: "岡田浦",        en: "Okadaura",             code: "", lat: 34.3690, lon: 135.2575, mel: null, tr: [] },
  { n: 36, ann: false, ja: "樽井",          en: "Tarui",                code: "", lat: 34.3605, lon: 135.2440, mel: null, tr: [] },
  { n: 37, ann: false, ja: "尾崎",          en: "Ozaki",                code: "", lat: 34.3500, lon: 135.2240, mel: null, tr: [] },
  { n: 38, ann: false, ja: "鳥取ノ荘",      en: "Tottorinosho",         code: "", lat: 34.3415, lon: 135.2060, mel: null, tr: [] },
  { n: 39, ann: false, ja: "箱作",          en: "Hakotsukuri",          code: "", lat: 34.3365, lon: 135.1830, mel: null, tr: [] },
  { n: 40, ann: false, ja: "淡輪",          en: "Tannowa",              code: "", lat: 34.3300, lon: 135.1590, mel: null, tr: [] },
  { n: 41, ann: false, ja: "みさき公園",    en: "Misakikoen",           code: "", lat: 34.3220, lon: 135.1440, mel: null, tr: ["NKD"] },
  { n: 42, ann: false, ja: "孝子",          en: "Kyoshi",               code: "", lat: 34.3065, lon: 135.1395, mel: null, tr: [] },
  { n: 43, ann: false, ja: "和歌山大学前",  en: "Wakayamadaigaku-mae",  code: "", lat: 34.2870, lon: 135.1460, side: "l", mel: null, tr: [] },
  { n: 44, ann: false, ja: "紀ノ川",        en: "Kinokawa",             code: "", lat: 34.2425, lon: 135.1730, mel: null, tr: ["NKK"] },
  { n: 45, ann: false, ja: "和歌山市",      en: "Wakayamashi",          code: "", lat: 34.2330, lon: 135.1740, mel: null, tr: ["NKK", "NKW", "JWK"] }
];
