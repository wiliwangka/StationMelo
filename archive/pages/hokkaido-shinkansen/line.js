// 北海道新幹線 (JR北海道, 新青森 → 新函館北斗), 下り order. Read by ../shared/app.js. Trains run through from the
// 東北新幹線 (../tohoku-shinkansen/) at 新青森, drawn as a dotted line there (`thru`).
// Coordinates are approximate. Shinkansen stations have no official numbers, so the page counts 01–04 (code "SH")
// and the three-letter station codes are our own.
window.LINE = {
  mel: false, // standard melodies (▶ / ◀ / ⇄); stations list only their own
  code: "SH", ja: "北海道新幹線", key: "skhk", loop: false, done: "全駅！", melTags: ["", ""],
  map: { type: "fit", sceneWarp: 0, even: 0.75, H: 800, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 40, hLabel: 80, hGap: 34 }
};

// Display names for the departure-melody files in ../audio/melodies/.
window.MELODIES = { nebutabayashi: "ねぶた囃子" };

// 新青森 keeps the ねぶた囃子 it plays on the 東北新幹線 page; the three Hokkaido stations only have the
// Hokkaido Shinkansen bell, so they are メロディなし (LINE.mel false: bells are not played, William 2026-12-21). Announcements: "../audio/announcements/hokkaido-shinkansen/NN - <en>.mp3", the onboard arrival announcement for each
// station (下り), so 新青森 (where the line starts) has none.
window.STATIONS = [
  { n: 1,  ja: "新青森",       en: "Shin-Aomori",      code: "SAO", lat: 40.8279, lon: 140.6936, mel: "nebutabayashi",     tr: ["SKH", "OUL"], thru: ["SKH"] },
  { n: 2,  ja: "奥津軽いまべつ", en: "Okutsugaru-Imabetsu", code: "OIM", lat: 41.1446, lon: 140.5150,          tr: ["TGL"] },
  { n: 3,  ja: "木古内",       en: "Kikonai",          code: "KKN", lat: 41.6782, lon: 140.4339,                tr: ["DIR"] },
  { n: 4,  ja: "新函館北斗",   en: "Shin-Hakodate-Hokuto", code: "SHH", lat: 41.9047, lon: 140.6487, side: "l",  tr: ["HKL"] }
];
