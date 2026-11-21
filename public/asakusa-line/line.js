// 都営浅草線 (A01 西馬込 → A20 押上), 押上方面 order. Read by ../shared/app.js.
// Coordinates are approximate. Transfers follow Toei's station pages (walking links such as
// 三田 ↔ 田町, 大門 ↔ 浜松町, 東日本橋 ↔ 馬喰横山/馬喰町 included).
window.LINE = {
  code: "A", ja: "浅草線", key: "toei-a", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.85, H: 860, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 40, hLabel: 80, hGap: 95 }
};

// Transfer lines only this page needs (kept here so parallel line pages don't clash in shared/lines.js).
Object.assign(window.LINES, {
  OI:  { kind: "fill", code: "OM", color: "#f18c43", ja: "東急大井町線",         en: "Tōkyū Ōimachi Line" },
  TSK: { kind: "fill", code: "TS", color: "#0f6cc3", ja: "東武スカイツリーライン", en: "Tōbu Skytree Line" }
});

// Display names for the departure-melody files in ../shared/melodies/.
window.MELODIES = {
  sunaonakokoro: "素直な心", toeimelody: "メロディー（都営）"  // shared with the other Toei lines
};

// Since 9 March 2019 every Asakusa Line station except 押上 and the 京急 platforms at 泉岳寺 dropped the
// departure bell for Toei's melody-style 発車サイン音: one tune per direction, the same at every station.
// 押上方面 platforms play 「素直な心」 (takumick spells it 「素朴な心」); 西馬込方面 platforms play 「メロディー」
// (takumick.com/toei-hasshamelody, 2020; ekimero.com). This page rides 押上方面, so every station gets 素直な心.
// 押上 is Keisei-managed and rings Keisei bells (1・3番線 high, 2・4番線 low), with a Toei melody heard
// only now and then on 4番線 (乗りものニュース, Feb 2025), so it has no melody here.
// A missing file is skipped quietly. The announcement file is "train announcement/NN - <en>.mp3".
const M = "sunaonakokoro";
window.STATIONS = [
  { n: 1,  ja: "西馬込",     en: "Nishi-magome",       code: "", lat: 35.5868, lon: 139.7059, mel: M, tr: [] },
  { n: 2,  ja: "馬込",       en: "Magome",             code: "", lat: 35.5963, lon: 139.7118, mel: M, tr: [] },
  { n: 3,  ja: "中延",       en: "Nakanobu",           code: "", lat: 35.6057, lon: 139.7127, mel: M, tr: ["OI"] },
  { n: 4,  ja: "戸越",       en: "Togoshi",            code: "", lat: 35.6146, lon: 139.7166, mel: M, tr: ["IK"] },
  { n: 5,  ja: "五反田",     en: "Gotanda",            code: "", lat: 35.6259, lon: 139.7236, mel: M, tr: ["JY", "IK"] },
  { n: 6,  ja: "高輪台",     en: "Takanawadai",        code: "", lat: 35.6318, lon: 139.7301, mel: M, tr: [] },
  { n: 7,  ja: "泉岳寺",     en: "Sengakuji",          code: "", lat: 35.6386, lon: 139.7401, mel: M, tr: ["KK"] },
  { n: 8,  ja: "三田",       en: "Mita",               code: "", lat: 35.6481, lon: 139.7468, mel: M, tr: ["I", "JY", "JK"] },
  { n: 9,  ja: "大門",       en: "Daimon",             code: "", lat: 35.6566, lon: 139.7549, mel: M, tr: ["E", "JY", "JK", "MO"] },
  { n: 10, ja: "新橋",       en: "Shimbashi",          code: "", lat: 35.6655, lon: 139.7586, mel: M, tr: ["G", "JY", "JK", "JT", "JO", "U"] },
  { n: 11, ja: "東銀座",     en: "Higashi-ginza",      code: "", lat: 35.6696, lon: 139.7672, mel: M, tr: ["H"] },
  { n: 12, ja: "宝町",       en: "Takaracho",          code: "", lat: 35.6754, lon: 139.7718, mel: M, tr: [] },
  { n: 13, ja: "日本橋",     en: "Nihombashi",         code: "", lat: 35.6819, lon: 139.7752, mel: M, tr: ["G", "T"] },
  { n: 14, ja: "人形町",     en: "Ningyocho",          code: "", lat: 35.6862, lon: 139.7822, mel: M, tr: ["H"] },
  { n: 15, ja: "東日本橋",   en: "Higashi-nihombashi", code: "", lat: 35.6921, lon: 139.7847, mel: M, tr: ["S", "JO"] },
  { n: 16, ja: "浅草橋",     en: "Asakusabashi",       code: "", lat: 35.6974, lon: 139.7862, mel: M, tr: ["JB"] },
  { n: 17, ja: "蔵前",       en: "Kuramae",            code: "", lat: 35.7031, lon: 139.7909, mel: M, tr: ["E"] },
  { n: 18, ja: "浅草",       en: "Asakusa",            code: "", lat: 35.7107, lon: 139.7971, mel: M, tr: ["G", "TSK"] },
  { n: 19, ja: "本所吾妻橋", en: "Honjo-azumabashi", side: "l", code: "", lat: 35.7086, lon: 139.8046, mel: M, tr: [] },
  { n: 20, ja: "押上",       en: "Oshiage", side: "l", code: "", lat: 35.7104, lon: 139.8130, mel: null, tr: ["Z", "KS", "TSK"] }
];
