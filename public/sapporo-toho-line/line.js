// 札幌市営地下鉄東豊線 H01 栄町 → H14 福住 (south-bound order). Read by ../shared/app.js. Coordinates are approximate.
// Transfers follow the 札幌市交通局 station table: さっぽろ joins the 南北線 and JR 札幌, 大通 the 南北線 / 東西線 and
// the 市電 (西4丁目). 豊水すすきの is a short walk from the 南北線 すすきの (joined in STATION_GROUPS, no chip).
window.LINE = {
  code: "H", ja: "東豊線", key: "sph", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.85, H: 760, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../audio/melodies/. None yet: the audio folder has no melody for this line,
// so every `mel` is null.
window.MELODIES = {};

// Announcements: William's final audio folder (2026-12-12), one for every station.
// Announcements: "../audio/announcements/sapporo-toho-line/NN - <en>.mp3", NN = H number (01 栄町 … 14 福住).
// SPN / SPT / SPH (the three 札幌市営地下鉄 lines), SPS (市電) and the JR keys come from ../shared/lines.js.
// Melodies (2026-12-13): William's departure-melody folder. `mel` is the tune heard riding ▶, `back` riding ◀ (where the two differ).
Object.assign(window.MELODIES, {
  "spn-0f5cbd": "虹と雪のバラード (接近メロディ, all lines)"
});
window.STATIONS = [
  { n: 1,  ja: "栄町",         en: "Sakaemachi",            code: "", lat: 43.1104, lon: 141.3668, mel: "spn-0f5cbd", tr: [] },
  { n: 2,  ja: "新道東",       en: "Shindo-higashi",        code: "", lat: 43.1024, lon: 141.3666, mel: "spn-0f5cbd", tr: [] },
  { n: 3,  ja: "元町",         en: "Motomachi",             code: "", lat: 43.0953, lon: 141.3664, mel: "spn-0f5cbd", tr: [] },
  { n: 4,  ja: "環状通東",     en: "Kanjo-dori-higashi",    code: "", lat: 43.0881, lon: 141.3662, mel: "spn-0f5cbd", tr: [] },
  { n: 5,  ja: "東区役所前",   en: "Higashi-kuyakusho-mae", code: "", lat: 43.0817, lon: 141.3637, mel: "spn-0f5cbd", tr: [] },
  { n: 6,  ja: "北13条東",   en: "Kita-13-jo-higashi",    code: "", lat: 43.0760, lon: 141.3602, mel: "spn-0f5cbd", tr: [] },
  { n: 7,  ja: "さっぽろ",     en: "Sapporo",               code: "", lat: 43.0686, lon: 141.3531, mel: "spn-0f5cbd", tr: ["SPN", "HKDL", "CTL", "GKT"] },
  { n: 8,  ja: "大通",         en: "Odori",                 code: "", lat: 43.0609, lon: 141.3558, mel: "spn-0f5cbd", tr: ["SPN", "SPT", "SPS"] },
  { n: 9,  ja: "豊水すすきの", en: "Hosui-susukino",        code: "", lat: 43.0547, lon: 141.3587, mel: "spn-0f5cbd", tr: ["SPS"] },
  { n: 10, ja: "学園前",       en: "Gakuen-mae",            code: "", lat: 43.0468, lon: 141.3683, mel: "spn-0f5cbd", tr: [] },
  { n: 11, ja: "豊平公園",     en: "Toyohira-koen",         code: "", lat: 43.0413, lon: 141.3761, mel: "spn-0f5cbd", tr: [] },
  { n: 12, ja: "美園",         en: "Misono",                code: "", lat: 43.0357, lon: 141.3838, mel: "spn-0f5cbd", tr: [] },
  { n: 13, ja: "月寒中央",     en: "Tsukisamu-chuo",        code: "", lat: 43.0295, lon: 141.3936, mel: "spn-0f5cbd", tr: [] },
  { n: 14, ja: "福住",         en: "Fukuzumi",              code: "", lat: 43.0212, lon: 141.4013, mel: "spn-0f5cbd", tr: [] }
];
