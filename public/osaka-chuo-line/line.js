// 大阪メトロ中央線 C09 夢洲 → C23 長田 (east-bound order). Read by ../shared/app.js. Coordinates are approximate.
// Transfers follow Osaka Metro's station table; walking-only links to stations under other names are left out,
// except where the two are joined underground (e.g. 梅田 / 東梅田 / 西梅田 / JR大阪 / 北新地). The Osaka Metro
// transfer keys (OMM, OMTN, OMYB, OMCH, OMSN, OMSK, OMNG, OMIM, OMPT) and the Kansai lines are in ../shared/lines.js.
// 近鉄けいはんな線 trains run through from 長田 to 学研奈良登美ヶ丘.
window.LINE = {
  code: "C", ja: "中央線", key: "omc", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.8, H: 760, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../audio/melodies/. None yet: the audio folder has no melody for this line,
// so every `mel` is null.
window.MELODIES = {};

// Announcements: William's final audio folder (2026-12-12), one for every station.
// Announcements: "../audio/announcements/osaka-chuo-line/NN - <en>.mp3", NN = C number (09 夢洲 … 23 長田).
// Melodies (2026-12-13): William's departure-melody folder. `mel` is the tune heard riding ▶, `back` riding ◀ (where the two differ).
Object.assign(window.MELODIES, {
  "omc-7818d1": "中央線 発車メロディ 下り",
  "omc-d829c6": "中央線 発車メロディ 上り"
});
window.STATIONS = [
  { n: 9,  ja: "夢洲",        en: "Yumeshima",          code: "", lat: 34.6500, lon: 135.3905, mel: "omc-7818d1", tr: [] },
  { n: 10, ja: "コスモスクエア",   en: "Cosmosquare",        code: "", lat: 34.6374, lon: 135.4150, mel: "omc-7818d1", back: "omc-d829c6", tr: ["OMPT"] },
  { n: 11, ja: "大阪港",       en: "Osakako",            code: "", lat: 34.6540, lon: 135.4329, mel: "omc-7818d1", back: "omc-d829c6", tr: [] },
  { n: 12, ja: "朝潮橋",       en: "Asashiobashi",       code: "", lat: 34.6603, lon: 135.4505, mel: "omc-7818d1", back: "omc-d829c6", tr: [] },
  { n: 13, ja: "弁天町",       en: "Bentencho",          code: "", lat: 34.6683, lon: 135.4618, mel: "omc-7818d1", back: "omc-d829c6", tr: ["JWO"] },
  { n: 14, ja: "九条",        en: "Kujo",               code: "", lat: 34.6736, lon: 135.4754, mel: "omc-7818d1", back: "omc-d829c6", tr: ["HNB"] },
  { n: 15, ja: "阿波座",       en: "Awaza",              code: "", lat: 34.6820, lon: 135.4875, mel: "omc-7818d1", back: "omc-d829c6", tr: ["OMSN"] },
  { n: 16, ja: "本町",        en: "Hommachi",           code: "", lat: 34.6825, lon: 135.4995, mel: "omc-7818d1", back: "omc-d829c6", tr: ["OMM", "OMYB"] },
  { n: 17, ja: "堺筋本町",      en: "Sakaisuji-Hommachi", code: "", lat: 34.6823, lon: 135.5068, mel: "omc-7818d1", back: "omc-d829c6", tr: ["OMSK"] },
  { n: 18, ja: "谷町四丁目",     en: "Tanimachi Yonchome", code: "", lat: 34.6825, lon: 135.5175, mel: "omc-7818d1", back: "omc-d829c6", tr: ["OMTN"] },
  { n: 19, ja: "森ノ宮",       en: "Morinomiya",         code: "", lat: 34.6807, lon: 135.5333, mel: "omc-7818d1", back: "omc-d829c6", tr: ["OMNG", "JWO"] },
  { n: 20, ja: "緑橋",        en: "Midoribashi",        code: "", lat: 34.6794, lon: 135.5468, mel: "omc-7818d1", back: "omc-d829c6", tr: ["OMIM"] },
  { n: 21, ja: "深江橋",       en: "Fukaebashi",         code: "", lat: 34.6782, lon: 135.5592, mel: "omc-7818d1", back: "omc-d829c6", tr: [] },
  { n: 22, ja: "高井田",       en: "Takaida",            code: "", lat: 34.6788, lon: 135.5730, mel: "omc-7818d1", back: "omc-d829c6", tr: ["JWF"] },
  { n: 23, ja: "長田",        en: "Nagata",             code: "", lat: 34.6776, lon: 135.5853, mel: "omc-d829c6", tr: ["KIK"], thru: ["KIK"] }
];
