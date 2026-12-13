// 京都市営地下鉄東西線 T01 六地蔵 → T17 太秦天神川 (west-bound order). Not the 東京メトロ東西線 (../tozai-line/, key T).
// Read by ../shared/app.js. Coordinates are approximate. 京阪京津線 trains run through from 御陵 to 京都市役所前.
window.LINE = {
  code: "T", ja: "東西線", key: "ktz", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.85, H: 760, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../audio/melodies/. Only 御陵 has melodies so far, one per direction:
// trains toward 太秦天神川 (this page's ▶ direction) play 「春開き」, trains toward 六地蔵 / びわ湖浜大津 (◀) play
// 「詩仙堂猪脅し」 (`back`). Every other `mel` is null.
window.MELODIES = Object.assign(window.MELODIES || {}, { harubiraki: "春開き", shisendoshishiodoshi: "詩仙堂猪脅し" });

// Transfer lines only the two 京都市営地下鉄 pages use (both pages define them, added only where missing).
for (const [k, v] of Object.entries({
  KTZ: { kind: "ring", code: "T",  color: "#ee5a24", ja: "京都市営地下鉄東西線", en: "Kyoto Subway Tōzai Line", page: "../kyoto-tozai-line/" },
  HKK: { kind: "fill", code: "HK", color: "#8c1d2f", ja: "阪急京都線",           en: "Hankyū Kyōto Line" },
  KHL: { kind: "fill", code: "KH", color: "#0f3d8f", ja: "京阪本線",             en: "Keihan Main Line" },
  KHU: { kind: "fill", code: "KH", color: "#0f3d8f", ja: "京阪宇治線",           en: "Keihan Uji Line" },
  KHK: { kind: "fill", code: "OT", color: "#5ab5db", ja: "京阪京津線",           en: "Keihan Keishin Line" },
  RDN: { kind: "fill", code: "A",  color: "#7b2d6b", ja: "嵐電 嵐山本線",        en: "Randen Arashiyama Line" }
})) if (!window.LINES[k]) window.LINES[k] = v;

// Announcements are in for every station.
// Announcements: "../audio/announcements/kyoto-tozai-line/NN - <en>.mp3", NN = T number (01 六地蔵 … 17 太秦天神川).
// Melodies (2026-12-13): William's departure-melody folder. `mel` is the tune heard riding ▶, `back` riding ◀ (where the two differ).
Object.assign(window.MELODIES, {
  "ktz-a51eb7": "醍醐寺の鷺 (発車メロディ 太秦天神川方面)",
  "ktz-9b59a0": "古都の朝霧 (発車メロディ 六地蔵方面)"
});
window.STATIONS = [
  { n: 1,  ja: "六地蔵",       en: "Rokujizo",           code: "", lat: 34.9473, lon: 135.7969, mel: "ktz-a51eb7", tr: ["JWD", "KHU"] },
  { n: 2,  ja: "石田",         en: "Ishida",             code: "", lat: 34.9553, lon: 135.8028, mel: "ktz-a51eb7", back: "ktz-9b59a0", tr: [] },
  { n: 3,  ja: "醍醐",         en: "Daigo",              code: "", lat: 34.9587, lon: 135.8112, mel: "ktz-a51eb7", back: "ktz-9b59a0", tr: [] },
  { n: 4,  ja: "小野",         en: "Ono",                code: "", lat: 34.9680, lon: 135.8129, mel: "ktz-a51eb7", back: "ktz-9b59a0", tr: [] },
  { n: 5,  ja: "椥辻",         en: "Nagitsuji",          code: "", lat: 34.9770, lon: 135.8135, mel: "ktz-a51eb7", back: "ktz-9b59a0", tr: [] },
  { n: 6,  ja: "東野",         en: "Higashino",          code: "", lat: 34.9852, lon: 135.8140, mel: "ktz-a51eb7", back: "ktz-9b59a0", tr: [] },
  { n: 7,  ja: "山科",         en: "Yamashina",          code: "", lat: 34.9928, lon: 135.8143, mel: "ktz-a51eb7", back: "ktz-9b59a0", tr: ["JWBW", "JWB", "KHK"] },
  { n: 8,  ja: "御陵",         en: "Misasagi",           code: "", lat: 34.9966, lon: 135.8011, mel: "harubiraki", back: "shisendoshishiodoshi", tr: ["KHK"] },
  { n: 9,  ja: "蹴上",         en: "Keage",              code: "", lat: 35.0067, lon: 135.7896, mel: "ktz-a51eb7", back: "ktz-9b59a0", tr: [] },
  { n: 10, ja: "東山",         en: "Higashiyama",        code: "", lat: 35.0091, lon: 135.7788, mel: "ktz-a51eb7", back: "ktz-9b59a0", tr: [] },
  { n: 11, ja: "三条京阪",     en: "Sanjo Keihan",       code: "", lat: 35.0093, lon: 135.7724, mel: "ktz-a51eb7", back: "ktz-9b59a0", tr: ["KHL"] },
  { n: 12, ja: "京都市役所前", en: "Kyoto Shiyakusho-mae", code: "", lat: 35.0109, lon: 135.7679, mel: "ktz-a51eb7", back: "ktz-9b59a0", tr: [] },
  { n: 13, ja: "烏丸御池",     en: "Karasuma Oike",      code: "", lat: 35.0109, lon: 135.7597, mel: "ktz-a51eb7", back: "ktz-9b59a0", tr: ["KMK"] },
  { n: 14, ja: "二条城前",     en: "Nijojo-mae",         code: "", lat: 35.0106, lon: 135.7488, mel: "ktz-a51eb7", back: "ktz-9b59a0", tr: [] },
  { n: 15, ja: "二条",         en: "Nijo",               code: "", lat: 35.0104, lon: 135.7416, mel: "ktz-a51eb7", back: "ktz-9b59a0", tr: ["JWE"] },
  { n: 16, ja: "西大路御池",   en: "Nishioji Oike",      code: "", lat: 35.0106, lon: 135.7314, mel: "ktz-a51eb7", back: "ktz-9b59a0", tr: [] },
  { n: 17, ja: "太秦天神川",   en: "Uzumasa Tenjingawa", code: "", lat: 35.0128, lon: 135.7172, mel: "ktz-9b59a0", tr: ["RDN"] }
];
