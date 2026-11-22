// 阪急嵐山線 HK81 桂 → HK98 嵐山 (4.1 km). The gap in the numbers is the 京都線 (HK82–HK86 are on the 京都線 page). Coordinates from Wikidata (rounded); announcements in ride order.
window.LINE = {
  code: "HK", ja: "阪急嵐山線", key: "hka", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1, // announcements are numbered in ride order
  map: { type: "fit", even: 0.3, H: 420, padT: 40, padB: 60, padX: 150, side: "r", hW: 480, hPadX: 70, hLabel: 96, hGap: 10 }
};

// Display names for melody files in ../shared/melodies/. None yet (no audio on the site for this line), so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, set `mel` and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = ride order (01 桂 … 04 嵐山).
window.STATIONS = [
  { n: 81, ann: false,             ja: "桂",     en: "Katsura",                         code: "", lat: 34.9794, lon: 135.7033, mel: null, tr: ["HKK"] },
  { n: 96, ann: false,             ja: "上桂",    en: "Kami-Katsura",                    code: "", lat: 34.9904, lon: 135.6958, mel: null, tr: [] },
  { n: 97, ann: false,             ja: "松尾大社",  en: "Matsuo-taisha",                   code: "", lat: 35.0006, lon: 135.6880, mel: null, tr: [] },
  { n: 98, ann: false,             ja: "嵐山",    en: "Arashiyama",                      code: "", lat: 35.0103, lon: 135.6816, mel: null, tr: [] }
];
