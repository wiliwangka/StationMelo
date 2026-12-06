// Line settings read by ../shared/app.js
window.LINE = {
  code: "JY", ja: "山手線", key: "ym", loop: true, done: "一周！",
  annNo: (s) => (s.n === 1 ? 31 : s.n), // the recording starts at Kanda, so Tokyo is track 31
  map: {
    type: "geo", K: 6000, lon0: 139.7002, lat1: 35.7381, padL: 122, padT: 52, W: 600, H: 826,
    extras: [
      { type: "circle", lat: 35.6852, lon: 139.7528, r: 30, label: "皇居", cls: "palace" },
      { type: "path", cls: "chuo", label: "中央線", labelAt: 4, dx: -8, dy: -22, anchor: "end",
        coords: [[35.6896, 139.7006], [35.6812, 139.7113], [35.6800, 139.7203], [35.6860, 139.7302], [35.6910, 139.7357],
          [35.7021, 139.7450], [35.7020, 139.7535], [35.6996, 139.7652], [35.6918, 139.7709]] }
    ]
  }
};

// Yamanote Line data (JY01 → JY30, 内回り / counter-clockwise order).
// Coordinates are approximate. `code` is the three-letter station code where one exists.

// Display names for the departure-melody files in ../audio/melodies/.
window.MELODIES = {
  sh3: "JR-SH3", sh21: "JR-SH2-1", sh23: "JR-SH2-3", seseragi: "せせらぎ", ogawav1: "小川 V1",
  harutrem: "春 トレモロVer", haru: "春", bellb: "ベル B", sakurab: "さくらさくら B", melody: "Melody",
  astrob: "鉄腕アトム B", aratana: "新たな季節", harajukua: "原宿 A", hananohorokobi: "花のほころび",
  thirdman: "第三の男", watercrown: "Water Crown", uminoeki: "海の駅", sweetcall: "スイートコール",
  gotadelvient: "Gota del Vient"
};

// `mel` = file in ../audio/melodies/ (without .mp3). `tr` = keys of LINES.
// The announcement file is "../audio/announcements/yamanote-line/NN - <en>.mp3" (Tokyo is track 31).
window.STATIONS = [
  { n: 1,  ja: "東京",           en: "Tokyo",            code: "TYO", lat: 35.6812, lon: 139.7671, mel: "sh3",            tr: ["SKT", "SKH", "SKJ", "SKR", "SKY", "SKA", "JC", "JK", "JT", "JO", "JE", "M", "JU", "JTK"] },
  { n: 2,  ja: "神田",           en: "Kanda",            code: "KND", lat: 35.6918, lon: 139.7709, mel: "seseragi",       tr: ["JC", "JK", "G"] },
  { n: 3,  ja: "秋葉原",         en: "Akihabara",        code: "AKB", lat: 35.6984, lon: 139.7731, mel: "ogawav1",        tr: ["JK", "JB", "H", "S", "TX"] },
  { n: 4,  ja: "御徒町",         en: "Okachimachi",      code: "",    lat: 35.7075, lon: 139.7748, mel: "harutrem",       tr: ["JK", "G", "H", "E"] },
  { n: 5,  ja: "上野",           en: "Ueno",             code: "UEN", lat: 35.7138, lon: 139.7773, mel: "bellb",          tr: ["SKH", "SKJ", "SKR", "SKY", "SKA", "JK", "JU", "JTK", "JJ", "G", "H", "KS"] },
  { n: 6,  ja: "鶯谷",           en: "Uguisudani",       code: "",    lat: 35.7215, lon: 139.7780, mel: "harutrem",       tr: ["JK"] },
  { n: 7,  ja: "日暮里",         en: "Nippori",          code: "NPR", lat: 35.7281, lon: 139.7707, mel: "harutrem",       tr: ["JK", "JJ", "KS", "NT"] },
  { n: 8,  ja: "西日暮里",       en: "Nishi-Nippori",    code: "",    lat: 35.7320, lon: 139.7668, mel: "harutrem",       tr: ["JK", "C", "NT"] },
  { n: 9,  ja: "田端",           en: "Tabata",           code: "",    lat: 35.7381, lon: 139.7608, mel: "harutrem",       tr: ["JK"] },
  { n: 10, ja: "駒込",           en: "Komagome",         code: "",    lat: 35.7365, lon: 139.7470, mel: "sakurab",        tr: ["N"] },
  { n: 11, ja: "巣鴨",           en: "Sugamo",           code: "",    lat: 35.7334, lon: 139.7393, mel: "haru",           tr: ["I"] },
  { n: 12, ja: "大塚",           en: "Otsuka",           code: "",    lat: 35.7318, lon: 139.7281, mel: "haru",           tr: ["SA"] },
  { n: 13, ja: "池袋",           en: "Ikebukuro",        code: "IKB", lat: 35.7295, lon: 139.7109, mel: "melody",         tr: ["JA", "JS", "TJ", "SI", "M", "Y", "F"] },
  { n: 14, ja: "目白",           en: "Mejiro",           code: "",    lat: 35.7212, lon: 139.7066, mel: "haru",           tr: [] },
  { n: 15, ja: "高田馬場",       en: "Takadanobaba",     code: "",    lat: 35.7126, lon: 139.7038, mel: "astrob",         tr: ["SS", "T"] },
  { n: 16, ja: "新大久保",       en: "Shin-Okubo",       code: "",    lat: 35.7013, lon: 139.7002, mel: "bellb",          tr: [] },
  { n: 17, ja: "新宿",           en: "Shinjuku",         code: "SJK", lat: 35.6896, lon: 139.7006, mel: "aratana",        tr: ["JC", "JB", "JA", "JS", "OH", "KO", "M", "S", "E"] },
  { n: 18, ja: "代々木",         en: "Yoyogi",           code: "",    lat: 35.6830, lon: 139.7020, mel: "haru",           tr: ["JB", "E"] },
  { n: 19, ja: "原宿",           en: "Harajuku",         code: "",    lat: 35.6702, lon: 139.7027, mel: "harajukua",      tr: ["C", "F"] },
  { n: 20, ja: "渋谷",           en: "Shibuya",          code: "SBY", lat: 35.6580, lon: 139.7016, mel: "hananohorokobi", tr: ["JS", "JA", "TY", "DT", "IN", "G", "Z", "F"] },
  { n: 21, ja: "恵比寿",         en: "Ebisu",            code: "EBS", lat: 35.6467, lon: 139.7101, mel: "thirdman",       tr: ["JA", "JS", "H"] },
  { n: 22, ja: "目黒",           en: "Meguro",           code: "",    lat: 35.6340, lon: 139.7158, mel: "watercrown",     tr: ["MG", "N", "I"] },
  { n: 23, ja: "五反田",         en: "Gotanda",          code: "",    lat: 35.6262, lon: 139.7236, mel: "sh23",           tr: ["IK", "A"], side: "l" },
  { n: 24, ja: "大崎",           en: "Osaki",            code: "OSK", lat: 35.6197, lon: 139.7286, mel: "uminoeki",       tr: ["JA", "JS", "R"] },
  { n: 25, ja: "品川",           en: "Shinagawa",        code: "SGW", lat: 35.6285, lon: 139.7388, mel: "seseragi",       tr: ["SKT", "JK", "JT", "JO", "KK"], side: "r" },
  { n: 26, ja: "高輪ゲートウェイ", en: "Takanawa Gateway", code: "TGW", lat: 35.6355, lon: 139.7407, mel: "sweetcall",      tr: ["JK"], side: "r" },
  { n: 27, ja: "田町",           en: "Tamachi",          code: "",    lat: 35.6457, lon: 139.7476, mel: "seseragi",       tr: ["JK", "A", "I"], side: "r" },
  { n: 28, ja: "浜松町",         en: "Hamamatsucho",     code: "HMC", lat: 35.6554, lon: 139.7570, mel: "seseragi",       tr: ["JK", "MO", "A", "E"] },
  { n: 29, ja: "新橋",           en: "Shimbashi",        code: "SMB", lat: 35.6664, lon: 139.7583, mel: "gotadelvient",   tr: ["JK", "JT", "JO", "G", "A", "E", "U"] },
  { n: 30, ja: "有楽町",         en: "Yurakucho",        code: "",    lat: 35.6751, lon: 139.7630, mel: "sh21",           tr: ["JK", "Y", "H", "C", "I"] }
];
