// 東京臨海高速鉄道りんかい線 R01 新木場 → R08 大崎. Read by ../shared/app.js. Coordinates are approximate.
// Most trains run on from 大崎 over the 埼京線 (../saikyo-line/, JA08 大崎 onward).
window.LINE = {
  code: "R", ja: "りんかい線", key: "r", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.6, H: 700, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 16 }
};

// Display names for the melody files in ../audio/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "../audio/announcements/rinkai-line/NN - <en>.mp3", NN = position in riding order (01 新木場 … 08 大崎).
window.STATIONS = [
  { n: 1,    ann: false, ja: "新木場",       en: "Shin-kiba",         code: "SKB",  lat: 35.6458, lon: 139.8270, mel: null, tr: ["JE", "Y"] },
  { n: 2,    ann: false, ja: "東雲",        en: "Shinonome",         code: "",     lat: 35.6411, lon: 139.8044, mel: null, tr: [] },
  { n: 3,    ann: false, ja: "国際展示場",     en: "Kokusai-tenjijo",   code: "",     lat: 35.6343, lon: 139.7905, mel: null, tr: [] },
  { n: 4,    ann: false, ja: "東京テレポート",   en: "Tokyo Teleport",    code: "",     lat: 35.6273, lon: 139.7792, mel: null, tr: [] },
  { n: 5,    ann: false, ja: "天王洲アイル",    en: "Tennozu Isle",      code: "",     lat: 35.6220, lon: 139.7497, mel: null, tr: ["MO"] },
  { n: 6,    ann: false, ja: "品川シーサイド",   en: "Shinagawa Seaside", code: "",     lat: 35.6087, lon: 139.7497, mel: null, tr: [] },
  { n: 7,    ann: false, ja: "大井町",       en: "Oimachi",           code: "",     lat: 35.6065, lon: 139.7349, mel: null, tr: ["JK", "OMT"] },
  { n: 8,    ann: false, ja: "大崎",        en: "Osaki",             code: "OSK",  lat: 35.6197, lon: 139.7286, mel: null, tr: ["JY", "JA", "JS"], thru: ["JA"] }
];
