// JR 南武線 JN01 川崎 → JN26 立川. Read by ../shared/app.js. Coordinates are approximate.
// The 浜川崎支線 (尻手–浜川崎) is not on this page.
window.LINE = {
  code: "JN", ja: "南武線", key: "jn", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.85, H: 900, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for the melody files in ../audio/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "../audio/announcements/nambu-line/NN - <en>.mp3", NN = position in riding order (01 川崎 … 26 立川).
window.STATIONS = [
  { n: 1,    ann: false, ja: "川崎",      en: "Kawasaki",            code: "KWS",  lat: 35.5313, lon: 139.6969, mel: null, tr: ["JK", "JT", "KK"] },
  { n: 2,    ann: false, ja: "尻手",      en: "Shitte",              code: "",     lat: 35.5360, lon: 139.6853, mel: null, tr: [] },
  { n: 3,    ann: false, ja: "矢向",      en: "Yako",                code: "",     lat: 35.5409, lon: 139.6798, mel: null, tr: [] },
  { n: 4,    ann: false, ja: "鹿島田",     en: "Kashimada",           code: "",     lat: 35.5513, lon: 139.6748, mel: null, tr: [] },
  { n: 5,    ann: false, ja: "平間",      en: "Hirama",              code: "",     lat: 35.5612, lon: 139.6697, mel: null, tr: [] },
  { n: 6,    ann: false, ja: "向河原",     en: "Mukaigawara",         code: "",     lat: 35.5712, lon: 139.6634, mel: null, tr: [] },
  { n: 7,    ann: false, ja: "武蔵小杉",    en: "Musashi-kosugi",      code: "",     lat: 35.5763, lon: 139.6596, mel: null, tr: ["JO", "JS", "TY", "MG"] },
  { n: 8,    ann: false, ja: "武蔵中原",    en: "Musashi-nakahara",    code: "",     lat: 35.5806, lon: 139.6462, mel: null, tr: [] },
  { n: 9,    ann: false, ja: "武蔵新城",    en: "Musashi-shinjo",      code: "",     lat: 35.5874, lon: 139.6304, mel: null, tr: [] },
  { n: 10,   ann: false, ja: "武蔵溝ノ口",   en: "Musashi-mizonokuchi", code: "",     lat: 35.5998, lon: 139.6107, mel: null, tr: ["DT", "OMT"] },
  { n: 11,   ann: false, ja: "津田山",     en: "Tsudayama",           code: "",     lat: 35.6060, lon: 139.5993, mel: null, tr: [] },
  { n: 12,   ann: false, ja: "久地",      en: "Kuji",                code: "",     lat: 35.6123, lon: 139.5880, mel: null, tr: [] },
  { n: 13,   ann: false, ja: "宿河原",     en: "Shukugawara",         code: "",     lat: 35.6168, lon: 139.5786, mel: null, tr: [] },
  { n: 14,   ann: false, ja: "登戸",      en: "Noborito",            code: "",     lat: 35.6206, lon: 139.5700, mel: null, tr: ["OH"] },
  { n: 15,   ann: false, ja: "中野島",     en: "Nakanoshima",         code: "",     lat: 35.6283, lon: 139.5508, mel: null, tr: [] },
  { n: 16,   ann: false, ja: "稲田堤",     en: "Inadazutsumi",        code: "",     lat: 35.6345, lon: 139.5321, mel: null, tr: ["KOS"] },
  { n: 17,   ann: false, ja: "矢野口",     en: "Yanokuchi",           code: "",     lat: 35.6404, lon: 139.5191, mel: null, tr: [] },
  { n: 18,   ann: false, ja: "稲城長沼",    en: "Inagi-naganuma",      code: "",     lat: 35.6447, lon: 139.5032, mel: null, tr: [] },
  { n: 19,   ann: false, ja: "南多摩",     en: "Minami-tama",         code: "",     lat: 35.6491, lon: 139.4885, mel: null, tr: [] },
  { n: 20,   ann: false, ja: "府中本町",    en: "Fuchu-hommachi",      code: "",     lat: 35.6656, lon: 139.4772, mel: null, tr: ["JM"] },
  { n: 21,   ann: false, ja: "分倍河原",    en: "Bubaigawara",         code: "",     lat: 35.6686, lon: 139.4685, mel: null, tr: ["KO"] },
  { n: 22,   ann: false, ja: "西府",      en: "Nishifu",             code: "",     lat: 35.6744, lon: 139.4567, mel: null, tr: [] },
  { n: 23,   ann: false, ja: "谷保",      en: "Yaho",                code: "",     lat: 35.6808, lon: 139.4473, mel: null, tr: [] },
  { n: 24,   ann: false, ja: "矢川",      en: "Yagawa",              code: "",     lat: 35.6876, lon: 139.4339, mel: null, tr: [] },
  { n: 25,   ann: false, ja: "西国立",     en: "Nishi-kunitachi",     code: "",     lat: 35.6930, lon: 139.4214, mel: null, tr: [] },
  { n: 26,   ann: false, ja: "立川",      en: "Tachikawa",           code: "TCK",  lat: 35.6981, lon: 139.4136, mel: null, tr: ["JC", "OM", "TT"] }
];
