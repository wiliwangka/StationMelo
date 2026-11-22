// 大阪メトロ中央線 C09 夢洲 → C23 長田 (east-bound order). Read by ../shared/app.js. Coordinates are approximate.
// Transfers follow Osaka Metro's station table; walking-only links to stations under other names are left out,
// except where the two are joined underground (e.g. 梅田 / 東梅田 / 西梅田 / JR大阪 / 北新地). The Osaka Metro
// transfer keys (OMM, OMTN, OMYB, OMCH, OMSN, OMSK, OMNG, OMIM, OMPT) and the Kansai lines are in ../shared/lines.js.
// 近鉄けいはんな線 trains run through from 長田 to 学研奈良登美ヶ丘.
window.LINE = {
  code: "C", ja: "中央線", key: "omc", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.8, H: 760, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../shared/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = C number (09 夢洲 … 23 長田).
window.STATIONS = [
  { n: 9,  ann: false, ja: "夢洲",        en: "Yumeshima",          code: "", lat: 34.6500, lon: 135.3905, mel: null, tr: [] },
  { n: 10, ann: false, ja: "コスモスクエア",   en: "Cosmosquare",        code: "", lat: 34.6374, lon: 135.4150, mel: null, tr: ["OMPT"] },
  { n: 11, ann: false, ja: "大阪港",       en: "Osakako",            code: "", lat: 34.6540, lon: 135.4329, mel: null, tr: [] },
  { n: 12, ann: false, ja: "朝潮橋",       en: "Asashiobashi",       code: "", lat: 34.6603, lon: 135.4505, mel: null, tr: [] },
  { n: 13, ann: false, ja: "弁天町",       en: "Bentencho",          code: "", lat: 34.6683, lon: 135.4618, mel: null, tr: ["JWO"] },
  { n: 14, ann: false, ja: "九条",        en: "Kujo",               code: "", lat: 34.6736, lon: 135.4754, mel: null, tr: ["HNB"] },
  { n: 15, ann: false, ja: "阿波座",       en: "Awaza",              code: "", lat: 34.6820, lon: 135.4875, mel: null, tr: ["OMSN"] },
  { n: 16, ann: false, ja: "本町",        en: "Hommachi",           code: "", lat: 34.6825, lon: 135.4995, mel: null, tr: ["OMM", "OMYB"] },
  { n: 17, ann: false, ja: "堺筋本町",      en: "Sakaisuji-Hommachi", code: "", lat: 34.6823, lon: 135.5068, mel: null, tr: ["OMSK"] },
  { n: 18, ann: false, ja: "谷町四丁目",     en: "Tanimachi Yonchome", code: "", lat: 34.6825, lon: 135.5175, mel: null, tr: ["OMTN"] },
  { n: 19, ann: false, ja: "森ノ宮",       en: "Morinomiya",         code: "", lat: 34.6807, lon: 135.5333, mel: null, tr: ["OMNG", "JWO"] },
  { n: 20, ann: false, ja: "緑橋",        en: "Midoribashi",        code: "", lat: 34.6794, lon: 135.5468, mel: null, tr: ["OMIM"] },
  { n: 21, ann: false, ja: "深江橋",       en: "Fukaebashi",         code: "", lat: 34.6782, lon: 135.5592, mel: null, tr: [] },
  { n: 22, ann: false, ja: "高井田",       en: "Takaida",            code: "", lat: 34.6788, lon: 135.5730, mel: null, tr: ["JWF"] },
  { n: 23, ann: false, ja: "長田",        en: "Nagata",             code: "", lat: 34.6776, lon: 135.5853, mel: null, tr: ["KIK"] }
];
