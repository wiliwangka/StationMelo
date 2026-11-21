// 都営大江戸線 (Toei Ōedo Line), in the order a through train runs: E38 光が丘 → E29 → E01 都庁前 → E02 … E28 新宿.
// The line is a "6": the tail 光が丘–都庁前 joins a loop 都庁前 → 飯田橋 → 両国 → 大門 → 六本木 → 新宿 → 都庁前.
// `loopTo` (index of 都庁前) tells ../shared/app.js to also draw the last segment 新宿 → 都庁前.
// Coordinates are approximate.
window.LINE = {
  code: "E", ja: "都営大江戸線", key: "oedo", loop: false, loopTo: 10, done: "全駅！",
  map: { type: "fit", even: 0.6, rot: -65, H: 900, padT: 40, padB: 50, padX: 110, side: "l", hW: 600, hPadX: 80, hLabel: 40, hGap: 60 }
};

// Toei plays one tune per direction across the network (shared files in ../shared/melodies/).
// Which Ōedo direction plays which is not confirmed yet, so every station uses 「メロディー（都営）」 for now.
window.MELODIES = Object.assign(window.MELODIES || {}, {
  toeimelody: "メロディー（都営）", sunaonakokoro: "素直な心"
});

// Transfer lines only this page needs.
Object.assign(window.LINES, {
  STM: { kind: "fill", code: "SI", color: "#ef810f", ja: "西武豊島線", en: "Seibu Toshima Line" }
});

// n = official station number (E01–E38); the announcement file is "train announcement/NN - <en>.mp3".
const M = "toeimelody";
window.STATIONS = [
  { n: 38, ja: "光が丘",         en: "Hikarigaoka",            code: "", lat: 35.7583, lon: 139.6286, mel: M, tr: [] },
  { n: 37, ja: "練馬春日町",     en: "Nerima-kasugacho",       code: "", lat: 35.7509, lon: 139.6403, mel: M, tr: [] },
  { n: 36, ja: "豊島園",         en: "Toshimaen",              code: "", lat: 35.7420, lon: 139.6481, mel: M, tr: ["STM"] },
  { n: 35, ja: "練馬",           en: "Nerima",                 code: "", lat: 35.7378, lon: 139.6541, mel: M, tr: ["SI"] },
  { n: 34, ja: "新江古田",       en: "Shin-egota",             code: "", lat: 35.7330, lon: 139.6697, mel: M, tr: [] },
  { n: 33, ja: "落合南長崎",     en: "Ochiai-minami-nagasaki", code: "", lat: 35.7229, lon: 139.6830, mel: M, tr: [] },
  { n: 32, ja: "中井",           en: "Nakai",                  code: "", lat: 35.7150, lon: 139.6866, side: "r", mel: M, tr: ["SS"] },
  { n: 31, ja: "東中野",         en: "Higashi-nakano",         code: "", lat: 35.7070, lon: 139.6830, mel: M, tr: ["JB"] },
  { n: 30, ja: "中野坂上",       en: "Nakano-sakaue",          code: "", lat: 35.6970, lon: 139.6825, mel: M, tr: ["M"] },
  { n: 29, ja: "西新宿五丁目",   en: "Nishi-shinjuku-gochome", code: "", lat: 35.6898, lon: 139.6862, mel: M, tr: [] },
  { n: 1,  ja: "都庁前",         en: "Tochomae",               code: "", lat: 35.6906, lon: 139.6925, side: "r", mel: M, tr: [] },
  { n: 2,  ja: "新宿西口",       en: "Shinjuku-nishiguchi",    code: "", lat: 35.6932, lon: 139.6990, side: "r", mel: M, tr: ["JY", "JC", "JB", "JA", "JS", "M", "KO", "OH", "SS"] },
  { n: 3,  ja: "東新宿",         en: "Higashi-shinjuku",       code: "", lat: 35.6979, lon: 139.7076, side: "r", mel: M, tr: ["F"] },
  { n: 4,  ja: "若松河田",       en: "Wakamatsu-kawada",       code: "", lat: 35.6990, lon: 139.7183, side: "r", mel: M, tr: [] },
  { n: 5,  ja: "牛込柳町",       en: "Ushigome-yanagicho",     code: "", lat: 35.6993, lon: 139.7256, side: "r", mel: M, tr: [] },
  { n: 6,  ja: "牛込神楽坂",     en: "Ushigome-kagurazaka",    code: "", lat: 35.7015, lon: 139.7363, mel: M, tr: [] },
  { n: 7,  ja: "飯田橋",         en: "Iidabashi",              code: "", lat: 35.7022, lon: 139.7449, hSide: "b", mel: M, tr: ["JB", "T", "Y", "N"] },
  { n: 8,  ja: "春日",           en: "Kasuga",                 code: "", lat: 35.7090, lon: 139.7530, mel: M, tr: ["I", "M", "N"] },
  { n: 9,  ja: "本郷三丁目",     en: "Hongo-sanchome",         code: "", lat: 35.7068, lon: 139.7608, mel: M, tr: ["M"] },
  { n: 10, ja: "上野御徒町",     en: "Ueno-okachimachi",       code: "", lat: 35.7076, lon: 139.7745, mel: M, tr: ["G", "H", "JY", "JK"] },
  { n: 11, ja: "新御徒町",       en: "Shin-okachimachi",       code: "", lat: 35.7072, lon: 139.7818, mel: M, tr: ["TX"] },
  { n: 12, ja: "蔵前",           en: "Kuramae",                code: "", lat: 35.7033, lon: 139.7907, mel: M, tr: ["A"] },
  { n: 13, ja: "両国",           en: "Ryogoku",                code: "", lat: 35.6967, lon: 139.7976, mel: M, tr: ["JB"] },
  { n: 14, ja: "森下",           en: "Morishita",              code: "", lat: 35.6880, lon: 139.7967, mel: M, tr: ["S"] },
  { n: 15, ja: "清澄白河",       en: "Kiyosumi-shirakawa",     code: "", lat: 35.6812, lon: 139.7990, mel: M, tr: ["Z"] },
  { n: 16, ja: "門前仲町",       en: "Monzen-nakacho",         code: "", lat: 35.6720, lon: 139.7958, mel: M, tr: ["T"] },
  { n: 17, ja: "月島",           en: "Tsukishima",             code: "", lat: 35.6650, lon: 139.7842, mel: M, tr: ["Y"] },
  { n: 18, ja: "勝どき",         en: "Kachidoki",              code: "", lat: 35.6588, lon: 139.7770, mel: M, tr: [] },
  { n: 19, ja: "築地市場",       en: "Tsukijishijo",           code: "", lat: 35.6646, lon: 139.7686, mel: M, tr: [] },
  { n: 20, ja: "汐留",           en: "Shiodome",               code: "", lat: 35.6646, lon: 139.7608, side: "r", mel: M, tr: ["U", "JY", "JK", "G", "A"] },
  { n: 21, ja: "大門",           en: "Daimon",                 code: "", lat: 35.6566, lon: 139.7556, mel: M, tr: ["A", "JY", "JK", "MO"] },
  { n: 22, ja: "赤羽橋",         en: "Akabanebashi",           code: "", lat: 35.6551, lon: 139.7437, mel: M, tr: [] },
  { n: 23, ja: "麻布十番",       en: "Azabu-juban",            code: "", lat: 35.6555, lon: 139.7366, mel: M, tr: ["N"] },
  { n: 24, ja: "六本木",         en: "Roppongi",               code: "", lat: 35.6633, lon: 139.7317, mel: M, tr: ["H"] },
  { n: 25, ja: "青山一丁目",     en: "Aoyama-itchome",         code: "", lat: 35.6727, lon: 139.7240, mel: M, tr: ["G", "Z"] },
  { n: 26, ja: "国立競技場",     en: "Kokuritsu-kyogijo",      code: "", lat: 35.6798, lon: 139.7145, mel: M, tr: ["JB"] },
  { n: 27, ja: "代々木",         en: "Yoyogi",                 code: "", lat: 35.6833, lon: 139.7020, side: "l", mel: M, tr: ["JY", "JB"] },
  { n: 28, ja: "新宿",           en: "Shinjuku",               code: "", lat: 35.6886, lon: 139.6996, side: "l", hSide: "r", mel: M, tr: ["JY", "JC", "JB", "JA", "JS", "M", "S", "KO", "OH"] }
];
