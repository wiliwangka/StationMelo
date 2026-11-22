// 嵯峨野観光鉄道 (嵯峨野トロッコ列車) トロッコ嵯峨 → トロッコ亀岡 (7.3 km, the old 山陰本線 track along the 保津川 gorge,
// running March–December). No station numbers (`n: null`). Coordinates from Wikidata (rounded); announcements in ride order.
window.LINE = {
  code: "", ja: "嵯峨野トロッコ列車", key: "sgk", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1, // announcements are numbered in ride order
  map: { type: "fit", even: 0.3, H: 420, padT: 40, padB: 60, padX: 150, side: "r", hW: 480, hPadX: 70, hLabel: 96, hGap: 10 }
};

// Display names for melody files in ../shared/melodies/. None yet (no audio on the site for this line), so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, set `mel` and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = ride order (01 トロッコ嵯峨 … 04 トロッコ亀岡).
window.STATIONS = [
  { n: null, ann: false,           ja: "トロッコ嵯峨",   en: "Torokko Saga",                    code: "", lat: 35.0186, lon: 135.6807, mel: null, tr: ["JWE", "RDN"] },
  { n: null, ann: false,           ja: "トロッコ嵐山",   en: "Torokko Arashiyama",              code: "", lat: 35.0170, lon: 135.6700, mel: null, tr: [] },
  { n: null, ann: false,           ja: "トロッコ保津峡",  en: "Torokko Hozukyo",                 code: "", lat: 35.0261, lon: 135.6460, mel: null, tr: [] },
  { n: null, ann: false,           ja: "トロッコ亀岡",   en: "Torokko Kameoka",                 code: "", lat: 35.0131, lon: 135.6070, mel: null, tr: ["JWE"] }
];
