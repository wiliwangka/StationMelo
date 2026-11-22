// 札幌市営地下鉄南北線 N01 麻生 → N16 真駒内 (south-bound order). Not the 東京メトロ南北線 (../namboku-line/, key n)
// or the 仙台市地下鉄南北線 (../sendai-namboku-line/, key sdn). Read by ../shared/app.js. Coordinates are approximate.
// Transfers follow the 札幌市交通局 station table: さっぽろ joins the 東豊線 and JR 札幌, 大通 the 東西線 / 東豊線 and
// the 市電 (西4丁目), すすきの the 市電. Rubber-tyred trains on a guide rail, like all three Sapporo lines.
window.LINE = {
  code: "N", ja: "南北線", key: "spn", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.85, H: 760, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../shared/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = N number (01 麻生 … 16 真駒内).
// SPN / SPT / SPH (the three 札幌市営地下鉄 lines), SPS (市電) and the JR keys come from ../shared/lines.js.
window.STATIONS = [
  { n: 1,  ann: false, ja: "麻生",     en: "Asabu",            code: "", lat: 43.1093, lon: 141.3389, mel: null, tr: [] },
  { n: 2,  ann: false, ja: "北34条", en: "Kita-34-jo",       code: "", lat: 43.1014, lon: 141.3388, mel: null, tr: [] },
  { n: 3,  ann: false, ja: "北24条", en: "Kita-24-jo",       code: "", lat: 43.0905, lon: 141.3402, mel: null, tr: [] },
  { n: 4,  ann: false, ja: "北18条", en: "Kita-18-jo",       code: "", lat: 43.0812, lon: 141.3432, mel: null, tr: [] },
  { n: 5,  ann: false, ja: "北12条", en: "Kita-12-jo",       code: "", lat: 43.0752, lon: 141.3455, mel: null, tr: [] },
  { n: 6,  ann: false, ja: "さっぽろ", en: "Sapporo",          code: "", lat: 43.0683, lon: 141.3508, mel: null, tr: ["SPH", "HKDL", "CTL", "GKT"] },
  { n: 7,  ann: false, ja: "大通",     en: "Odori",            code: "", lat: 43.0604, lon: 141.3541, mel: null, tr: ["SPT", "SPH", "SPS"] },
  { n: 8,  ann: false, ja: "すすきの", en: "Susukino",         code: "", lat: 43.0556, lon: 141.3532, mel: null, tr: ["SPS"] },
  { n: 9,  ann: false, ja: "中島公園", en: "Nakajima-koen",    code: "", lat: 43.0478, lon: 141.3546, mel: null, tr: ["SPS"] },
  { n: 10, ann: false, ja: "幌平橋",   en: "Horohirabashi",    code: "", lat: 43.0406, lon: 141.3551, mel: null, tr: ["SPS"] },
  { n: 11, ann: false, ja: "中の島",   en: "Nakanoshima",      code: "", lat: 43.0353, lon: 141.3571, mel: null, tr: [] },
  { n: 12, ann: false, ja: "平岸",     en: "Hiragishi",        code: "", lat: 43.0303, lon: 141.3636, mel: null, tr: [] },
  { n: 13, ann: false, ja: "南平岸",   en: "Minami-Hiragishi", code: "", lat: 43.0209, lon: 141.3679, mel: null, tr: [] },
  { n: 14, ann: false, ja: "澄川",     en: "Sumikawa",         code: "", lat: 43.0103, lon: 141.3611, mel: null, tr: [] },
  { n: 15, ann: false, ja: "自衛隊前", en: "Jieitai-mae",      code: "", lat: 42.9997, lon: 141.3525, mel: null, tr: [] },
  { n: 16, ann: false, ja: "真駒内",   en: "Makomanai",        code: "", lat: 42.9912, lon: 141.3528, mel: null, tr: [] }
];
