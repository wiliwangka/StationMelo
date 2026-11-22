// 大阪メトロ御堂筋線 M11 江坂 → M30 なかもず (south-bound order). Read by ../shared/app.js. Coordinates are approximate.
// Transfers follow Osaka Metro's station table; walking-only links to stations under other names are left out,
// except where the two are joined underground (e.g. 梅田 / 東梅田 / 西梅田 / JR大阪 / 北新地). The Osaka Metro
// transfer keys (OMM, OMTN, OMYB, OMCH, OMSN, OMSK, OMNG, OMIM, OMPT) and the Kansai lines are in ../shared/lines.js.
// 北大阪急行 trains run through from 江坂 to 千里中央 and 箕面萱野 (M06–M10, not on this page).
window.LINE = {
  code: "M", ja: "御堂筋線", key: "omm", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.85, H: 900, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../shared/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = M number (11 江坂 … 30 なかもず).
window.STATIONS = [
  { n: 11, ann: false, ja: "江坂",      en: "Esaka",                    code: "", lat: 34.7577, lon: 135.4971, mel: null, tr: ["KTQ"] },
  { n: 12, ann: false, ja: "東三国",     en: "Higashi-Mikuni",           code: "", lat: 34.7453, lon: 135.4985, mel: null, tr: [] },
  { n: 13, ann: false, ja: "新大阪",     en: "Shin-Osaka",               code: "", lat: 34.7335, lon: 135.5002, mel: null, tr: ["SKT", "JWA", "JWF"] },
  { n: 14, ann: false, ja: "西中島南方",   en: "Nishinakajima-Minamigata", code: "", lat: 34.7262, lon: 135.4988, mel: null, tr: ["HKK"] },
  { n: 15, ann: false, ja: "中津",      en: "Nakatsu",                  code: "", lat: 34.7094, lon: 135.4966, mel: null, tr: [] },
  { n: 16, ann: false, ja: "梅田",      en: "Umeda",                    code: "", lat: 34.7029, lon: 135.4983, mel: null, tr: ["OMTN", "OMYB", "JWA", "JWO", "JWG", "JWH", "HKU", "HSM"] },
  { n: 17, ann: false, ja: "淀屋橋",     en: "Yodoyabashi",              code: "", lat: 34.6926, lon: 135.5015, mel: null, tr: ["KHL"] },
  { n: 18, ann: false, ja: "本町",      en: "Hommachi",                 code: "", lat: 34.6826, lon: 135.5010, mel: null, tr: ["OMYB", "OMCH"] },
  { n: 19, ann: false, ja: "心斎橋",     en: "Shinsaibashi",             code: "", lat: 34.6752, lon: 135.5007, mel: null, tr: ["OMNG", "OMYB"] },
  { n: 20, ann: false, ja: "なんば",     en: "Namba",                    code: "", lat: 34.6660, lon: 135.5012, mel: null, tr: ["OMYB", "OMSN", "NAN", "KNR", "HNB", "JWQ"] },
  { n: 21, ann: false, ja: "大国町",     en: "Daikokucho",               code: "", lat: 34.6527, lon: 135.4972, mel: null, tr: ["OMYB"] },
  { n: 22, ann: false, ja: "動物園前",    en: "Dobutsuen-mae",            code: "", lat: 34.6498, lon: 135.5058, mel: null, tr: ["OMSK", "JWO", "JWQ", "NAN", "HNK"] },
  { n: 23, ann: false, ja: "天王寺",     en: "Tennoji",                  code: "", lat: 34.6467, lon: 135.5131, mel: null, tr: ["OMTN", "JWO", "JWR", "JWQ", "KIM", "HNK"] },
  { n: 24, ann: false, ja: "昭和町",     en: "Showacho",                 code: "", lat: 34.6340, lon: 135.5180, mel: null, tr: [] },
  { n: 25, ann: false, ja: "西田辺",     en: "Nishitanabe",              code: "", lat: 34.6226, lon: 135.5180, mel: null, tr: [] },
  { n: 26, ann: false, ja: "長居",      en: "Nagai",                    code: "", lat: 34.6102, lon: 135.5142, mel: null, tr: ["JWR"] },
  { n: 27, ann: false, ja: "あびこ",     en: "Abiko",                    code: "", lat: 34.5998, lon: 135.5128, mel: null, tr: [] },
  { n: 28, ann: false, ja: "北花田",     en: "Kitahanada",               code: "", lat: 34.5850, lon: 135.5145, mel: null, tr: [] },
  { n: 29, ann: false, ja: "新金岡",     en: "Shinkanaoka",              code: "", lat: 34.5673, lon: 135.5170, mel: null, tr: [] },
  { n: 30, ann: false, ja: "なかもず",    en: "Nakamozu",                 code: "", lat: 34.5560, lon: 135.5034, mel: null, tr: ["NANK"] }
];
