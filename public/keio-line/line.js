// 京王線 KO01 新宿 → KO34 京王八王子 (下り order, via the 京王新線 stations 初台 / 幡ヶ谷), plus the 高尾線
// (KO48 京王片倉 → KO53 高尾山口) as a branch from KO33 北野. Read by ../shared/app.js. Coordinates are approximate.
// KO35–KO47 are the 相模原線 / 競馬場線 / 動物園線, so they are not on this page.
// The branch stations come last; `from: 32` joins 京王片倉 to 北野 (index 32), so the map draws a "Y" and ◀ / ▶ and
// auto mode follow the track (◀ / ▶ at 北野 open a branch picker; auto mode rides by station number and jumps to the
// unvisited branch at the end, see app.js).
window.LINE = {
  code: "KO", ja: "京王線・高尾線", key: "ko", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 1, H: 1000, padT: 40, padB: 60, padX: 150, side: "r", hW: 600, hPadX: 50, hLabel: 80, hAngle: 45, hGap: 30 }
};

// Display names for the melody files in ../shared/melodies/ (none on the site yet, see below).
window.MELODIES = {
  keiohatsudai: "ガーランド・ワルツ / 凱旋行進曲",
  keiomeidaimae: "明治大学校歌",
  keiosengawa: "おもちゃの兵隊のマーチ",
  keiotsutsujigaoka: "思い出のアルバム",
  keioshibasaki: "今日の日はさようなら",
  keiokokuryo: "太陽にほえろ！ / 西部警察",
  keiofuda: "いつでも夢を",
  keiochofu: "ありがとう (いきものがかり)",
  keionishichofu: "新選組！ メインテーマ",
  keiotobitakyu: "東京ブギウギ / You'll Never Walk Alone",
  keiofuchu: "ぶんぶんぶん / 府中小唄",
  keioseiseki: "カントリー・ロード",
  keiohachioji: "ヒーロー / あとひとつ (FUNKY MONKEY BABYS)"
};

// What the platforms play (no audio on the site yet, so every `mel` is null and every `ann` is false):
// Keio's station tunes are 列車接近メロディ (played as the train approaches), from Keio's press releases (2012–2021).
// The other stations use Keio's standard approach chime; no source found for the 高尾線 stations.
// Once William's files are in, set `mel` to the file name and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = position in riding order (01 新宿 … 34 京王八王子,
// 35 京王片倉 … 40 高尾山口).
window.STATIONS = [
  { n: 1,    ann: false, ja: "新宿",      en: "Shinjuku",             code: "SJK",  lat: 35.6905, lon: 139.6989, mel: null, tr: ["JY", "JC", "JB", "JA", "JS", "OH", "M", "S", "E"], thru: ["S"] },
  { n: 2,    ann: false, ja: "初台",      en: "Hatsudai",             code: "",     lat: 35.6810, lon: 139.6865, mel: null, tr: [] },
  { n: 3,    ann: false, ja: "幡ヶ谷",     en: "Hatagaya",             code: "",     lat: 35.6774, lon: 139.6762, mel: null, tr: [] },
  { n: 4,    ann: false, ja: "笹塚",      en: "Sasazuka",             code: "",     lat: 35.6738, lon: 139.6672, mel: null, tr: [] },
  { n: 5,    ann: false, ja: "代田橋",     en: "Daitabashi",           code: "",     lat: 35.6710, lon: 139.6593, mel: null, tr: [] },
  { n: 6,    ann: false, ja: "明大前",     en: "Meidaimae",            code: "",     lat: 35.6684, lon: 139.6504, mel: null, tr: ["IN"] },
  { n: 7,    ann: false, ja: "下高井戸",    en: "Shimo-takaido",        code: "",     lat: 35.6662, lon: 139.6413, mel: null, tr: ["TSG"] },
  { n: 8,    ann: false, ja: "桜上水",     en: "Sakurajosui",          code: "",     lat: 35.6676, lon: 139.6315, mel: null, tr: [] },
  { n: 9,    ann: false, ja: "上北沢",     en: "Kami-kitazawa",        code: "",     lat: 35.6688, lon: 139.6233, mel: null, tr: [] },
  { n: 10,   ann: false, ja: "八幡山",     en: "Hachimanyama",         code: "",     lat: 35.6698, lon: 139.6146, mel: null, tr: [] },
  { n: 11,   ann: false, ja: "芦花公園",    en: "Roka-koen",            code: "",     lat: 35.6703, lon: 139.6086, mel: null, tr: [] },
  { n: 12,   ann: false, ja: "千歳烏山",    en: "Chitose-karasuyama",   code: "",     lat: 35.6676, lon: 139.6005, mel: null, tr: [] },
  { n: 13,   ann: false, ja: "仙川",      en: "Sengawa",              code: "",     lat: 35.6623, lon: 139.5845, mel: null, tr: [] },
  { n: 14,   ann: false, ja: "つつじヶ丘",   en: "Tsutsujigaoka",        code: "",     lat: 35.6578, lon: 139.5753, mel: null, tr: [] },
  { n: 15,   ann: false, ja: "柴崎",      en: "Shibasaki",            code: "",     lat: 35.6537, lon: 139.5664, mel: null, tr: [] },
  { n: 16,   ann: false, ja: "国領",      en: "Kokuryo",              code: "",     lat: 35.6502, lon: 139.5577, mel: null, tr: [] },
  { n: 17,   ann: false, ja: "布田",      en: "Fuda",                 code: "",     lat: 35.6497, lon: 139.5513, mel: null, tr: [] },
  { n: 18,   ann: false, ja: "調布",      en: "Chofu",                code: "",     lat: 35.6518, lon: 139.5440, mel: null, tr: ["KOS"] },
  { n: 19,   ann: false, ja: "西調布",     en: "Nishi-chofu",          code: "",     lat: 35.6573, lon: 139.5300, mel: null, tr: [] },
  { n: 20,   ann: false, ja: "飛田給",     en: "Tobitakyu",            code: "",     lat: 35.6604, lon: 139.5236, mel: null, tr: [] },
  { n: 21,   ann: false, ja: "武蔵野台",    en: "Musashinodai",         code: "",     lat: 35.6643, lon: 139.5112, mel: null, tr: [] },
  { n: 22,   ann: false, ja: "多磨霊園",    en: "Tama-reien",           code: "",     lat: 35.6659, lon: 139.5026, mel: null, tr: [] },
  { n: 23,   ann: false, ja: "東府中",     en: "Higashi-fuchu",        code: "",     lat: 35.6687, lon: 139.4955, mel: null, tr: ["KOK"] },
  { n: 24,   ann: false, ja: "府中",      en: "Fuchu",                code: "",     lat: 35.6722, lon: 139.4800, mel: null, tr: [] },
  { n: 25,   ann: false, ja: "分倍河原",    en: "Bubaigawara",          code: "",     lat: 35.6686, lon: 139.4685, mel: null, tr: ["JN"] },
  { n: 26,   ann: false, ja: "中河原",     en: "Nakagawara",           code: "",     lat: 35.6597, lon: 139.4573, mel: null, tr: [] },
  { n: 27,   ann: false, ja: "聖蹟桜ヶ丘",   en: "Seiseki-sakuragaoka",  code: "",     lat: 35.6509, lon: 139.4469, mel: null, tr: [] },
  { n: 28,   ann: false, ja: "百草園",     en: "Mogusaen",             code: "",     lat: 35.6577, lon: 139.4318, mel: null, tr: [] },
  { n: 29,   ann: false, ja: "高幡不動",    en: "Takahata-fudo",        code: "",     lat: 35.6625, lon: 139.4129, mel: null, tr: ["TT", "KOD"] },
  { n: 30,   ann: false, ja: "南平",      en: "Minamidaira",          code: "",     lat: 35.6545, lon: 139.3923, mel: null, tr: [] },
  { n: 31,   ann: false, ja: "平山城址公園",  en: "Hirayamajoshi-koen",   code: "",     lat: 35.6475, lon: 139.3792, mel: null, tr: [] },
  { n: 32,   ann: false, ja: "長沼",      en: "Naganuma",             code: "",     lat: 35.6443, lon: 139.3647, mel: null, tr: [] },
  { n: 33,   ann: false, side: "l", ja: "北野",      en: "Kitano",               code: "",     lat: 35.6463, lon: 139.3532, mel: null, tr: [] },
  { n: 34,   ann: false, ja: "京王八王子",   en: "Keio-hachioji",        code: "",     lat: 35.6575, lon: 139.3438, mel: null, tr: ["JC", "JH", "HC"] },
  { n: 48,   ann: false, from: 32, side: "l", ja: "京王片倉",    en: "Keio-katakura",        code: "",     lat: 35.6406, lon: 139.3410, mel: null, tr: [] },
  { n: 49,   ann: false, side: "l", ja: "山田",      en: "Yamada",               code: "",     lat: 35.6370, lon: 139.3235, mel: null, tr: [] },
  { n: 50,   ann: false, side: "l", ja: "めじろ台",    en: "Mejirodai",            code: "",     lat: 35.6352, lon: 139.3110, mel: null, tr: [] },
  { n: 51,   ann: false, side: "l", ja: "狭間",      en: "Hazama",               code: "",     lat: 35.6339, lon: 139.2930, mel: null, tr: [] },
  { n: 52,   ann: false, side: "l", ja: "高尾",      en: "Takao",                code: "",     lat: 35.6420, lon: 139.2826, mel: null, tr: ["JC"] },
  { n: 53,   ann: false, side: "l", ja: "高尾山口",    en: "Takaosanguchi",        code: "",     lat: 35.6324, lon: 139.2700, mel: null, tr: [] }
];
