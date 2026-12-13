// 東急東横線 TY01 渋谷 → TY21 横浜. Trains run on from 横浜 onto the みなとみらい線 (not on this page): 横浜 draws it
// as a dotted line (`thru`).
// Read by ../shared/app.js. Coordinates are approximate. Transfers follow Tokyu's / rosen-zu.net's station lists.
window.LINE = {
  code: "TY", ja: "東急東横線", key: "ty", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.85, H: 900, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 58, hLabel: 80, hAngle: 45, hGap: 24 }
};

// Transfer lines only this page uses (added only where missing, so parallel pages can define the same keys).
for (const [k, v] of Object.entries({
  OMT: { kind: "fill", code: "OM", color: "#f18c43", ja: "東急大井町線",         en: "Tōkyū Ōimachi Line" },
  TSH: { kind: "fill", code: "SH", color: "#00a0e9", ja: "東急新横浜線",         en: "Tōkyū Shin-Yokohama Line" },
  YG:  { kind: "ring", code: "G",  color: "#00a352", ja: "横浜市営地下鉄グリーンライン", en: "Yokohama Subway Green Line" }
})) if (!window.LINES[k]) window.LINES[k] = v;

// Display names for the departure-melody files in ../audio/melodies/.
window.MELODIES = {
  tyshibuya: "Departing from New Shibuya Terminal", frontalerabbit: "FRONTALE RABBIT",
  todorokeaoki: "轟け!青き魂", tymukaiya: "東横線 発車サイン音 (向谷実)"
};

// What the platforms play (announcements are in, from William's final audio folder (2026-12-12); `mel` stays null where no recording is in yet):
// - Since 1 Nov 2025 the Toyoko trains themselves play a 発車サイン音 written by 向谷実 (Tokyu release 2025-10-23),
//   on 渋谷–横浜 and 日吉–新横浜. One tune for the line → file tymukaiya.mp3 for every TY station without its own.
// - Station-specific melodies (takumick.com, 2020): 渋谷 "Departing from New Shibuya Terminal" (2013, SUPER BELL"Z ×
//   向谷実), 新丸子 / 元住吉 "FRONTALE RABBIT", 武蔵小杉 「轟け!青き魂」 (川崎フロンターレ). Unverified after 2025.
// Melodies: from the same folder (ekimero.com station recordings, or YouTube cuts where ekimero has none); `mel` plays riding ▶, `back` riding ◀. Announcements: William's final audio folder (2026-12-12), one for every station.
// Announcements: "../audio/announcements/toyoko-line/NN - <en>.mp3", NN = position in riding order (01 渋谷 … 21 横浜).
// Melodies (2026-12-13): William's departure-melody folder. `mel` is the tune heard riding ▶, `back` riding ◀ (where the two differ).
Object.assign(window.MELODIES, {
  "ty-f26866": "東横線発車サイン音 (上り)"
});
window.STATIONS = [
  { n: 1,  ja: "渋谷",       en: "Shibuya",          code: "SBY", lat: 35.6580, lon: 139.7016, mel: "tyshibuya", tr: ["JY", "JA", "JS", "G", "Z", "F", "DT", "IN"], thru: ["F"] },
  { n: 2,  ja: "代官山",     en: "Daikanyama",       code: "",    lat: 35.6481, lon: 139.7033, mel: "tymukaiya", back: "ty-f26866", tr: [] },
  { n: 3,  ja: "中目黒",     en: "Naka-meguro",      code: "",    lat: 35.6440, lon: 139.6990, mel: "tymukaiya", back: "ty-f26866", tr: ["H"] },
  { n: 4,  ja: "祐天寺",     en: "Yutenji",          code: "",    lat: 35.6371, lon: 139.6911, mel: "tymukaiya", back: "ty-f26866", tr: [] },
  { n: 5,  ja: "学芸大学",   en: "Gakugei-daigaku",  code: "",    lat: 35.6286, lon: 139.6851, mel: "tymukaiya", back: "ty-f26866", tr: [] },
  { n: 6,  ja: "都立大学",   en: "Toritsu-daigaku",  code: "",    lat: 35.6178, lon: 139.6764, mel: "tymukaiya", back: "ty-f26866", tr: [] },
  { n: 7,  ja: "自由が丘",   en: "Jiyugaoka",        code: "",    lat: 35.6076, lon: 139.6687, mel: "tymukaiya", back: "ty-f26866", tr: ["OMT"] },
  { n: 8,  ja: "田園調布",   en: "Den-en-chofu",     code: "",    lat: 35.5968, lon: 139.6676, mel: "tymukaiya", back: "ty-f26866", tr: ["MG"] },
  { n: 9,  ja: "多摩川",     en: "Tamagawa",         code: "",    lat: 35.5898, lon: 139.6688, mel: "tymukaiya", back: "ty-f26866", tr: ["MG", "TM"] },
  { n: 10, ja: "新丸子",     en: "Shin-maruko",      code: "",    lat: 35.5803, lon: 139.6618, mel: "frontalerabbit", tr: ["MG"] },
  { n: 11, ja: "武蔵小杉",   en: "Musashi-kosugi",   code: "",    lat: 35.5763, lon: 139.6596, mel: "todorokeaoki", tr: ["MG", "JN", "JO", "JS"] },
  { n: 12, ja: "元住吉",     en: "Motosumiyoshi",    code: "",    lat: 35.5643, lon: 139.6537, mel: "frontalerabbit", tr: ["MG"] },
  { n: 13, ja: "日吉",       en: "Hiyoshi",          code: "",    lat: 35.5535, lon: 139.6466, mel: "tymukaiya", back: "ty-f26866", tr: ["MG", "TSH", "YG"] },
  { n: 14, ja: "綱島",       en: "Tsunashima",       code: "",    lat: 35.5370, lon: 139.6346, mel: "tymukaiya", back: "ty-f26866", tr: ["TSH"] },
  { n: 15, ja: "大倉山",     en: "Okurayama",        code: "",    lat: 35.5226, lon: 139.6295, mel: "tymukaiya", back: "ty-f26866", tr: [] },
  { n: 16, ja: "菊名",       en: "Kikuna",           code: "",    lat: 35.5096, lon: 139.6306, mel: "tymukaiya", back: "ty-f26866", tr: ["JH"] },
  { n: 17, ja: "妙蓮寺",     en: "Myorenji",         code: "",    lat: 35.4979, lon: 139.6343, mel: "tymukaiya", back: "ty-f26866", tr: [] },
  { n: 18, ja: "白楽",       en: "Hakuraku",         code: "",    lat: 35.4881, lon: 139.6252, mel: "tymukaiya", back: "ty-f26866", tr: [] },
  { n: 19, ja: "東白楽",     en: "Higashi-hakuraku", code: "",    lat: 35.4826, lon: 139.6308, mel: "tymukaiya", back: "ty-f26866", tr: [] },
  { n: 20, ja: "反町",       en: "Tammachi",         code: "",    lat: 35.4742, lon: 139.6247, mel: "tymukaiya", back: "ty-f26866", tr: [] },
  { n: 21, ja: "横浜",       en: "Yokohama",         code: "YHM", lat: 35.4658, lon: 139.6223, mel: "ty-f26866", tr: ["JK", "JT", "JO", "JS", "JH", "KK", "SO", "YB", "MM"], thru: ["MM"] }
];
window.LINE.annNo = (s) => window.STATIONS.indexOf(s) + 1;
