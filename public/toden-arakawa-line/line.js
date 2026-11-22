// 都電荒川線 (東京さくらトラム) SA01 三ノ輪橋 → SA30 早稲田. Read by ../shared/app.js. Coordinates are approximate.
window.LINE = {
  code: "SA", ja: "都電荒川線", key: "sa", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.9, H: 900, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for the melody files in ../shared/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: streetcar stops have no departure melody; the checklist asks for the onboard announcements only.
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = position in riding order (01 三ノ輪橋 … 30 早稲田).
window.STATIONS = [
  { n: 1,    ann: false, ja: "三ノ輪橋",     en: "Minowabashi",                code: "",     lat: 35.7323, lon: 139.7918, mel: null, tr: ["H"] },
  { n: 2,    ann: false, ja: "荒川一中前",    en: "Arakawa-itchumae",           code: "",     lat: 35.7335, lon: 139.7878, mel: null, tr: [] },
  { n: 3,    ann: false, ja: "荒川区役所前",   en: "Arakawa-kuyakushomae",       code: "",     lat: 35.7355, lon: 139.7838, mel: null, tr: [] },
  { n: 4,    ann: false, ja: "荒川二丁目",    en: "Arakawa-nichome",            code: "",     lat: 35.7381, lon: 139.7802, mel: null, tr: [] },
  { n: 5,    ann: false, ja: "荒川七丁目",    en: "Arakawa-nanachome",          code: "",     lat: 35.7405, lon: 139.7770, mel: null, tr: [] },
  { n: 6,    ann: false, ja: "町屋駅前",     en: "Machiya-ekimae",             code: "",     lat: 35.7424, lon: 139.7812, mel: null, tr: ["C", "KS"] },
  { n: 7,    ann: false, ja: "町屋二丁目",    en: "Machiya-nichome",            code: "",     lat: 35.7457, lon: 139.7768, mel: null, tr: [] },
  { n: 8,    ann: false, ja: "東尾久三丁目",   en: "Higashi-ogu-sanchome",       code: "",     lat: 35.7478, lon: 139.7728, mel: null, tr: [] },
  { n: 9,    ann: false, ja: "熊野前",      en: "Kumanomae",                  code: "",     lat: 35.7486, lon: 139.7696, mel: null, tr: ["NT"] },
  { n: 10,   ann: false, ja: "宮ノ前",      en: "Miyanomae",                  code: "",     lat: 35.7502, lon: 139.7660, mel: null, tr: [] },
  { n: 11,   ann: false, ja: "小台",       en: "Odai",                       code: "",     lat: 35.7526, lon: 139.7621, mel: null, tr: [] },
  { n: 12,   ann: false, ja: "荒川遊園地前",   en: "Arakawa-yuenchimae",         code: "",     lat: 35.7540, lon: 139.7578, mel: null, tr: [] },
  { n: 13,   ann: false, ja: "荒川車庫前",    en: "Arakawa-shakomae",           code: "",     lat: 35.7537, lon: 139.7525, mel: null, tr: [] },
  { n: 14,   ann: false, ja: "梶原",       en: "Kajiwara",                   code: "",     lat: 35.7513, lon: 139.7476, mel: null, tr: [] },
  { n: 15,   ann: false, ja: "栄町",       en: "Sakaecho",                   code: "",     lat: 35.7500, lon: 139.7428, mel: null, tr: [] },
  { n: 16,   ann: false, ja: "王子駅前",     en: "Oji-ekimae",                 code: "",     lat: 35.7524, lon: 139.7378, mel: null, tr: ["JK", "N"] },
  { n: 17,   ann: false, ja: "飛鳥山",      en: "Asukayama",                  code: "",     lat: 35.7500, lon: 139.7378, mel: null, tr: [] },
  { n: 18,   ann: false, ja: "滝野川一丁目",   en: "Takinogawa-itchome",         code: "",     lat: 35.7466, lon: 139.7347, mel: null, tr: [] },
  { n: 19,   ann: false, ja: "西ヶ原四丁目",   en: "Nishigahara-yonchome",       code: "",     lat: 35.7440, lon: 139.7300, mel: null, tr: [] },
  { n: 20,   ann: false, ja: "新庚申塚",     en: "Shin-koshinzuka",            code: "",     lat: 35.7395, lon: 139.7290, mel: null, tr: ["I"] },
  { n: 21,   ann: false, ja: "庚申塚",      en: "Koshinzuka",                 code: "",     lat: 35.7375, lon: 139.7307, mel: null, tr: [] },
  { n: 22,   ann: false, ja: "巣鴨新田",     en: "Sugamoshinden",              code: "",     lat: 35.7347, lon: 139.7255, mel: null, tr: [] },
  { n: 23,   ann: false, ja: "大塚駅前",     en: "Otsuka-ekimae",              code: "",     lat: 35.7318, lon: 139.7289, mel: null, tr: ["JY"] },
  { n: 24,   ann: false, ja: "向原",       en: "Mukohara",                   code: "",     lat: 35.7286, lon: 139.7244, mel: null, tr: [] },
  { n: 25,   ann: false, ja: "東池袋四丁目",   en: "Higashi-ikebukuro-yonchome", code: "",     lat: 35.7253, lon: 139.7201, mel: null, tr: ["Y"] },
  { n: 26,   ann: false, ja: "都電雑司ヶ谷",   en: "Toden-zoshigaya",            code: "",     lat: 35.7215, lon: 139.7164, mel: null, tr: ["F"] },
  { n: 27,   ann: false, ja: "鬼子母神前",    en: "Kishibojimmae",              code: "",     lat: 35.7198, lon: 139.7139, mel: null, tr: [] },
  { n: 28,   ann: false, ja: "学習院下",     en: "Gakushuinshita",             code: "",     lat: 35.7148, lon: 139.7128, mel: null, tr: [] },
  { n: 29,   ann: false, ja: "面影橋",      en: "Omokagebashi",               code: "",     lat: 35.7122, lon: 139.7155, mel: null, tr: [] },
  { n: 30,   ann: false, ja: "早稲田",      en: "Waseda",                     code: "",     lat: 35.7097, lon: 139.7192, mel: null, tr: [] }
];
