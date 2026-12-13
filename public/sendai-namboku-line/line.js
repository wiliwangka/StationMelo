// 仙台市地下鉄南北線 N01 泉中央 → N17 富沢 (south-bound order). Not the 東京メトロ南北線 (../namboku-line/, key n).
// Read by ../shared/app.js. Coordinates are approximate. Transfers follow the 仙台市交通局 station table:
// 仙台 joins the 東西線 and the JR lines / 東北新幹線, 北仙台 the 仙山線, 長町 the 東北本線 (and 常磐線 through trains) and 仙台空港アクセス線.
window.LINE = {
  code: "N", ja: "南北線", key: "sdn", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.9, H: 760, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../audio/melodies/. None yet: the audio folder has no melody for this line,
// so every `mel` is null.
window.MELODIES = {};

// Announcements are in for every station.
// Announcements: "../audio/announcements/sendai-namboku-line/NN - <en>.mp3", NN = N number (01 泉中央 … 17 富沢).
// SDN / SDT (both 仙台市地下鉄 lines) and the JR keys at 仙台 come from the 東北新幹線 block in ../shared/lines.js.
// Melodies (2026-12-13): William's departure-melody folder. `mel` is the tune heard riding ▶, `back` riding ◀ (where the two differ).
Object.assign(window.MELODIES, {
  "sdn-21c550": "発車メロディ 富沢方面",
  "sdn-e3fed9": "発車メロディ 泉中央方面"
});
window.STATIONS = [
  { n: 1,  ja: "泉中央",     en: "Izumi-Chuo",        code: "", lat: 38.3237, lon: 140.8813, mel: "sdn-21c550", tr: [] },
  { n: 2,  ja: "八乙女",     en: "Yaotome",           code: "", lat: 38.3115, lon: 140.8836, mel: "sdn-21c550", back: "sdn-e3fed9", tr: [] },
  { n: 3,  ja: "黒松",       en: "Kuromatsu",         code: "", lat: 38.3002, lon: 140.8745, mel: "sdn-21c550", back: "sdn-e3fed9", tr: [] },
  { n: 4,  ja: "旭ヶ丘",     en: "Asahigaoka",        code: "", lat: 38.2904, lon: 140.8727, mel: "sdn-21c550", back: "sdn-e3fed9", tr: [] },
  { n: 5,  ja: "台原",       en: "Dainohara",         code: "", lat: 38.2829, lon: 140.8745, mel: "sdn-21c550", back: "sdn-e3fed9", tr: [] },
  { n: 6,  ja: "北仙台",     en: "Kita-Sendai",       code: "", lat: 38.2750, lon: 140.8697, mel: "sdn-21c550", back: "sdn-e3fed9", tr: ["SZL"] },
  { n: 7,  ja: "北四番丁",   en: "Kita-Yobancho",     code: "", lat: 38.2689, lon: 140.8712, mel: "sdn-21c550", back: "sdn-e3fed9", tr: [] },
  { n: 8,  ja: "勾当台公園", en: "Kotodai-Koen",      code: "", lat: 38.2661, lon: 140.8717, mel: "sdn-21c550", back: "sdn-e3fed9", tr: [] },
  { n: 9,  ja: "広瀬通",     en: "Hirose-dori",       code: "", lat: 38.2625, lon: 140.8736, mel: "sdn-21c550", back: "sdn-e3fed9", tr: [] },
  { n: 10, ja: "仙台",       en: "Sendai",            code: "", lat: 38.2600, lon: 140.8794, mel: "sdn-21c550", back: "sdn-e3fed9", tr: ["SDT", "SKH", "SKA", "THL", "SSL", "SZL", "SAA"] },
  { n: 11, ja: "五橋",       en: "Itsutsubashi",      code: "", lat: 38.2527, lon: 140.8790, mel: "sdn-21c550", back: "sdn-e3fed9", tr: [] },
  { n: 12, ja: "愛宕橋",     en: "Atagobashi",        code: "", lat: 38.2463, lon: 140.8778, mel: "sdn-21c550", back: "sdn-e3fed9", tr: [] },
  { n: 13, ja: "河原町",     en: "Kawaramachi",       code: "", lat: 38.2404, lon: 140.8787, mel: "sdn-21c550", back: "sdn-e3fed9", tr: [] },
  { n: 14, ja: "長町一丁目", en: "Nagamachi-Itchome", code: "", lat: 38.2327, lon: 140.8800, mel: "sdn-21c550", back: "sdn-e3fed9", tr: [] },
  { n: 15, ja: "長町",       en: "Nagamachi",         code: "", lat: 38.2259, lon: 140.8832, mel: "sdn-21c550", back: "sdn-e3fed9", tr: ["THL", "SAA"] },
  { n: 16, ja: "長町南",     en: "Nagamachi-Minami",  code: "", lat: 38.2183, lon: 140.8794, mel: "sdn-21c550", back: "sdn-e3fed9", tr: [] },
  { n: 17, ja: "富沢",       en: "Tomizawa",          code: "", lat: 38.2063, lon: 140.8718, mel: "sdn-e3fed9", tr: [] }
];
