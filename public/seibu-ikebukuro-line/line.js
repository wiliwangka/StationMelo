// 西武池袋線 SI01 池袋 → SI31 吾野, then the 西武秩父線 SI32 西吾野 → SI36 西武秩父 (the through service, e.g. ラビュー).
// Read by ../shared/app.js. Coordinates are approximate. Trains reverse at 飯能 (SI26) and head back east to 東飯能.
// The 豊島線 (練馬–豊島園), 西武有楽町線 (練馬–小竹向原) and 狭山線 (西所沢–西武球場前) are not on this page.
window.LINE = {
  code: "SI", ja: "西武池袋線・秩父線", key: "si", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 1, H: 1100, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 30 }
};

// Transfer lines only this page uses (added only where missing, so parallel pages can define the same keys).
for (const [k, v] of Object.entries({
  STM: { kind: "fill", code: "SI", color: "#ef810f", ja: "西武豊島線", en: "Seibu Toshima Line" },
  SY: { kind: "fill", code: "SI", color: "#ef810f", ja: "西武有楽町線", en: "Seibu Yūrakuchō Line" }
})) if (!window.LINES[k]) window.LINES[k] = v;

// Display names for the melody files in ../shared/melodies/ (none on the site yet, see below).
window.MELODIES = {
  seibuginga999: "銀河鉄道999"
};

// What the platforms play (no audio on the site yet, so every `mel` is null and every `ann` is false):
// no per-station source found. Fans report 「銀河鉄道999」 at 大泉学園 (松本零士's home town); unverified.
// Once William's files are in, set `mel` to the file name and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = SI number (01 池袋 … 36 西武秩父).
window.STATIONS = [
  { n: 1,    ann: false, ja: "池袋",     en: "Ikebukuro",         code: "IKB",  lat: 35.7290, lon: 139.7115, mel: null, tr: ["JY", "JA", "JS", "TJ", "M", "Y", "F"] },
  { n: 2,    ann: false, ja: "椎名町",    en: "Shiinamachi",       code: "",     lat: 35.7265, lon: 139.6942, mel: null, tr: [] },
  { n: 3,    ann: false, ja: "東長崎",    en: "Higashi-nagasaki",  code: "",     lat: 35.7301, lon: 139.6835, mel: null, tr: [] },
  { n: 4,    ann: false, ja: "江古田",    en: "Ekoda",             code: "",     lat: 35.7378, lon: 139.6725, mel: null, tr: [] },
  { n: 5,    ann: false, ja: "桜台",     en: "Sakuradai",         code: "",     lat: 35.7388, lon: 139.6624, mel: null, tr: [] },
  { n: 6,    ann: false, ja: "練馬",     en: "Nerima",            code: "",     lat: 35.7379, lon: 139.6542, mel: null, tr: ["E", "STM", "SY"] },
  { n: 7,    ann: false, ja: "中村橋",    en: "Nakamurabashi",     code: "",     lat: 35.7369, lon: 139.6370, mel: null, tr: [] },
  { n: 8,    ann: false, ja: "富士見台",   en: "Fujimidai",         code: "",     lat: 35.7360, lon: 139.6292, mel: null, tr: [] },
  { n: 9,    ann: false, ja: "練馬高野台",  en: "Nerima-takanodai",  code: "",     lat: 35.7406, lon: 139.6170, mel: null, tr: [] },
  { n: 10,   ann: false, ja: "石神井公園",  en: "Shakujii-koen",     code: "",     lat: 35.7436, lon: 139.6066, mel: null, tr: [] },
  { n: 11,   ann: false, ja: "大泉学園",   en: "Oizumi-gakuen",     code: "",     lat: 35.7495, lon: 139.5862, mel: null, tr: [] },
  { n: 12,   ann: false, ja: "保谷",     en: "Hoya",              code: "",     lat: 35.7480, lon: 139.5671, mel: null, tr: [] },
  { n: 13,   ann: false, ja: "ひばりヶ丘",  en: "Hibarigaoka",       code: "",     lat: 35.7513, lon: 139.5459, mel: null, tr: [] },
  { n: 14,   ann: false, ja: "東久留米",   en: "Higashi-kurume",    code: "",     lat: 35.7584, lon: 139.5297, mel: null, tr: [] },
  { n: 15,   ann: false, ja: "清瀬",     en: "Kiyose",            code: "",     lat: 35.7720, lon: 139.5194, mel: null, tr: [] },
  { n: 16,   ann: false, ja: "秋津",     en: "Akitsu",            code: "",     lat: 35.7786, lon: 139.4958, mel: null, tr: ["JM"] },
  { n: 17,   ann: false, ja: "所沢",     en: "Tokorozawa",        code: "",     lat: 35.7867, lon: 139.4730, mel: null, tr: ["SS"] },
  { n: 18,   ann: false, ja: "西所沢",    en: "Nishi-tokorozawa",  code: "",     lat: 35.7894, lon: 139.4545, mel: null, tr: ["SIS"] },
  { n: 19,   ann: false, ja: "小手指",    en: "Kotesashi",         code: "",     lat: 35.7953, lon: 139.4245, mel: null, tr: [] },
  { n: 20,   ann: false, ja: "狭山ヶ丘",   en: "Sayamagaoka",       code: "",     lat: 35.8005, lon: 139.4130, mel: null, tr: [] },
  { n: 21,   ann: false, ja: "武蔵藤沢",   en: "Musashi-fujisawa",  code: "",     lat: 35.8083, lon: 139.4040, mel: null, tr: [] },
  { n: 22,   ann: false, ja: "稲荷山公園",  en: "Inariyama-koen",    code: "",     lat: 35.8226, lon: 139.3950, mel: null, tr: [] },
  { n: 23,   ann: false, ja: "入間市",    en: "Irumashi",          code: "",     lat: 35.8357, lon: 139.3911, mel: null, tr: [] },
  { n: 24,   ann: false, ja: "仏子",     en: "Bushi",             code: "",     lat: 35.8454, lon: 139.3633, mel: null, tr: [] },
  { n: 25,   ann: false, ja: "元加治",    en: "Motokaji",          code: "",     lat: 35.8446, lon: 139.3432, mel: null, tr: [] },
  { n: 26,   ann: false, ja: "飯能",     en: "Hanno",             code: "",     lat: 35.8556, lon: 139.3277, mel: null, tr: [] },
  { n: 27,   ann: false, side: "t", ja: "東飯能",    en: "Higashi-hanno",     code: "",     lat: 35.8607, lon: 139.3375, mel: null, tr: ["HC"] },
  { n: 28,   ann: false, side: "l", ja: "高麗",     en: "Koma",              code: "",     lat: 35.8781, lon: 139.3298, mel: null, tr: [] },
  { n: 29,   ann: false, ja: "武蔵横手",   en: "Musashi-yokote",    code: "",     lat: 35.8847, lon: 139.3047, mel: null, tr: [] },
  { n: 30,   ann: false, ja: "東吾野",    en: "Higashi-agano",     code: "",     lat: 35.8890, lon: 139.2834, mel: null, tr: [] },
  { n: 31,   ann: false, ja: "吾野",     en: "Agano",             code: "",     lat: 35.8946, lon: 139.2600, mel: null, tr: [] },
  { n: 32,   ann: false, ja: "西吾野",    en: "Nishi-agano",       code: "",     lat: 35.9016, lon: 139.2369, mel: null, tr: [] },
  { n: 33,   ann: false, ja: "正丸",     en: "Shomaru",           code: "",     lat: 35.9149, lon: 139.2157, mel: null, tr: [] },
  { n: 34,   ann: false, ja: "芦ヶ久保",   en: "Ashigakubo",        code: "",     lat: 35.9654, lon: 139.1622, mel: null, tr: [] },
  { n: 35,   ann: false, ja: "横瀬",     en: "Yokoze",            code: "",     lat: 35.9787, lon: 139.0993, mel: null, tr: [] },
  { n: 36,   ann: false, ja: "西武秩父",   en: "Seibu-chichibu",    code: "",     lat: 35.9909, lon: 139.0846, mel: null, tr: ["CHC"] }
];
