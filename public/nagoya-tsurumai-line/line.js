// 名古屋市営地下鉄鶴舞線 T01 上小田井 → T20 赤池 (north-west → south-east). Read by ../shared/app.js. Coordinates are approximate.
// Station names follow the 2023 renamings (太閤通, 名古屋城, 熱田神宮伝馬町, 熱田神宮西). Transfers list the lines
// that share the station (栄 ↔ 名鉄瀬戸線 栄町 counts as one interchange).

window.LINE = {
  code: "T", ja: "鶴舞線", key: "ngt", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.8, H: 760, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 46, hLabel: 80, hGap: 30 }
};

// Display names for melody files in ../audio/melodies/. None yet: the audio folder has no melody for this line,
// so every `mel` is null.
window.MELODIES = {};

// Announcements: William's final audio folder (2026-12-12), one for every station.
// Announcements: "../audio/announcements/nagoya-tsurumai-line/NN - <en>.mp3", NN = T number (上小田井 01 … 赤池 20).
// Melodies (2026-12-13): William's departure-melody folder. `mel` is the tune heard riding ▶, `back` riding ◀ (where the two differ).
Object.assign(window.MELODIES, {
  "ngt-dcfe27": "サンライト (接近メロディ 赤池方面)",
  "ngt-ce5b46": "ファンタジー (接近メロディ 上小田井方面)"
});
window.STATIONS = [
  { n: 1,  ja: "上小田井",      en: "Kami Otai",            code: "", lat: 35.2128, lon: 136.8705, mel: "ngt-dcfe27", tr: ["MIY"], thru: ["MIY"] },
  { n: 2,  ja: "庄内緑地公園",  en: "Shonai Ryokuchi Koen", code: "", lat: 35.2035, lon: 136.8762, mel: "ngt-dcfe27", back: "ngt-ce5b46", tr: [] },
  { n: 3,  ja: "庄内通",        en: "Shonai-dori",          code: "", lat: 35.1967, lon: 136.8858, mel: "ngt-dcfe27", back: "ngt-ce5b46", tr: [] },
  { n: 4,  ja: "浄心",          en: "Joshin",               code: "", lat: 35.1872, lon: 136.8920, mel: "ngt-dcfe27", back: "ngt-ce5b46", tr: [] },
  { n: 5,  ja: "浅間町",        en: "Sengencho",            code: "", lat: 35.1806, lon: 136.8946, mel: "ngt-dcfe27", back: "ngt-ce5b46", tr: [] },
  { n: 6,  ja: "丸の内",        en: "Marunouchi",           code: "", lat: 35.1749, lon: 136.8975, mel: "ngt-dcfe27", back: "ngt-ce5b46", tr: ["NSD"] },
  { n: 7,  ja: "伏見",          en: "Fushimi",              code: "", lat: 35.1689, lon: 136.8977, mel: "ngt-dcfe27", back: "ngt-ce5b46", tr: ["NHG"] },
  { n: 8,  ja: "大須観音",      en: "Osu Kannon",           code: "", lat: 35.1598, lon: 136.8972, mel: "ngt-dcfe27", back: "ngt-ce5b46", tr: [] },
  { n: 9,  ja: "上前津",        en: "Kamimaezu",            code: "", lat: 35.1585, lon: 136.9055, mel: "ngt-dcfe27", back: "ngt-ce5b46", tr: ["NMJ"] },
  { n: 10, ja: "鶴舞",          en: "Tsurumai",             code: "", lat: 35.1563, lon: 136.9177, mel: "ngt-dcfe27", back: "ngt-ce5b46", tr: ["CFC"] },
  { n: 11, ja: "荒畑",          en: "Arahata",              code: "", lat: 35.1513, lon: 136.9254, mel: "ngt-dcfe27", back: "ngt-ce5b46", tr: [] },
  { n: 12, ja: "御器所",        en: "Gokiso",               code: "", lat: 35.1474, lon: 136.9331, mel: "ngt-dcfe27", back: "ngt-ce5b46", tr: ["NSD"] },
  { n: 13, ja: "川名",          en: "Kawana",               code: "", lat: 35.1434, lon: 136.9418, mel: "ngt-dcfe27", back: "ngt-ce5b46", tr: [] },
  { n: 14, ja: "いりなか",      en: "Irinaka",              code: "", lat: 35.1402, lon: 136.9518, mel: "ngt-dcfe27", back: "ngt-ce5b46", tr: [] },
  { n: 15, ja: "八事",          en: "Yagoto",               code: "", lat: 35.1374, lon: 136.9622, mel: "ngt-dcfe27", back: "ngt-ce5b46", tr: ["NMJ"] },
  { n: 16, ja: "塩釜口",        en: "Shiogamaguchi",        code: "", lat: 35.1341, lon: 136.9754, mel: "ngt-dcfe27", back: "ngt-ce5b46", tr: [] },
  { n: 17, ja: "植田",          en: "Ueda",                 code: "", lat: 35.1298, lon: 136.9858, mel: "ngt-dcfe27", back: "ngt-ce5b46", tr: [] },
  { n: 18, ja: "原",            en: "Hara",                 code: "", lat: 35.1258, lon: 136.9978, mel: "ngt-dcfe27", back: "ngt-ce5b46", tr: [] },
  { n: 19, ja: "平針",          en: "Hirabari",             code: "", lat: 35.1205, lon: 137.0094, mel: "ngt-dcfe27", back: "ngt-ce5b46", tr: [] },
  { n: 20, ja: "赤池",          en: "Akaike",               code: "", lat: 35.1153, lon: 137.0225, mel: "ngt-ce5b46", tr: ["MTY"], thru: ["MTY"] }
];
