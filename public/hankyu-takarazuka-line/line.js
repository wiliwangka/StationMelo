// 阪急宝塚線 HK01 大阪梅田 → HK03 十三 → HK41 三国 … HK56 宝塚 (north-west-bound order). The 宝塚本線 runs on its own
// tracks from 大阪梅田, side by side with the 神戸線 and 京都線 as far as 十三, so 大阪梅田, 中津 and 十三 keep their
// HK01–HK03 numbers. Read by ../shared/app.js. Coordinates are approximate.
// Transfer keys are in ../shared/lines.js (the Kansai block at the end).
window.LINE = {
  code: "HK", ja: "阪急宝塚線", key: "hkt", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.85, H: 900, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../audio/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "../audio/announcements/hankyu-takarazuka-line/NN - <en>.mp3", NN = HK number (01 大阪梅田 … 56 宝塚).
window.STATIONS = [
  { n: 1,  ann: false, ja: "大阪梅田",    en: "Osaka-umeda",        code: "", lat: 34.7053, lon: 135.4986, mel: null, tr: ["HKKB", "HKK", "JWA", "JWO", "JWG", "JWF", "OMM", "OMTN", "OMYB", "HSM"] },
  { n: 2,  ann: false, ja: "中津",        en: "Nakatsu",            code: "", lat: 34.7106, lon: 135.4930, mel: null, tr: [] },
  { n: 3,  ann: false, ja: "十三",        en: "Juso",               code: "", lat: 34.7203, lon: 135.4826, mel: null, tr: ["HKKB", "HKK"] },
  { n: 41, ann: false, ja: "三国",        en: "Mikuni",             code: "", lat: 34.7404, lon: 135.4787, mel: null, tr: [] },
  { n: 42, ann: false, ja: "庄内",        en: "Shonai",             code: "", lat: 34.7569, lon: 135.4722, mel: null, tr: [] },
  { n: 43, ann: false, ja: "服部天神",    en: "Hattori-tenjin",     code: "", lat: 34.7726, lon: 135.4757, mel: null, tr: [] },
  { n: 44, ann: false, ja: "曽根",        en: "Sone",               code: "", lat: 34.7833, lon: 135.4720, mel: null, tr: [] },
  { n: 45, ann: false, ja: "岡町",        en: "Okamachi",           code: "", lat: 34.7898, lon: 135.4668, mel: null, tr: [] },
  { n: 46, ann: false, ja: "豊中",        en: "Toyonaka",           code: "", lat: 34.7863, lon: 135.4600, mel: null, tr: [] },
  { n: 47, ann: false, ja: "蛍池",        en: "Hotarugaike",        code: "", lat: 34.7942, lon: 135.4494, mel: null, tr: ["OSMO"] },
  { n: 48, ann: false, ja: "石橋阪大前",  en: "Ishibashi-handai-mae", code: "", lat: 34.8065, lon: 135.4440, mel: null, tr: [] },
  { n: 49, ann: false, ja: "池田",        en: "Ikeda",              code: "", lat: 34.8221, lon: 135.4304, mel: null, tr: [] },
  { n: 50, ann: false, ja: "川西能勢口",  en: "Kawanishi-noseguchi", code: "", lat: 34.8277, lon: 135.4157, mel: null, tr: [] },
  { n: 51, ann: false, ja: "雲雀丘花屋敷", en: "Hibarigaoka-hanayashiki", code: "", lat: 34.8264, lon: 135.3968, mel: null, tr: [] },
  { n: 52, ann: false, ja: "山本",        en: "Yamamoto",           code: "", lat: 34.8218, lon: 135.3818, mel: null, tr: [] },
  { n: 53, ann: false, ja: "中山観音",    en: "Nakayama-kannon",    code: "", lat: 34.8178, lon: 135.3654, mel: null, tr: [] },
  { n: 54, ann: false, ja: "売布神社",    en: "Mefu-jinja",         code: "", lat: 34.8143, lon: 135.3544, mel: null, tr: [] },
  { n: 55, ann: false, ja: "清荒神",      en: "Kiyoshikojin",       code: "", lat: 34.8115, lon: 135.3432, mel: null, tr: [] },
  { n: 56, ann: false, ja: "宝塚",        en: "Takarazuka",         code: "", lat: 34.8110, lon: 135.3376, mel: null, tr: ["JWG", "HKI"] }
];
