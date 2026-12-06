// Line settings read by ../shared/app.js
window.LINE = {
  code: "JY", ja: "山手線", key: "ym", loop: true, done: "一周！",
  annNo: (s) => (s.n === 1 ? 31 : s.n), // the recording starts at Kanda, so Tokyo is track 31
  map: {
    type: "geo", K: 6000, lon0: 139.7002, lat1: 35.7381, padL: 122, padT: 52, W: 600, H: 826,
    extras: [
      { type: "path", cls: "chuo", label: "中央線", labelAt: 4, dx: -8, dy: -22, anchor: "end",
        coords: [[35.6896, 139.7006], [35.6812, 139.7113], [35.6800, 139.7203], [35.6860, 139.7302], [35.6910, 139.7357],
          [35.7021, 139.7450], [35.7020, 139.7535], [35.6996, 139.7652], [35.6918, 139.7709]] }
    ],
    scene: [
      { t: "water", label: "東京湾", at: [35.618, 139.785],
        coords: [[35.700, 139.830], [35.668, 139.792], [35.664, 139.779], [35.661, 139.772], [35.6565, 139.7685], [35.652, 139.7635],
          [35.645, 139.7605], [35.637, 139.7585], [35.628, 139.7610], [35.618, 139.7600], [35.600, 139.7570], [35.580, 139.760], [35.580, 139.830]],
        holes: [[[35.6345, 139.7690], [35.6350, 139.7800], [35.6270, 139.7830], [35.6230, 139.7740], [35.6280, 139.7680]]] },
      { t: "river", label: "隅田川", w: 7, labelAt: 4, dx: -9, anchor: "end",
        coords: [[35.740, 139.806], [35.722, 139.8035], [35.710, 139.798], [35.698, 139.7925], [35.686, 139.7895], [35.676, 139.7875], [35.6655, 139.7800]] },
      { t: "river", label: "神田川", w: 3.5, labelAt: 2, dy: -10,
        coords: [[35.7130, 139.6960], [35.7115, 139.7050], [35.7090, 139.7180], [35.7060, 139.7310], [35.7025, 139.7440], [35.7005, 139.7560],
          [35.6995, 139.7660], [35.6975, 139.7760], [35.6970, 139.7860], [35.6960, 139.7925]] },
      { t: "river", label: "目黒川", w: 3.5, labelAt: 1, dx: -6, dy: 16,
        coords: [[35.6505, 139.6870], [35.6430, 139.6990], [35.6360, 139.7080], [35.6310, 139.7160], [35.6260, 139.7250], [35.6200, 139.7340], [35.6195, 139.7440], [35.6230, 139.7520]] },
      { t: "park", label: "皇居", coords: [[35.6935, 139.7505], [35.6932, 139.7570], [35.6880, 139.7605], [35.6800, 139.7595], [35.6772, 139.7560], [35.6778, 139.7480], [35.6830, 139.7442], [35.6895, 139.7452]] },
      { t: "park", label: "新宿御苑", coords: [[35.6880, 139.7060], [35.6876, 139.7135], [35.6838, 139.7168], [35.6800, 139.7135], [35.6815, 139.7075]] },
      { t: "park", label: "明治神宮", at: [35.6745, 139.6965], coords: [[35.6830, 139.6950], [35.6815, 139.7005], [35.6720, 139.7008], [35.6680, 139.6990], [35.6665, 139.6930], [35.6720, 139.6895], [35.6790, 139.6915]] },
      { t: "park", coords: [[35.6840, 139.7235], [35.6800, 139.7310], [35.6745, 139.7290], [35.6770, 139.7215]] },
      { t: "park", label: "上野公園", at: [35.7165, 139.7695], coords: [[35.7210, 139.7700], [35.7205, 139.7755], [35.7145, 139.7745], [35.7105, 139.7712], [35.7120, 139.7682]] },
      { t: "park", coords: [[35.7350, 139.7445], [35.7345, 139.7490], [35.7310, 139.7488], [35.7315, 139.7445]] },
      { t: "park", coords: [[35.6625, 139.7600], [35.6622, 139.7668], [35.6570, 139.7678], [35.6558, 139.7622]] },
      { t: "park", coords: [[35.6590, 139.7455], [35.6585, 139.7510], [35.6525, 139.7505], [35.6535, 139.7460]] },
      { t: "icon", i: "tower", label: "東京タワー", lat: 35.6586, lon: 139.7454, size: 1.25 },
      { t: "icon", i: "palace", label: "皇居", lat: 35.6852, lon: 139.7528 },
      { t: "icon", i: "torii", label: "明治神宮", lat: 35.6762, lon: 139.6935, dx: -15, dy: 4, anchor: "end" },
      { t: "icon", i: "park", label: "新宿御苑", lat: 35.6848, lon: 139.7110 },
      { t: "icon", i: "city", label: "都庁", lat: 35.6950, lon: 139.6880 },
      { t: "icon", i: "park", label: "上野公園", lat: 35.7175, lon: 139.7712, dx: -15, dy: 4, anchor: "end" },
      { t: "icon", i: "dome", label: "東京ドーム", lat: 35.7056, lon: 139.7519, dy: -15 },
      { t: "icon", i: "city", label: "六本木ヒルズ", lat: 35.6605, lon: 139.7292 },
      { t: "icon", i: "diet", label: "国会議事堂", lat: 35.6759, lon: 139.7448 },
      { t: "icon", i: "bridge", label: "レインボーブリッジ", lat: 35.6290, lon: 139.7740 },
      { t: "icon", i: "temple", label: "浅草寺", lat: 35.7148, lon: 139.7925 }
    ]
  }
};

// Yamanote Line data (JY01 → JY30, 内回り / counter-clockwise order).
// Coordinates are approximate. `code` is the three-letter station code where one exists.

// Display names for the departure-melody files in ../shared/melodies/.
window.MELODIES = {
  sh3: "JR-SH3", sh21: "JR-SH2-1", sh23: "JR-SH2-3", seseragi: "せせらぎ", ogawav1: "小川 V1",
  harutrem: "春 トレモロVer", haru: "春", bellb: "ベル B", sakurab: "さくらさくら B", melody: "Melody",
  astrob: "鉄腕アトム B", aratana: "新たな季節", harajukua: "原宿 A", hananohorokobi: "花のほころび",
  thirdman: "第三の男", watercrown: "Water Crown", uminoeki: "海の駅", sweetcall: "スイートコール",
  gotadelvient: "Gota del Vient"
};

// `mel` = file in ../shared/melodies/ (without .mp3). `tr` = keys of LINES.
// The announcement file is "train announcement/NN - <en>.mp3" (Tokyo is track 31).
window.STATIONS = [
  { n: 1,  ja: "東京",           en: "Tokyo",            code: "TYO", lat: 35.6812, lon: 139.7671, mel: "sh3",            tr: ["SKT", "SKH", "SKJ", "SKR", "SKY", "SKA", "JC", "JK", "JT", "JO", "JE", "M", "JU", "JTK"] },
  { n: 2,  ja: "神田",           en: "Kanda",            code: "KND", lat: 35.6918, lon: 139.7709, mel: "seseragi",       tr: ["JC", "JK", "G"] },
  { n: 3,  ja: "秋葉原",         en: "Akihabara",        code: "AKB", lat: 35.6984, lon: 139.7731, mel: "ogawav1",        tr: ["JK", "JB", "H", "TX"] },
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
  { n: 29, ja: "新橋",           en: "Shimbashi",        code: "SMB", lat: 35.6664, lon: 139.7583, mel: "gotadelvient",   tr: ["JK", "JT", "JO", "G", "A", "U"] },
  { n: 30, ja: "有楽町",         en: "Yurakucho",        code: "",    lat: 35.6751, lon: 139.7630, mel: "sh21",           tr: ["JK", "Y", "H", "C"] }
];
