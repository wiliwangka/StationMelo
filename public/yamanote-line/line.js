// Line settings read by ../shared/app.js
window.LINE = {
  code: "JY", ja: "山手線", key: "ym", loop: true, ride: true, done: "一周！",
  annNo: (s) => (s.n === 1 ? 31 : s.n), // the recording starts at Kanda, so Tokyo is track 31
  map: {
    type: "geo", K: 6000, lon0: 139.7002, lat1: 35.7381, padL: 122, padT: 52, W: 600, H: 826,
    extras: []
  }
};

// Yamanote Line data (JY01 → JY30, 内回り / counter-clockwise order).
// Coordinates are approximate. `code` is the three-letter station code where one exists.

// Display names for the departure-melody files in ../audio/melodies/.
window.MELODIES = {
  "springbox": "スプリングボックス",
  "watercrown-a79182": "Water Crown (低い)",
  "jb-9e4057": "JR-SH2-3",
  "cieloestrellado-dc2b3b": "Cielo Estrellado (半音低い)",
  "jb-f61662": "教会の見える駅",
  "jb-0bba4a": "Gota del Vient (半音低い)",
  "jb-0df6be": "JR-SH2-1",
  "jy-1dc3ce": "キッズステーション",
  "jy-cd0bcc": "スイートコール",
  "jy-b89b3f": "トレイントレイン",
  "jy-54b1d0": "遊園地のある駅",
  "jy-a27e4c": "dance on",
  "jy-d3e31e": "小川のせせらぎ V2",
  "jy-86e743": "花のほころび V2",
  "jy-80d8ba": "原宿b",
  "jy-f0d44f": "原宿a",
  "jy-ed514a": "春 (音飛び)",
  "jy-87cfad": "JR-SH3-3",
  "jy-14e8b7": "鉄腕アトム B",
  "jy-4f654f": "さくらさくら B",
  "jy-f816d2": "春 (トレモロ)",
  "jy-fb100a": "JRE-IKST-010-01",
  "jy-5652c1": "JRE-IKST-010-02",
  "jy-cb9485": "モンダミン B",
  "jy-3e23ac": "モンダミン A",
  "jy-13fd50": "ヨドバシカメラの歌 A",
  "jy-a37ec9": "ヨドバシカメラの歌 B",
  "jy-425298": "せせらぎ (鐘強調Ver)",
  "jy-13d7b1": "さくらさくら A",
  "jy-5e4998": "ビックカメラテーマソング A",
  "jy-ee120a": "ビックカメラテーマソング C",
  "jy-3321b8": "鉄腕アトム A",
  "jy-62728c": "第三の男 F",
  "jy-4f46fe": "第三の男 E",
  "jy-05b067": "Glorious Gateway A",
  "jy-ddb5ab": "Glorious Gateway B",
  sh3: "JR-SH3", sh21: "JR-SH2-1", sh23: "JR-SH2-3", seseragi: "せせらぎ", ogawav1: "小川のせせらぎ V1",
  harutrem: "春 トレモロVer", haru: "春", sakurab: "さくらさくら B", melody: "Melody",
  astrob: "鉄腕アトム B", aratana: "新たな季節", twilight: "twilight", harajukua: "原宿 A", hananohorokobi: "花のほころび",
  thirdman: "第三の男", watercrown: "Water Crown", uminoeki: "海の駅", sweetcall: "スイートコール",
  gotadelvient: "Gota del Vient"
};

// `mel` = file in ../audio/melodies/ (without .mp3). `tr` = keys of LINES.
// `old` (William, 2026-12-24): a former melody no other station here has and that isn't the station's own current tune
// comes first, even from an earlier generation (秋葉原, 新宿) or from the other direction's platform (池袋 5番, 代々木 2番,
// 品川 3番, played both ways). Stations whose only former melodies are せせらぎ / 春 still share them.
// The announcement file is "../audio/announcements/yamanote-line/NN - <en>.mp3" (Tokyo is track 31).
window.STATIONS = [
  { n: 1,  ja: "東京",           en: "Tokyo",            code: "TYO", lat: 35.6812, lon: 139.7671, mel: "jy-fb100a", back: "jy-5652c1", old: "jy-87cfad",            tr: ["SKT", "SKH", "SKJ", "SKR", "SKY", "SKA", "JC", "JK", "JT", "JO", "JE", "M", "JU", "JTK"] },
  { n: 2,  ja: "神田",           en: "Kanda",            code: "KND", lat: 35.6918, lon: 139.7709, mel: "jy-cb9485", back: "jy-3e23ac", old: "jy-425298",       tr: ["JC", "JK", "G"] },
  { n: 3,  ja: "秋葉原",         en: "Akihabara",        code: "AKB", lat: 35.6984, lon: 139.7731, mel: "jy-13fd50", back: "jy-a37ec9", old: "ogawav1", oldBack: "springbox",        tr: ["JK", "JB", "H", "S", "TX"] },
  { n: 4,  ja: "御徒町",         en: "Okachimachi",      code: "",    lat: 35.7075, lon: 139.7748, mel: "jy-fb100a", back: "jy-5652c1", old: "jy-f816d2", oldBack: "jy-425298",       tr: ["JK", "G", "H", "E"] },
  { n: 5,  ja: "上野",           en: "Ueno",             code: "UEN", lat: 35.7138, lon: 139.7773, mel: "jy-fb100a", back: "jy-5652c1", tr: ["SKH", "SKJ", "SKR", "SKY", "SKA", "JK", "JU", "JTK", "JJ", "G", "H", "KS"] },
  { n: 6,  ja: "鶯谷",           en: "Uguisudani",       code: "",    lat: 35.7215, lon: 139.7780, mel: "jy-f816d2", back: "jy-425298",       tr: ["JK"] },
  { n: 7,  ja: "日暮里",         en: "Nippori",          code: "NPR", lat: 35.7281, lon: 139.7707, mel: "jy-fb100a", back: "jy-425298", old: "jy-f816d2",       tr: ["JK", "JJ", "KS", "NT"] },
  { n: 8,  ja: "西日暮里",       en: "Nishi-Nippori",    code: "",    lat: 35.7320, lon: 139.7668, mel: "jy-fb100a", back: "jy-5652c1", old: "jy-f816d2", oldBack: "jy-425298",       tr: ["JK", "C", "NT"] },
  { n: 9,  ja: "田端",           en: "Tabata",           code: "",    lat: 35.7381, lon: 139.7608, mel: "jy-fb100a", back: "jy-425298", old: "jy-f816d2",       tr: ["JK"] },
  { n: 10, ja: "駒込",           en: "Komagome",         code: "",    lat: 35.7365, lon: 139.7470, mel: "jy-4f654f", back: "jy-13d7b1",        tr: ["N"] },
  { n: 11, ja: "巣鴨",           en: "Sugamo",           code: "",    lat: 35.7334, lon: 139.7393, mel: "jy-fb100a", back: "jy-5652c1", old: "haru", oldBack: "jy-425298",           tr: ["I"] },
  { n: 12, ja: "大塚",           en: "Otsuka",           code: "",    lat: 35.7318, lon: 139.7281, mel: "jy-fb100a", back: "jy-5652c1", old: "haru", oldBack: "jy-425298",           tr: ["SA"] },
  { n: 13, ja: "池袋",           en: "Ikebukuro",        code: "IKB", lat: 35.7295, lon: 139.7109, mel: "jy-5e4998", back: "jy-ee120a", old: "melody",         tr: ["JA", "JS", "TJ", "SI", "M", "Y", "F"] },
  { n: 14, ja: "目白",           en: "Mejiro",           code: "",    lat: 35.7212, lon: 139.7066, mel: "jy-fb100a", back: "jy-5652c1", old: "haru", oldBack: "jy-425298",           tr: [] },
  { n: 15, ja: "高田馬場",       en: "Takadanobaba",     code: "",    lat: 35.7126, lon: 139.7038, mel: "jy-14e8b7", back: "jy-3321b8",         tr: ["SS", "T"] },
  { n: 16, ja: "新大久保",       en: "Shin-Okubo",       code: "",    lat: 35.7013, lon: 139.7002, mel: "jy-fb100a", back: "jy-5652c1", tr: [] },
  { n: 17, ja: "新宿",           en: "Shinjuku",         code: "SJK", lat: 35.6896, lon: 139.7006, mel: "jy-13fd50", back: "jy-a37ec9", old: "aratana", oldBack: "twilight",        tr: ["JC", "JB", "JA", "JS", "OH", "KO", "M", "S", "E"] },
  { n: 18, ja: "代々木",         en: "Yoyogi",           code: "",    lat: 35.6830, lon: 139.7020, mel: "jy-fb100a", back: "jy-5652c1", old: "jy-ed514a",           tr: ["JB", "E"] },
  { n: 19, ja: "原宿",           en: "Harajuku",         code: "",    lat: 35.6702, lon: 139.7027, mel: "jy-fb100a", back: "jy-5652c1", old: "jy-f0d44f", oldBack: "jy-80d8ba",      tr: ["C", "F"] },
  { n: 20, ja: "渋谷",           en: "Shibuya",          code: "SBY", lat: 35.6580, lon: 139.7016, mel: "jy-fb100a", back: "jy-5652c1", old: "jy-86e743", oldBack: "jy-d3e31e", tr: ["JS", "JA", "TY", "DT", "IN", "G", "Z", "F"] },
  { n: 21, ja: "恵比寿",         en: "Ebisu",            code: "EBS", lat: 35.6467, lon: 139.7101, mel: "jy-62728c", back: "jy-4f46fe",       tr: ["JA", "JS", "H"] },
  { n: 22, ja: "目黒",           en: "Meguro",           code: "",    lat: 35.6340, lon: 139.7158, mel: "jy-fb100a", back: "jy-5652c1", old: "watercrown-a79182", oldBack: "jy-a27e4c",     tr: ["MG", "N", "I"] },
  { n: 23, ja: "五反田",         en: "Gotanda",          code: "",    lat: 35.6262, lon: 139.7236, mel: "jy-fb100a", back: "jy-5652c1", old: "jb-9e4057", oldBack: "cieloestrellado-dc2b3b",           tr: ["IK", "A"], side: "l" },
  { n: 24, ja: "大崎",           en: "Osaki",            code: "OSK", lat: 35.6197, lon: 139.7286, mel: "jy-fb100a", back: "jy-5652c1", old: "jy-54b1d0", oldBack: "jb-f61662",       tr: ["JA", "JS", "R"] },
  { n: 25, ja: "品川",           en: "Shinagawa",        code: "SGW", lat: 35.6285, lon: 139.7388, mel: "jy-fb100a", back: "jy-5652c1", old: "jy-b89b3f",       tr: ["SKT", "JK", "JT", "JO", "KK"], side: "r" },
  { n: 26, ja: "高輪ゲートウェイ", en: "Takanawa Gateway", code: "TGW", lat: 35.6355, lon: 139.7407, mel: "jy-05b067", back: "jy-ddb5ab", old: "jy-cd0bcc", oldBack: "jy-1dc3ce",      tr: ["JK"], side: "r" },
  { n: 27, ja: "田町",           en: "Tamachi",          code: "",    lat: 35.6457, lon: 139.7476, mel: "jy-fb100a", back: "jy-5652c1", old: "jy-425298",       tr: ["JK", "A", "I"], side: "r" },
  { n: 28, ja: "浜松町",         en: "Hamamatsucho",     code: "HMC", lat: 35.6554, lon: 139.7570, mel: "jy-fb100a", back: "jy-5652c1", old: "jy-425298",       tr: ["JK", "MO", "A", "E"] },
  { n: 29, ja: "新橋",           en: "Shimbashi",        code: "SMB", lat: 35.6664, lon: 139.7583, mel: "jy-fb100a", back: "jy-5652c1", old: "jb-0bba4a",   tr: ["JK", "JT", "JO", "G", "A", "E", "U"] },
  { n: 30, ja: "有楽町",         en: "Yurakucho",        code: "",    lat: 35.6751, lon: 139.7630, mel: "jy-fb100a", back: "jy-5652c1", old: "jb-0df6be",           tr: ["JK", "Y", "H", "C", "I"] }
];
