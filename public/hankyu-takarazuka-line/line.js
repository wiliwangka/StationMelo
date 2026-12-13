// 阪急宝塚線 HK01 大阪梅田 → HK03 十三 → HK41 三国 … HK56 宝塚 (north-west-bound order). The 宝塚本線 runs on its own
// tracks from 大阪梅田, side by side with the 神戸線 and 京都線 as far as 十三, so 大阪梅田, 中津 and 十三 keep their
// HK01–HK03 numbers. Read by ../shared/app.js. Coordinates are approximate.
// Transfer keys are in ../shared/lines.js (the Kansai block at the end).
window.LINE = {
  code: "HK", ja: "阪急宝塚線", key: "hkt", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.85, H: 900, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../audio/melodies/.
window.MELODIES = {
  "mel-c94affc4": "大阪梅田 発車メロディ (宝塚線)",
  "mel-3e87aafd": "すみれの花咲く頃",
};

// Announcements: William's final audio folder (2026-12-12), one for every station.
// Announcements: "../audio/announcements/hankyu-takarazuka-line/NN - <en>.mp3", NN = HK number (01 大阪梅田 … 56 宝塚).
// Melodies (2026-12-13): William's departure-melody folder. `mel` is the tune heard riding ▶, `back` riding ◀ (where the two differ).
Object.assign(window.MELODIES, {
  "hkkb-11e332": "接近メロディ (approach, line-wide)"
});
window.STATIONS = [
  { n: 1,  ja: "大阪梅田",    en: "Osaka-umeda",        code: "", lat: 34.7053, lon: 135.4986, mel: "mel-c94affc4", tr: ["HKKB", "HKK", "JWA", "JWO", "JWG", "JWF", "OMM", "OMTN", "OMYB", "HSM"] },
  { n: 2,  ja: "中津",        en: "Nakatsu",            code: "", lat: 34.7106, lon: 135.4930, mel: "hkkb-11e332", tr: [] },
  { n: 3,  ja: "十三",        en: "Juso",               code: "", lat: 34.7203, lon: 135.4826, mel: "hkkb-11e332", tr: ["HKKB", "HKK"] },
  { n: 41, ja: "三国",        en: "Mikuni",             code: "", lat: 34.7404, lon: 135.4787, mel: "hkkb-11e332", tr: [] },
  { n: 42, ja: "庄内",        en: "Shonai",             code: "", lat: 34.7569, lon: 135.4722, mel: "hkkb-11e332", tr: [] },
  { n: 43, ja: "服部天神",    en: "Hattori-tenjin",     code: "", lat: 34.7726, lon: 135.4757, mel: "hkkb-11e332", tr: [] },
  { n: 44, ja: "曽根",        en: "Sone",               code: "", lat: 34.7833, lon: 135.4720, mel: "hkkb-11e332", tr: [] },
  { n: 45, ja: "岡町",        en: "Okamachi",           code: "", lat: 34.7898, lon: 135.4668, mel: "hkkb-11e332", tr: [] },
  { n: 46, ja: "豊中",        en: "Toyonaka",           code: "", lat: 34.7863, lon: 135.4600, mel: "hkkb-11e332", tr: [] },
  { n: 47, ja: "蛍池",        en: "Hotarugaike",        code: "", lat: 34.7942, lon: 135.4494, mel: "hkkb-11e332", tr: ["OSMO"] },
  { n: 48, ja: "石橋阪大前",  en: "Ishibashi-handai-mae", code: "", lat: 34.8065, lon: 135.4440, mel: "hkkb-11e332", tr: [] },
  { n: 49, ja: "池田",        en: "Ikeda",              code: "", lat: 34.8221, lon: 135.4304, mel: "hkkb-11e332", tr: [] },
  { n: 50, ja: "川西能勢口",  en: "Kawanishi-noseguchi", code: "", lat: 34.8277, lon: 135.4157, mel: "hkkb-11e332", tr: [] },
  { n: 51, ja: "雲雀丘花屋敷", en: "Hibarigaoka-hanayashiki", code: "", lat: 34.8264, lon: 135.3968, mel: "hkkb-11e332", tr: [] },
  { n: 52, ja: "山本",        en: "Yamamoto",           code: "", lat: 34.8218, lon: 135.3818, mel: "hkkb-11e332", tr: [] },
  { n: 53, ja: "中山観音",    en: "Nakayama-kannon",    code: "", lat: 34.8178, lon: 135.3654, mel: "hkkb-11e332", tr: [] },
  { n: 54, ja: "売布神社",    en: "Mefu-jinja",         code: "", lat: 34.8143, lon: 135.3544, mel: "hkkb-11e332", tr: [] },
  { n: 55, ja: "清荒神",      en: "Kiyoshikojin",       code: "", lat: 34.8115, lon: 135.3432, mel: "hkkb-11e332", tr: [] },
  { n: 56, ja: "宝塚",        en: "Takarazuka",         code: "", lat: 34.8110, lon: 135.3376, mel: "mel-3e87aafd", tr: ["JWG", "HKI"] }
];
