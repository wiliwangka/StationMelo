// 京王線 KO01 新宿 → KO34 京王八王子 (下り order, via the 京王新線 stations 初台 / 幡ヶ谷). Read by ../shared/app.js.
// Coordinates are approximate. The 高尾線 (KO48 京王片倉 → KO53 高尾山口, from 北野) is a separate line: 北野 shows it
// as a transfer chip.
// KO35–KO47 are the 相模原線 / 競馬場線 / 動物園線, so they are not on this page.
window.LINE = {
  code: "KO", ja: "京王線", key: "ko", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 1, H: 1000, padT: 40, padB: 60, padX: 150, side: "r", hW: 600, hPadX: 50, hLabel: 80, hAngle: 45, hGap: 30 }
};

// Display names for the melody files in ../audio/melodies/ (no recordings yet, see below).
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

// What the platforms play (announcements are in, from William's final audio folder (2026-12-12); `mel` stays null where no recording is in yet):
// Keio's station tunes are 列車接近メロディ (played as the train approaches), from Keio's press releases (2012–2021).
// The other stations use Keio's standard approach chime (see the MELODIES above).
// Announcements: William's final audio folder (2026-12-12), one for every station.
// Announcements: "../audio/announcements/keio-line/NN - <en>.mp3", NN = position in riding order (01 新宿 … 34 京王八王子).
// Melodies (2026-12-13): William's departure-melody folder. `mel` is the tune heard riding ▶, `back` riding ◀ (where the two differ).
Object.assign(window.MELODIES, {
  "in-4fa879": "京王汎用 接近メロディ (下り)",
  "ko-9c6e7b": "くるみ割り人形 下りver. (接近メロディ)",
  "ko-a1aee4": "くるみ割り人形 上りver. (接近メロディ)",
  "in-e5ddc1": "京王汎用 接近メロディ (上り)",
  "ko-03cf5d": "おもちゃの兵隊マーチ 末尾 (接近メロディ)",
  "ko-1fe5d1": "新選組 サビ (接近メロディ)",
  "ko-0c7414": "カントリーロード Aメロ (接近メロディ)"
});
window.STATIONS = [
  { n: 1,    ja: "新宿",      en: "Shinjuku",             code: "SJK",  lat: 35.6905, lon: 139.6989, mel: "in-4fa879", tr: ["JY", "JC", "JB", "JA", "JS", "OH", "M", "S", "E"], thru: ["S"] },
  { n: 2,    ja: "初台",      en: "Hatsudai",             code: "",     lat: 35.6810, lon: 139.6865, mel: "ko-9c6e7b", back: "ko-a1aee4", tr: [] },
  { n: 3,    ja: "幡ヶ谷",     en: "Hatagaya",             code: "",     lat: 35.6774, lon: 139.6762, mel: "in-4fa879", back: "in-e5ddc1", tr: [] },
  { n: 4,    ja: "笹塚",      en: "Sasazuka",             code: "",     lat: 35.6738, lon: 139.6672, mel: "in-4fa879", back: "in-e5ddc1", tr: [] },
  { n: 5,    ja: "代田橋",     en: "Daitabashi",           code: "",     lat: 35.6710, lon: 139.6593, mel: "in-4fa879", back: "in-e5ddc1", tr: [] },
  { n: 6,    ja: "明大前",     en: "Meidaimae",            code: "",     lat: 35.6684, lon: 139.6504, mel: "keiomeidaimae", tr: ["IN"] },
  { n: 7,    ja: "下高井戸",    en: "Shimo-takaido",        code: "",     lat: 35.6662, lon: 139.6413, mel: "in-4fa879", back: "in-e5ddc1", tr: ["TSG"] },
  { n: 8,    ja: "桜上水",     en: "Sakurajosui",          code: "",     lat: 35.6676, lon: 139.6315, mel: "in-4fa879", back: "in-e5ddc1", tr: [] },
  { n: 9,    ja: "上北沢",     en: "Kami-kitazawa",        code: "",     lat: 35.6688, lon: 139.6233, mel: "in-4fa879", back: "in-e5ddc1", tr: [] },
  { n: 10,   ja: "八幡山",     en: "Hachimanyama",         code: "",     lat: 35.6698, lon: 139.6146, mel: "in-4fa879", back: "in-e5ddc1", tr: [] },
  { n: 11,   ja: "芦花公園",    en: "Roka-koen",            code: "",     lat: 35.6703, lon: 139.6086, mel: "in-4fa879", back: "in-e5ddc1", tr: [] },
  { n: 12,   ja: "千歳烏山",    en: "Chitose-karasuyama",   code: "",     lat: 35.6676, lon: 139.6005, mel: "in-4fa879", back: "in-e5ddc1", tr: [] },
  { n: 13,   ja: "仙川",      en: "Sengawa",              code: "",     lat: 35.6623, lon: 139.5845, mel: "ko-03cf5d", tr: [] },
  { n: 14,   ja: "つつじヶ丘",   en: "Tsutsujigaoka",        code: "",     lat: 35.6578, lon: 139.5753, mel: "keiotsutsujigaoka", tr: [] },
  { n: 15,   ja: "柴崎",      en: "Shibasaki",            code: "",     lat: 35.6537, lon: 139.5664, mel: "keioshibasaki", tr: [] },
  { n: 16,   ja: "国領",      en: "Kokuryo",              code: "",     lat: 35.6502, lon: 139.5577, mel: "keiokokuryo", tr: [] },
  { n: 17,   ja: "布田",      en: "Fuda",                 code: "",     lat: 35.6497, lon: 139.5513, mel: "keiofuda", tr: [] },
  { n: 18,   ja: "調布",      en: "Chofu",                code: "",     lat: 35.6518, lon: 139.5440, mel: "keiochofu", tr: ["KOS"] },
  { n: 19,   ja: "西調布",     en: "Nishi-chofu",          code: "",     lat: 35.6573, lon: 139.5300, mel: "ko-1fe5d1", tr: [] },
  { n: 20,   ja: "飛田給",     en: "Tobitakyu",            code: "",     lat: 35.6604, lon: 139.5236, mel: "keiotobitakyu", tr: [] },
  { n: 21,   ja: "武蔵野台",    en: "Musashinodai",         code: "",     lat: 35.6643, lon: 139.5112, mel: "in-4fa879", back: "in-e5ddc1", tr: [] },
  { n: 22,   ja: "多磨霊園",    en: "Tama-reien",           code: "",     lat: 35.6659, lon: 139.5026, mel: "in-4fa879", back: "in-e5ddc1", tr: [] },
  { n: 23,   ja: "東府中",     en: "Higashi-fuchu",        code: "",     lat: 35.6687, lon: 139.4955, mel: "in-4fa879", back: "in-e5ddc1", tr: ["KOK"] },
  { n: 24,   ja: "府中",      en: "Fuchu",                code: "",     lat: 35.6722, lon: 139.4800, mel: "keiofuchu", tr: [] },
  { n: 25,   ja: "分倍河原",    en: "Bubaigawara",          code: "",     lat: 35.6686, lon: 139.4685, mel: "in-4fa879", back: "in-e5ddc1", tr: ["JN"] },
  { n: 26,   ja: "中河原",     en: "Nakagawara",           code: "",     lat: 35.6597, lon: 139.4573, mel: "in-4fa879", back: "in-e5ddc1", tr: [] },
  { n: 27,   ja: "聖蹟桜ヶ丘",   en: "Seiseki-sakuragaoka",  code: "",     lat: 35.6509, lon: 139.4469, mel: "ko-0c7414", tr: [] },
  { n: 28,   ja: "百草園",     en: "Mogusaen",             code: "",     lat: 35.6577, lon: 139.4318, mel: "in-4fa879", back: "in-e5ddc1", tr: [] },
  { n: 29,   ja: "高幡不動",    en: "Takahata-fudo",        code: "",     lat: 35.6625, lon: 139.4129, mel: "in-4fa879", back: "in-e5ddc1", tr: ["TT", "KOD"] },
  { n: 30,   ja: "南平",      en: "Minamidaira",          code: "",     lat: 35.6545, lon: 139.3923, mel: "in-4fa879", back: "in-e5ddc1", tr: [] },
  { n: 31,   ja: "平山城址公園",  en: "Hirayamajoshi-koen",   code: "",     lat: 35.6475, lon: 139.3792, mel: "in-4fa879", back: "in-e5ddc1", tr: [] },
  { n: 32,   ja: "長沼",      en: "Naganuma",             code: "",     lat: 35.6443, lon: 139.3647, mel: "in-4fa879", back: "in-e5ddc1", tr: [] },
  { n: 33,   side: "l", ja: "北野",      en: "Kitano",               code: "",     lat: 35.6463, lon: 139.3532, mel: "in-4fa879", back: "in-e5ddc1", tr: ["KOT"] },
  { n: 34,   ja: "京王八王子",   en: "Keio-hachioji",        code: "",     lat: 35.6575, lon: 139.3438, mel: "keiohachioji", tr: ["JC", "JH", "HC"] }
];
