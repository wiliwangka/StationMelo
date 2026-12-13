// 阪急神戸線 HK01 大阪梅田 → HK16 神戸三宮 (west-bound order). Read by ../shared/app.js. Coordinates are approximate.
// 大阪梅田–十三 is shared with the 宝塚線 and 京都線 (three pairs of tracks side by side); trains run on past
// 神戸三宮 over the 神戸高速線 to 新開地 (not on this page).
// Transfer keys are in ../shared/lines.js (the Kansai block at the end).
window.LINE = {
  code: "HK", ja: "阪急神戸線", key: "hkkb", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.85, H: 900, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../audio/melodies/.
window.MELODIES = {
  "mel-aa755dbf": "大阪梅田 発車メロディ (神戸線)",
};

// Announcements: William's final audio folder (2026-12-12), one for every station.
// Announcements: "../audio/announcements/hankyu-kobe-line/NN - <en>.mp3", NN = HK number (01 大阪梅田 … 16 神戸三宮).
// Melodies (2026-12-13): William's departure-melody folder. `mel` is the tune heard riding ▶, `back` riding ◀ (where the two differ).
Object.assign(window.MELODIES, {
  "hkkb-11e332": "接近メロディ (approach, line-wide)"
});
window.STATIONS = [
  { n: 1,  ja: "大阪梅田",  en: "Osaka-umeda",            code: "", lat: 34.7053, lon: 135.4986, mel: "mel-aa755dbf", tr: ["HKT", "HKK", "JWA", "JWO", "JWG", "JWF", "OMM", "OMTN", "OMYB", "HSM"] },
  { n: 2,  ja: "中津",      en: "Nakatsu",                code: "", lat: 34.7106, lon: 135.4930, mel: "hkkb-11e332", tr: [] },
  { n: 3,  ja: "十三",      en: "Juso",                   code: "", lat: 34.7203, lon: 135.4826, mel: "hkkb-11e332", tr: ["HKT", "HKK"] },
  { n: 4,  ja: "神崎川",    en: "Kanzakigawa",            code: "", lat: 34.7350, lon: 135.4583, mel: "hkkb-11e332", tr: [] },
  { n: 5,  ja: "園田",      en: "Sonoda",                 code: "", lat: 34.7425, lon: 135.4365, mel: "hkkb-11e332", tr: [] },
  { n: 6,  ja: "塚口",      en: "Tsukaguchi",             code: "", lat: 34.7535, lon: 135.4165, mel: "hkkb-11e332", tr: ["HKI"] },
  { n: 7,  ja: "武庫之荘",  en: "Mukonoso",               code: "", lat: 34.7510, lon: 135.3980, mel: "hkkb-11e332", tr: [] },
  { n: 8,  ja: "西宮北口",  en: "Nishinomiya-kitaguchi",  code: "", lat: 34.7462, lon: 135.3592, mel: "hkkb-11e332", tr: ["HKI"] },
  { n: 9,  ja: "夙川",      en: "Shukugawa",              code: "", lat: 34.7480, lon: 135.3316, mel: "hkkb-11e332", tr: ["HKH"] },
  { n: 10, ja: "芦屋川",    en: "Ashiyagawa",             code: "", lat: 34.7361, lon: 135.3006, mel: "hkkb-11e332", tr: [] },
  { n: 11, ja: "岡本",      en: "Okamoto",                code: "", lat: 34.7312, lon: 135.2757, mel: "hkkb-11e332", tr: [] },
  { n: 12, ja: "御影",      en: "Mikage",                 code: "", lat: 34.7254, lon: 135.2554, mel: "hkkb-11e332", tr: [] },
  { n: 13, ja: "六甲",      en: "Rokko",                  code: "", lat: 34.7209, lon: 135.2340, mel: "hkkb-11e332", tr: [] },
  { n: 14, ja: "王子公園",  en: "Oji-koen",               code: "", lat: 34.7131, lon: 135.2156, mel: "hkkb-11e332", tr: [] },
  { n: 15, ja: "春日野道",  en: "Kasuganomichi",          code: "", lat: 34.7051, lon: 135.2073, mel: "hkkb-11e332", tr: [] },
  { n: 16, ja: "神戸三宮",  en: "Kobe-sannomiya",         code: "", lat: 34.6943, lon: 135.1958, mel: "hkkb-11e332", tr: ["JWA", "KBS", "KBK", "HSM", "PL"], thru: ["KKO"] }
];
