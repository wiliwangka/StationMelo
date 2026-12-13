// 札幌市営地下鉄南北線 N01 麻生 → N16 真駒内 (south-bound order). Not the 東京メトロ南北線 (../namboku-line/, key n)
// or the 仙台市地下鉄南北線 (../sendai-namboku-line/, key sdn). Read by ../shared/app.js. Coordinates are approximate.
// Transfers follow the 札幌市交通局 station table: さっぽろ joins the 東豊線 and JR 札幌, 大通 the 東西線 / 東豊線 and
// the 市電 (西4丁目), すすきの the 市電. Rubber-tyred trains on a guide rail, like all three Sapporo lines.
window.LINE = {
  code: "N", ja: "南北線", key: "spn", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.85, H: 760, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../audio/melodies/. None yet: the audio folder has no melody for this line,
// so every `mel` is null.
window.MELODIES = {};

// Announcements are in for every station.
// Announcements: "../audio/announcements/sapporo-namboku-line/NN - <en>.mp3", NN = N number (01 麻生 … 16 真駒内).
// SPN / SPT / SPH (the three 札幌市営地下鉄 lines), SPS (市電) and the JR keys come from ../shared/lines.js.
// Melodies (2026-12-13): William's departure-melody folder. `mel` is the tune heard riding ▶, `back` riding ◀ (where the two differ).
Object.assign(window.MELODIES, {
  "spn-0f5cbd": "虹と雪のバラード (接近メロディ, all lines)"
});
window.STATIONS = [
  { n: 1,  ja: "麻生",     en: "Asabu",            code: "", lat: 43.1093, lon: 141.3389, mel: "spn-0f5cbd", tr: [] },
  { n: 2,  ja: "北34条", en: "Kita-34-jo",       code: "", lat: 43.1014, lon: 141.3388, mel: "spn-0f5cbd", tr: [] },
  { n: 3,  ja: "北24条", en: "Kita-24-jo",       code: "", lat: 43.0905, lon: 141.3402, mel: "spn-0f5cbd", tr: [] },
  { n: 4,  ja: "北18条", en: "Kita-18-jo",       code: "", lat: 43.0812, lon: 141.3432, mel: "spn-0f5cbd", tr: [] },
  { n: 5,  ja: "北12条", en: "Kita-12-jo",       code: "", lat: 43.0752, lon: 141.3455, mel: "spn-0f5cbd", tr: [] },
  { n: 6,  ja: "さっぽろ", en: "Sapporo",          code: "", lat: 43.0683, lon: 141.3508, mel: "spn-0f5cbd", tr: ["SPH", "HKDL", "CTL", "GKT"] },
  { n: 7,  ja: "大通",     en: "Odori",            code: "", lat: 43.0604, lon: 141.3541, mel: "spn-0f5cbd", tr: ["SPT", "SPH", "SPS"] },
  { n: 8,  ja: "すすきの", en: "Susukino",         code: "", lat: 43.0556, lon: 141.3532, mel: "spn-0f5cbd", tr: ["SPS"] },
  { n: 9,  ja: "中島公園", en: "Nakajima-koen",    code: "", lat: 43.0478, lon: 141.3546, mel: "spn-0f5cbd", tr: ["SPS"] },
  { n: 10, ja: "幌平橋",   en: "Horohirabashi",    code: "", lat: 43.0406, lon: 141.3551, mel: "spn-0f5cbd", tr: ["SPS"] },
  { n: 11, ja: "中の島",   en: "Nakanoshima",      code: "", lat: 43.0353, lon: 141.3571, mel: "spn-0f5cbd", tr: [] },
  { n: 12, ja: "平岸",     en: "Hiragishi",        code: "", lat: 43.0303, lon: 141.3636, mel: "spn-0f5cbd", tr: [] },
  { n: 13, ja: "南平岸",   en: "Minami-Hiragishi", code: "", lat: 43.0209, lon: 141.3679, mel: "spn-0f5cbd", tr: [] },
  { n: 14, ja: "澄川",     en: "Sumikawa",         code: "", lat: 43.0103, lon: 141.3611, mel: "spn-0f5cbd", tr: [] },
  { n: 15, ja: "自衛隊前", en: "Jieitai-mae",      code: "", lat: 42.9997, lon: 141.3525, mel: "spn-0f5cbd", tr: [] },
  { n: 16, ja: "真駒内",   en: "Makomanai",        code: "", lat: 42.9912, lon: 141.3528, mel: "spn-0f5cbd", tr: [] }
];
