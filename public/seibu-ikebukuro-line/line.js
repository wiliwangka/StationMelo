// 西武池袋線 SI01 池袋 → SI31 吾野. Trains run on from 吾野 onto the 西武秩父線 (SI32 西吾野 – SI36 西武秩父, e.g.
// ラビュー), which is not on this page: 吾野 draws it as a dotted line (`thru`).
// Read by ../shared/app.js. Coordinates are approximate. Trains reverse at 飯能 (SI26) and head back east to 東飯能.
// The 豊島線 (練馬–豊島園), 西武有楽町線 (練馬–小竹向原) and 狭山線 (西所沢–西武球場前) are not on this page.
window.LINE = {
  code: "SI", ja: "西武池袋線", key: "si", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 1, H: 1100, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 30 }
};

// Transfer lines only this page uses (added only where missing, so parallel pages can define the same keys).
for (const [k, v] of Object.entries({
  SIC: { kind: "fill", code: "SI", color: "#ef810f", ja: "西武秩父線",           en: "Seibu Chichibu Line" },
  STM: { kind: "fill", code: "SI", color: "#ef810f", ja: "西武豊島線", en: "Seibu Toshima Line" },
  SY: { kind: "fill", code: "SI", color: "#ef810f", ja: "西武有楽町線", en: "Seibu Yūrakuchō Line" }
})) if (!window.LINES[k]) window.LINES[k] = v;

// Display names for the melody files in ../audio/melodies/ (no recordings yet, see below).
window.MELODIES = {
  seibuginga999: "銀河鉄道999"
};

// What the platforms play (announcements are in, from William's final audio folder (2026-12-12); `mel` stays null where no recording is in yet):
// no per-station source found. Fans report 「銀河鉄道999」 at 大泉学園 (松本零士's home town); unverified.
// Announcements: William's final audio folder (2026-12-12), one for every station.
// Announcements: "../audio/announcements/seibu-ikebukuro-line/NN - <en>.mp3", NN = SI number (01 池袋 … 31 吾野).
// Melodies (2026-12-13): William's departure-melody folder. `mel` is the tune heard riding ▶, `back` riding ◀ (where the two differ).
Object.assign(window.MELODIES, {
  "si-7ce6bf": "西武メロディー4",
  "si-abf1c8": "俺は怪物くんだ B",
  "si-ed9194": "俺は怪物くんだ A",
  "si-7eb2ba": "西武メロディー4",
  "si-a4e204": "西武メロディー3",
  "si-79f94f": "西武メロディー2",
  "si-cdd4a3": "きれいな川",
  "si-690dba": "楽しい場所",
  "si-07b619": "西武メロディー1",
  "si-9fae67": "銀河鉄道999 上りver",
  "si-4407d6": "セカンド・ラブ",
  "si-0ac0fe": "DESIRE-情熱-",
  "si-b74b17": "となりのトトロ A",
  "si-433ae0": "となりのトトロ B",
  "si-e629bd": "茶摘み 下りver",
  "si-96f6c1": "茶摘み 上りver"
});
window.STATIONS = [
  { n: 1,    ja: "池袋",     en: "Ikebukuro",         code: "IKB",  lat: 35.7290, lon: 139.7115, mel: "si-7ce6bf", tr: ["JY", "JA", "JS", "TJ", "M", "Y", "F"] },
  { n: 2,    ja: "椎名町",    en: "Shiinamachi",       code: "",     lat: 35.7265, lon: 139.6942, mel: "si-abf1c8", back: "si-ed9194", tr: [] },
  { n: 3,    ja: "東長崎",    en: "Higashi-nagasaki",  code: "",     lat: 35.7301, lon: 139.6835, mel: "si-7eb2ba", back: "si-a4e204", tr: [] },
  { n: 4,    ja: "江古田",    en: "Ekoda",             code: "",     lat: 35.7378, lon: 139.6725, mel: "si-7eb2ba", back: "si-a4e204", tr: [] },
  { n: 5,    ja: "桜台",     en: "Sakuradai",         code: "",     lat: 35.7388, lon: 139.6624, mel: "si-7eb2ba", back: "si-a4e204", tr: [] },
  { n: 6,    ja: "練馬",     en: "Nerima",            code: "",     lat: 35.7379, lon: 139.6542, mel: "si-79f94f", back: "si-a4e204", tr: ["E", "STM", "SY"] },
  { n: 7,    ja: "中村橋",    en: "Nakamurabashi",     code: "",     lat: 35.7369, lon: 139.6370, mel: "si-7eb2ba", back: "si-a4e204", tr: [] },
  { n: 8,    ja: "富士見台",   en: "Fujimidai",         code: "",     lat: 35.7360, lon: 139.6292, mel: "si-7eb2ba", back: "si-a4e204", tr: [] },
  { n: 9,    ja: "練馬高野台",  en: "Nerima-takanodai",  code: "",     lat: 35.7406, lon: 139.6170, mel: "si-cdd4a3", back: "si-690dba", tr: [] },
  { n: 10,   ja: "石神井公園",  en: "Shakujii-koen",     code: "",     lat: 35.7436, lon: 139.6066, mel: "si-7eb2ba", back: "si-07b619", tr: [] },
  { n: 11,   ja: "大泉学園",   en: "Oizumi-gakuen",     code: "",     lat: 35.7495, lon: 139.5862, mel: "seibuginga999", back: "si-9fae67", tr: [] },
  { n: 12,   ja: "保谷",     en: "Hoya",              code: "",     lat: 35.7480, lon: 139.5671, mel: "si-7eb2ba", back: "si-07b619", tr: [] },
  { n: 13,   ja: "ひばりヶ丘",  en: "Hibarigaoka",       code: "",     lat: 35.7513, lon: 139.5459, mel: "si-7eb2ba", back: "si-a4e204", tr: [] },
  { n: 14,   ja: "東久留米",   en: "Higashi-kurume",    code: "",     lat: 35.7584, lon: 139.5297, mel: "si-7eb2ba", back: "si-a4e204", tr: [] },
  { n: 15,   ja: "清瀬",     en: "Kiyose",            code: "",     lat: 35.7720, lon: 139.5194, mel: "si-4407d6", back: "si-0ac0fe", tr: [] },
  { n: 16,   ja: "秋津",     en: "Akitsu",            code: "",     lat: 35.7786, lon: 139.4958, mel: "si-7eb2ba", back: "si-a4e204", tr: ["JM"] },
  { n: 17,   ja: "所沢",     en: "Tokorozawa",        code: "",     lat: 35.7867, lon: 139.4730, mel: "si-b74b17", back: "si-433ae0", tr: ["SS"] },
  { n: 18,   ja: "西所沢",    en: "Nishi-tokorozawa",  code: "",     lat: 35.7894, lon: 139.4545, mel: "si-7eb2ba", back: "si-a4e204", tr: ["SIS"] },
  { n: 19,   ja: "小手指",    en: "Kotesashi",         code: "",     lat: 35.7953, lon: 139.4245, mel: "si-7eb2ba", back: "si-a4e204", tr: [] },
  { n: 20,   ja: "狭山ヶ丘",   en: "Sayamagaoka",       code: "",     lat: 35.8005, lon: 139.4130, mel: "si-7eb2ba", back: "si-a4e204", tr: [] },
  { n: 21,   ja: "武蔵藤沢",   en: "Musashi-fujisawa",  code: "",     lat: 35.8083, lon: 139.4040, mel: "si-7eb2ba", back: "si-a4e204", tr: [] },
  { n: 22,   ja: "稲荷山公園",  en: "Inariyama-koen",    code: "",     lat: 35.8226, lon: 139.3950, mel: "si-7eb2ba", back: "si-a4e204", tr: [] },
  { n: 23,   ja: "入間市",    en: "Irumashi",          code: "",     lat: 35.8357, lon: 139.3911, mel: "si-e629bd", back: "si-96f6c1", tr: [] },
  { n: 24,   ja: "仏子",     en: "Bushi",             code: "",     lat: 35.8454, lon: 139.3633, mel: "si-7eb2ba", back: "si-a4e204", tr: [] },
  { n: 25,   ja: "元加治",    en: "Motokaji",          code: "",     lat: 35.8446, lon: 139.3432, mel: "si-7eb2ba", back: "si-a4e204", tr: [] },
  { n: 26,   ja: "飯能",     en: "Hanno",             code: "",     lat: 35.8556, lon: 139.3277, mel: "si-a4e204", tr: [] },
  { n: 27,   side: "t", ja: "東飯能",    en: "Higashi-hanno",     code: "",     lat: 35.8607, lon: 139.3375, mel: null, tr: ["HC"] },
  { n: 28,   side: "l", ja: "高麗",     en: "Koma",              code: "",     lat: 35.8781, lon: 139.3298, mel: null, tr: [] },
  { n: 29,   ja: "武蔵横手",   en: "Musashi-yokote",    code: "",     lat: 35.8847, lon: 139.3047, mel: null, tr: [] },
  { n: 30,   ja: "東吾野",    en: "Higashi-agano",     code: "",     lat: 35.8890, lon: 139.2834, mel: null, tr: [] },
  { n: 31,   ja: "吾野",     en: "Agano",             code: "",     lat: 35.8946, lon: 139.2600, mel: null, tr: ["SIC"], thru: ["SIC"] }
];
