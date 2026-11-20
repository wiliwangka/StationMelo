// Yamanote Line data (JY01 → JY30, 内回り / counter-clockwise order).
// Coordinates are approximate. `code` is the three-letter station code where one exists.

// Transfer lines. kind: "jr" (white square, coloured border), "ring" (subway circle),
// "fill" (private railway, coloured square), "sk" (Shinkansen).
window.LINES = {
  SK: { kind: "sk",   code: "",   color: "#1b5fae", ja: "新幹線",             en: "Shinkansen" },
  JC: { kind: "jr",   code: "JC", color: "#f15a22", ja: "中央線",             en: "Chūō Line" },
  JB: { kind: "jr",   code: "JB", color: "#ffd400", ja: "中央・総武線",       en: "Chūō-Sōbu Line" },
  JK: { kind: "jr",   code: "JK", color: "#00b2e5", ja: "京浜東北線",         en: "Keihin-Tōhoku Line" },
  JT: { kind: "jr",   code: "JT", color: "#f68b1e", ja: "東海道線",           en: "Tōkaidō Line" },
  JO: { kind: "jr",   code: "JO", color: "#0067c0", ja: "横須賀・総武快速線", en: "Yokosuka / Sōbu Rapid Line" },
  JE: { kind: "jr",   code: "JE", color: "#c9242f", ja: "京葉線",             en: "Keiyō Line" },
  JU: { kind: "jr",   code: "JU", color: "#f68b1e", ja: "宇都宮・高崎線",     en: "Utsunomiya / Takasaki Line" },
  JJ: { kind: "jr",   code: "JJ", color: "#00b261", ja: "常磐線",             en: "Jōban Line" },
  JA: { kind: "jr",   code: "JA", color: "#00ac9a", ja: "埼京線",             en: "Saikyō Line" },
  JS: { kind: "jr",   code: "JS", color: "#e21f26", ja: "湘南新宿ライン",     en: "Shōnan-Shinjuku Line" },
  G:  { kind: "ring", code: "G",  color: "#ff9500", ja: "銀座線",             en: "Ginza Line" },
  M:  { kind: "ring", code: "M",  color: "#f62e36", ja: "丸ノ内線",           en: "Marunouchi Line" },
  H:  { kind: "ring", code: "H",  color: "#b5b5ac", ja: "日比谷線",           en: "Hibiya Line" },
  T:  { kind: "ring", code: "T",  color: "#009bbf", ja: "東西線",             en: "Tōzai Line" },
  C:  { kind: "ring", code: "C",  color: "#00bb85", ja: "千代田線",           en: "Chiyoda Line" },
  Y:  { kind: "ring", code: "Y",  color: "#c1a470", ja: "有楽町線",           en: "Yūrakuchō Line" },
  Z:  { kind: "ring", code: "Z",  color: "#8f76d6", ja: "半蔵門線",           en: "Hanzōmon Line" },
  N:  { kind: "ring", code: "N",  color: "#00ac9b", ja: "南北線",             en: "Namboku Line" },
  F:  { kind: "ring", code: "F",  color: "#9c5e31", ja: "副都心線",           en: "Fukutoshin Line" },
  A:  { kind: "ring", code: "A",  color: "#ec6e65", ja: "都営浅草線",         en: "Toei Asakusa Line" },
  I:  { kind: "ring", code: "I",  color: "#0079c2", ja: "都営三田線",         en: "Toei Mita Line" },
  S:  { kind: "ring", code: "S",  color: "#6cbb5a", ja: "都営新宿線",         en: "Toei Shinjuku Line" },
  E:  { kind: "ring", code: "E",  color: "#b6007a", ja: "都営大江戸線",       en: "Toei Ōedo Line" },
  SA: { kind: "ring", code: "SA", color: "#e85298", ja: "都電荒川線",         en: "Toden Arakawa Line" },
  NT: { kind: "fill", code: "NT", color: "#d6337e", ja: "日暮里・舎人ライナー", en: "Nippori-Toneri Liner" },
  TY: { kind: "fill", code: "TY", color: "#da0442", ja: "東急東横線",         en: "Tōkyū Tōyoko Line" },
  DT: { kind: "fill", code: "DT", color: "#20a288", ja: "東急田園都市線",     en: "Tōkyū Den-en-toshi Line" },
  MG: { kind: "fill", code: "MG", color: "#009cd2", ja: "東急目黒線",         en: "Tōkyū Meguro Line" },
  IK: { kind: "fill", code: "IK", color: "#ee86a7", ja: "東急池上線",         en: "Tōkyū Ikegami Line" },
  IN: { kind: "fill", code: "IN", color: "#1d2a8a", ja: "京王井の頭線",       en: "Keiō Inokashira Line" },
  KO: { kind: "fill", code: "KO", color: "#dd0077", ja: "京王線",             en: "Keiō Line" },
  OH: { kind: "fill", code: "OH", color: "#2288cc", ja: "小田急線",           en: "Odakyū Line" },
  TJ: { kind: "fill", code: "TJ", color: "#004098", ja: "東武東上線",         en: "Tōbu Tōjō Line" },
  SI: { kind: "fill", code: "SI", color: "#ef810f", ja: "西武池袋線",         en: "Seibu Ikebukuro Line" },
  SS: { kind: "fill", code: "SS", color: "#00a6bf", ja: "西武新宿線",         en: "Seibu Shinjuku Line" },
  KK: { kind: "fill", code: "KK", color: "#00a3d9", ja: "京急線",             en: "Keikyū Line" },
  KS: { kind: "fill", code: "KS", color: "#005aaa", ja: "京成線",             en: "Keisei Line" },
  TX: { kind: "fill", code: "TX", color: "#2e3192", ja: "つくばエクスプレス", en: "Tsukuba Express" },
  R:  { kind: "fill", code: "R",  color: "#00418e", ja: "りんかい線",         en: "Rinkai Line" },
  U:  { kind: "fill", code: "U",  color: "#1662b8", ja: "ゆりかもめ",         en: "Yurikamome" },
  MO: { kind: "fill", code: "MO", color: "#003686", ja: "東京モノレール",     en: "Tokyo Monorail" }
};

// Display names for the departure-melody files in "train station audio/".
window.MELODIES = {
  sh3: "JR-SH3", sh21: "JR-SH2-1", sh23: "JR-SH2-3", seseragi: "せせらぎ", ogawav1: "小川 V1",
  harutrem: "春 トレモロVer", haru: "春", bellb: "ベル B", sakurab: "さくらさくら B", melody: "Melody",
  astrob: "鉄腕アトム B", aratana: "新たな季節", harajukua: "原宿 A", hananohorokobi: "花のほころび",
  thirdman: "第三の男", watercrown: "Water Crown", uminoeki: "海の駅", sweetcall: "スイートコール",
  gotadelvient: "Gota del Vient"
};

// `mel` = file in "train station audio/" (without .mp3). `tr` = keys of LINES.
// The announcement file is "train announcement/NN - <en>.mp3" (Tokyo is track 31).
window.STATIONS = [
  { n: 1,  ja: "東京",           en: "Tokyo",            code: "TYO", lat: 35.6812, lon: 139.7671, mel: "sh3",            tr: ["SK", "JC", "JK", "JT", "JO", "JE", "M"] },
  { n: 2,  ja: "神田",           en: "Kanda",            code: "KND", lat: 35.6918, lon: 139.7709, mel: "seseragi",       tr: ["JC", "JK", "G"] },
  { n: 3,  ja: "秋葉原",         en: "Akihabara",        code: "AKB", lat: 35.6984, lon: 139.7731, mel: "ogawav1",        tr: ["JK", "JB", "H", "TX"] },
  { n: 4,  ja: "御徒町",         en: "Okachimachi",      code: "",    lat: 35.7075, lon: 139.7748, mel: "harutrem",       tr: ["JK", "G", "H", "E"] },
  { n: 5,  ja: "上野",           en: "Ueno",             code: "UEN", lat: 35.7138, lon: 139.7773, mel: "bellb",          tr: ["SK", "JK", "JU", "JJ", "G", "H", "KS"] },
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
  { n: 25, ja: "品川",           en: "Shinagawa",        code: "SGW", lat: 35.6285, lon: 139.7388, mel: "seseragi",       tr: ["SK", "JK", "JT", "JO", "KK"], side: "r" },
  { n: 26, ja: "高輪ゲートウェイ", en: "Takanawa Gateway", code: "TGW", lat: 35.6355, lon: 139.7407, mel: "sweetcall",      tr: ["JK"], side: "r" },
  { n: 27, ja: "田町",           en: "Tamachi",          code: "",    lat: 35.6457, lon: 139.7476, mel: "seseragi",       tr: ["JK", "A", "I"], side: "r" },
  { n: 28, ja: "浜松町",         en: "Hamamatsucho",     code: "HMC", lat: 35.6554, lon: 139.7570, mel: "seseragi",       tr: ["JK", "MO", "A", "E"] },
  { n: 29, ja: "新橋",           en: "Shimbashi",        code: "SMB", lat: 35.6664, lon: 139.7583, mel: "gotadelvient",   tr: ["JK", "JT", "JO", "G", "A", "U"] },
  { n: 30, ja: "有楽町",         en: "Yurakucho",        code: "",    lat: 35.6751, lon: 139.7630, mel: "sh21",           tr: ["JK", "Y", "H", "C"] }
];
