// 西九州新幹線 かもめ (武雄温泉 → 長崎, 69.6 km), 下り order. Read by ../shared/app.js.
// Opened 2022/9/23. It is not joined to the rest of the network yet: at 武雄温泉 passengers change across the
// platform to the リレーかもめ (在来線 特急, via the 佐世保線 / 長崎本線) to 博多 and the 九州新幹線.
// The line has no official station numbers, so the badge uses "NK" + ride order. Coordinates are approximate.
// Transfers are a first draft: please check.
window.LINE = {
  code: "NK", ja: "西九州新幹線", key: "skn", loop: false, done: "全駅制覇！",
  map: { type: "fit", even: 0.5, H: 760, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 60, hLabel: 92, hGap: 22 }
};

// Display names for the departure-melody files in ../shared/melodies/ (new ones are prefixed nk-).
window.MELODIES = {
  "nk-takeoonsen": "向谷実「武雄温泉」", "nk-ureshinoonsen": "向谷実「嬉野温泉」",
  "nk-shinomura": "向谷実「新大村」", "nk-isahaya": "向谷実「諫早」",
  "nk-nagasaki": "向谷実「長崎」"
};

// `mel` = file in ../shared/melodies/ (without .mp3).
// Melodies: 向谷実 wrote a different departure melody for each station, plus an onboard arrival melody
// (trafficnews.jp/post/114938 and tetsudo-ch.com/12144922.html, January 2022). The pieces have no published titles,
// so they are named after the station. Themes: 武雄温泉 = the 1300-year-old spa and its vermilion 楼門;
// 嬉野温泉 = 塩田川 and the 美肌の湯; 新大村 = a pop tune for the new town; 諫早 = modern, the gateway to 島原;
// 長崎 = opens with the 長崎くんち gong, with church bells of 浦上 and 大浦天主堂, in 3/4 time.
// Announcements: "train announcement/NN - <en>.mp3" in ride order: 01 = after leaving 武雄温泉, NN = arriving at that station.
window.STATIONS = [
  { n: 1, ja: "武雄温泉", en: "Takeo-Onsen",    code: "", lat: 33.1949, lon: 130.0204, side: "l", mel: "nk-takeoonsen",
    tr: ["SSB"] },
  { n: 2, ja: "嬉野温泉", en: "Ureshino-Onsen", code: "", lat: 33.1090, lon: 130.0170, mel: "nk-ureshinoonsen",
    tr: [] },
  { n: 3, ja: "新大村",   en: "Shin-Omura",     code: "", lat: 32.9437, lon: 129.9624, side: "l", mel: "nk-shinomura",
    tr: ["OMR"] },
  { n: 4, ja: "諫早",     en: "Isahaya",        code: "", lat: 32.8478, lon: 130.0459, mel: "nk-isahaya",
    tr: ["NAG", "OMR", "SBR"] },
  { n: 5, ja: "長崎",     en: "Nagasaki",       code: "NGS", lat: 32.7520, lon: 129.8698, side: "l", mel: "nk-nagasaki",
    tr: ["NAG", "NDK"] }
];
