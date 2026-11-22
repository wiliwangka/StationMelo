// 九州新幹線 鹿児島ルート (博多 → 鹿児島中央, 288.9 km), 下り order. Read by ../shared/app.js.
// みずほ / さくら run through from the 山陽新幹線 (新大阪); つばめ runs 博多–熊本–鹿児島中央 and stops everywhere.
// 博多 is run by JR西日本 (it is also the end of the 東海道・山陽新幹線 page); 博多–鹿児島中央 by JR九州.
// The line has no official station numbers, so the badge uses "KY" + ride order. Coordinates are approximate.
// Transfers are a first draft: please check.
window.LINE = {
  code: "KY", ja: "九州新幹線", key: "skk", loop: false, done: "全駅制覇！",
  map: { type: "fit", even: 0.75, H: 900, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 92, hGap: 22 }
};

// Display names for the departure-melody files in ../shared/melodies/ (new ones are prefixed ky-).
// ginga999a is shared with the 東海道・山陽新幹線 page (same file name there).
window.MELODIES = {
  ginga999a: "銀河鉄道999 Aメロ (下り)",
  "ky-shintosu": "向谷実「新鳥栖」", "ky-kurume": "向谷実「久留米」",
  "ky-chikugofunagoya": "向谷実「筑後船小屋」", "ky-shinomuta": "向谷実「新大牟田」",
  "ky-shintamana": "向谷実「新玉名」", "ky-kumamoto": "向谷実「熊本」",
  "ky-funauta": "舟唄 (八代亜紀, オルゴール調)", "ky-shinyatsushiro": "向谷実「新八代」",
  "ky-shinminamata": "向谷実「新水俣」", "ky-izumi": "向谷実「出水」",
  "ky-sendai": "向谷実「川内」", "ky-kagoshimachuo": "向谷実「鹿児島中央」"
};

// `mel` = file in ../shared/melodies/ (without .mp3), `old` = the former melody where it differs.
// Melodies (first draft): every JR九州 station 新鳥栖–鹿児島中央 has its own departure melody by 向谷実
// (tetsudo-ch.com/12144922.html, 2022). 新八代 switched to a music-box 「舟唄」 for 八代亜紀 on 8/29 (2025,
// kumanichi.com/articles/1841877); the 向谷実 melody is kept as `old`. 博多 is JR西日本's 銀河鉄道999 (下り A melody).
// Announcements: "train announcement/NN - <en>.mp3" in ride order: 01 = after leaving 博多, NN = arriving at that station.
window.STATIONS = [
  { n: 1,  ja: "博多",       en: "Hakata",           code: "HKT", lat: 33.5897, lon: 130.4207, side: "l", mel: "ginga999a",
    tr: ["SKT", "KGS", "FKY", "FKK", "FKN"] },
  { n: 2,  ja: "新鳥栖",     en: "Shin-Tosu",        code: "",    lat: 33.3577, lon: 130.4947, mel: "ky-shintosu",
    tr: ["NAG"] },
  { n: 3,  ja: "久留米",     en: "Kurume",           code: "",    lat: 33.3199, lon: 130.5217, mel: "ky-kurume",
    tr: ["KGS", "KYD"] },
  { n: 4,  ja: "筑後船小屋", en: "Chikugo-Funagoya", code: "",    lat: 33.1990, lon: 130.4955, mel: "ky-chikugofunagoya",
    tr: ["KGS"] },
  { n: 5,  ja: "新大牟田",   en: "Shin-Omuta",       code: "",    lat: 33.0613, lon: 130.4935, mel: "ky-shinomuta",
    tr: [] },
  { n: 6,  ja: "新玉名",     en: "Shin-Tamana",      code: "",    lat: 32.9400, lon: 130.5695, mel: "ky-shintamana",
    tr: [] },
  { n: 7,  ja: "熊本",       en: "Kumamoto",         code: "KMM", lat: 32.7899, lon: 130.6886, side: "l", mel: "ky-kumamoto",
    tr: ["KGS", "HHI", "MSU", "KCT"] },
  { n: 8,  ja: "新八代",     en: "Shin-Yatsushiro",  code: "",    lat: 32.5226, lon: 130.6404, mel: "ky-funauta", old: "ky-shinyatsushiro",
    tr: ["KGS"] },
  { n: 9,  ja: "新水俣",     en: "Shin-Minamata",    code: "",    lat: 32.2180, lon: 130.4190, mel: "ky-shinminamata",
    tr: ["HSO"] },
  { n: 10, ja: "出水",       en: "Izumi",            code: "",    lat: 32.0846, lon: 130.3567, mel: "ky-izumi",
    tr: ["HSO"] },
  { n: 11, ja: "川内",       en: "Sendai",           code: "",    lat: 31.8157, lon: 130.3135, mel: "ky-sendai",
    tr: ["KGSS", "HSO"] },
  { n: 12, ja: "鹿児島中央", en: "Kagoshima-Chuo",   code: "KGC", lat: 31.5838, lon: 130.5413, side: "l", mel: "ky-kagoshimachuo",
    tr: ["KGSS", "NPO", "IBS", "KGT"] }
];
