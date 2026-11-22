// 京都市営地下鉄烏丸線 K01 国際会館 → K15 竹田 (south-bound order). Read by ../shared/app.js. Coordinates are approximate.
// Transfers follow the Kyoto City Transportation Bureau's station table (walking-only links to other names are left out,
// except 四条 ↔ 阪急 烏丸, which is one interchange under 四条烏丸). 近鉄京都線 trains run through from 竹田.
window.LINE = {
  code: "K", ja: "烏丸線", key: "kmk", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.9, H: 760, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../shared/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// Transfer lines only the two 京都市営地下鉄 pages use (both pages define them, added only where missing).
for (const [k, v] of Object.entries({
  KTZ: { kind: "ring", code: "T",  color: "#ee5a24", ja: "京都市営地下鉄東西線", en: "Kyoto Subway Tōzai Line", page: "../kyoto-tozai-line/" },
  HKK: { kind: "fill", code: "HK", color: "#8c1d2f", ja: "阪急京都線",           en: "Hankyū Kyōto Line" },
  KHL: { kind: "fill", code: "KH", color: "#0f3d8f", ja: "京阪本線",             en: "Keihan Main Line" },
  KHU: { kind: "fill", code: "KH", color: "#0f3d8f", ja: "京阪宇治線",           en: "Keihan Uji Line" },
  KHK: { kind: "fill", code: "OT", color: "#5ab5db", ja: "京阪京津線",           en: "Keihan Keishin Line" },
  RDN: { kind: "fill", code: "A",  color: "#7b2d6b", ja: "嵐電 嵐山本線",        en: "Randen Arashiyama Line" }
})) if (!window.LINES[k]) window.LINES[k] = v;

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = K number (01 国際会館 … 15 竹田).
window.STATIONS = [
  { n: 1,  ann: false, ja: "国際会館",   en: "Kokusaikaikan",  code: "", lat: 35.0646, lon: 135.7838, mel: null, tr: [] },
  { n: 2,  ann: false, ja: "松ヶ崎",     en: "Matsugasaki",    code: "", lat: 35.0522, lon: 135.7743, mel: null, tr: [] },
  { n: 3,  ann: false, ja: "北山",       en: "Kitayama",       code: "", lat: 35.0516, lon: 135.7621, mel: null, tr: [] },
  { n: 4,  ann: false, ja: "北大路",     en: "Kitaoji",        code: "", lat: 35.0440, lon: 135.7588, mel: null, tr: [] },
  { n: 5,  ann: false, ja: "鞍馬口",     en: "Kuramaguchi",    code: "", lat: 35.0372, lon: 135.7590, mel: null, tr: [] },
  { n: 6,  ann: false, ja: "今出川",     en: "Imadegawa",      code: "", lat: 35.0299, lon: 135.7597, mel: null, tr: [] },
  { n: 7,  ann: false, ja: "丸太町",     en: "Marutamachi",    code: "", lat: 35.0178, lon: 135.7596, mel: null, tr: [] },
  { n: 8,  ann: false, ja: "烏丸御池",   en: "Karasuma Oike",  code: "", lat: 35.0109, lon: 135.7597, mel: null, tr: ["KTZ"] },
  { n: 9,  ann: false, ja: "四条",       en: "Shijo",          code: "", lat: 35.0036, lon: 135.7596, mel: null, tr: ["HKK"] },
  { n: 10, ann: false, ja: "五条",       en: "Gojo",           code: "", lat: 34.9962, lon: 135.7597, mel: null, tr: [] },
  { n: 11, ann: false, ja: "京都",       en: "Kyoto",          code: "", lat: 34.9858, lon: 135.7588, mel: null, tr: ["SKT", "JWA", "JWB", "JWE", "JWD", "KIN"] },
  { n: 12, ann: false, ja: "九条",       en: "Kujo",           code: "", lat: 34.9806, lon: 135.7593, mel: null, tr: [] },
  { n: 13, ann: false, ja: "十条",       en: "Jujo",           code: "", lat: 34.9724, lon: 135.7592, mel: null, tr: [] },
  { n: 14, ann: false, ja: "くいな橋",   en: "Kuinabashi",     code: "", lat: 34.9638, lon: 135.7604, mel: null, tr: [] },
  { n: 15, ann: false, ja: "竹田",       en: "Takeda",         code: "", lat: 34.9545, lon: 135.7577, mel: null, tr: ["KIN"] }
];
