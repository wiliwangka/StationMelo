// 中央・総武線各駅停車 (JB01 三鷹 → JB39 千葉), 千葉方面 order. Read by ../shared/app.js.
// Coordinates are approximate. Transfers follow Wikipedia's station table.
window.LINE = {
  code: "JB", ja: "中央・総武線", key: "jb", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.9, H: 1050, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 40, hLabel: 80, hGap: 34 }
};

// Display names for the departure-melody files in ../audio/melodies/.
window.MELODIES = {
  "mel-21db6aa4": "春 NewVer",
  "cieloestrellado-dc2b3b": "Cielo Estrellado (半音低い)",
  "watercrown-a79182": "Water Crown (低い)",
  "jb-4215b2": "ハッピーガール",
  "jb-45a9d9": "ジュピター E",
  "jb-0abe01": "Verde Rayo (低音強調)",
  "jb-237147": "森の妖精",
  "jb-2829c0": "朝つゆ",
  "jb-66f244": "春だより",
  "jb-7129da": "夢のワルツ",
  "jb-0df6be": "JR-SH2-1",
  "jb-9279c2": "JR-SH9-3",
  "jb-162aad": "JR-SH6-1",
  "jb-09f736": "JR-SH1-3",
  "jb-6fcd86": "JR-SH5-1",
  "jb-38cc0e": "高原",
  "jb-0bba4a": "Gota del Vient (半音低い)",
  "jb-9e4057": "JR-SH2-3",
  "jb-ee6ced": "JR-SH1-1",
  "jb-f61662": "教会の見える駅",
  ikst00301: "JRE-IKST-003-01", ikst00302: "JRE-IKST-003-02", ikst00305: "JRE-IKST-003-05", ikst00306: "JRE-IKST-003-06",
  ikst01701: "JRE-IKST-017-01", ikst01702: "JRE-IKST-017-02", medakac: "めだかの学校 C", medakad: "めだかの学校 D",
  tanabatab: "たなばたさま Ver.B", tanabataa: "たなばたさま Ver.A", awaodorid: "阿波踊り Ver.D", awaodoric: "阿波踊り Ver.C",
  harunew: "春 New Ver.", sf3: "教会の見える駅", tokonkometea: "闘魂こめて Ver.A", tokonkometeb: "闘魂こめて Ver.B",
  beyondtheline: "線路の彼方", springbox: "スプリングボックス", sh1: "JR-SH1-1", sh23: "JR-SH2-3", sh21: "JR-SH2-1",
  gotadelvient: "Gota del Vient", cieloestrelladolow: "Cielo Estrellado", melody: "メロディー", airly: "Airly",
  furuiorgel: "古いオルゴール", kogen: "高原", unipexlow: "ユニペックス ベル (低)", unipexhigh: "ユニペックス ベル (高)",
  sh51: "JR-SH5-1", sh13: "JR-SH1-3", sh6: "JR-SH6-1", sh93: "JR-SH9-3", yumenowaltz: "夢のワルツ", harudayori: "春だより",
  watercrown: "Water Crown", asatsuyu: "朝つゆ", morinoyosei: "森の妖精", verderayobass: "Verde Rayo",
  kofukunoginrail: "幸福の銀レール", jupitere: "ジュピターE", happygirl: "ハッピーガール", asanodebussy: "朝のドヴィッシー"
};

// `mel` = current melody toward 千葉 (eastbound platform), `old` / `oldBack` = the generation before
// (toward 千葉 / toward 三鷹, from William's history recordings, Dec 2026). The page plays the current one; ⇄ 別メロ
// plays the former (William, 2026-12-20: ⇄ is current vs former only).
// Both from William's recordings of the 2026 Edition melody video and his station list. Westbound / other platforms:
// Mitaka P2 めだかの学校D, Asagaya W たなばたさま A, Koenji W 阿波踊り C, Ichigaya W / Akihabara W swap 春 New / 教会,
// Suidobashi W 闘魂こめて B, Nishi-Funabashi P3 017-01, Makuhari P3 003-05, general W 003-01 (files are in shared/melodies).
// Announcement for a station = William's westbound (千葉→三鷹) recording arriving there ("次は…"); 千葉 has none.
// The file is "../audio/announcements/chuo-sobu-line/NN - <en>.mp3".
window.STATIONS = [
  { n: 1,  ja: "三鷹",       en: "Mitaka",           code: "MTK", lat: 35.7027, lon: 139.5607, mel: "medakac", tr: ["JC"] },
  { n: 2,  ja: "吉祥寺",     en: "Kichijoji",        code: "KCJ", lat: 35.7031, lon: 139.5798, mel: "ikst00302", old: "beyondtheline", tr: ["JC", "IN"] },
  { n: 3,  ja: "西荻窪",     en: "Nishi-Ogikubo",    code: "",    lat: 35.7037, lon: 139.5993, mel: "ikst00302", old: "mel-21db6aa4", oldBack: "jb-f61662", tr: ["JC"] },
  { n: 4,  ja: "荻窪",       en: "Ogikubo",          code: "OGK", lat: 35.7046, lon: 139.6200, mel: "ikst00302", old: "jb-ee6ced", oldBack: "jb-9e4057", tr: ["JC", "M"] },
  { n: 5,  ja: "阿佐ケ谷",   en: "Asagaya",          code: "",    lat: 35.7049, lon: 139.6359, mel: "tanabatab", tr: ["JC"] },
  { n: 6,  ja: "高円寺",     en: "Koenji",           code: "",    lat: 35.7054, lon: 139.6496, mel: "awaodorid", tr: ["JC"] },
  { n: 7,  ja: "中野",       en: "Nakano",           code: "NKN", lat: 35.7056, lon: 139.6657, mel: "ikst01702", old: "cieloestrellado-dc2b3b", oldBack: "jb-0bba4a", tr: ["JC", "T"] },
  { n: 8,  ja: "東中野",     en: "Higashi-Nakano",   code: "",    lat: 35.7064, lon: 139.6828, mel: "ikst00302", old: "mel-21db6aa4", oldBack: "jb-f61662", tr: ["E"] },
  { n: 9,  ja: "大久保",     en: "Okubo",            code: "",    lat: 35.7008, lon: 139.6973, mel: "ikst00302", old: "mel-21db6aa4", oldBack: "jb-f61662", tr: ["JY"] },
  { n: 10, ja: "新宿",       en: "Shinjuku", side: "t",         code: "SJK", lat: 35.6896, lon: 139.7006, mel: "ikst00302", old: "melody", tr: ["JC", "JY", "JA", "JS", "M", "S", "E", "KO", "OH", "SS"] },
  { n: 11, ja: "代々木",     en: "Yoyogi", side: "l",           code: "YYG", lat: 35.6831, lon: 139.7020, mel: "ikst00302", old: "jb-38cc0e", tr: ["JY", "E"] },
  { n: 12, ja: "千駄ケ谷",   en: "Sendagaya", side: "l",        code: "",    lat: 35.6812, lon: 139.7113, mel: "ikst00302", old: "unipexlow", tr: ["E"] },
  { n: 13, ja: "信濃町",     en: "Shinanomachi", side: "l",     code: "",    lat: 35.6800, lon: 139.7203, mel: "ikst00302", old: "jb-6fcd86", oldBack: "jb-09f736", tr: [] },
  { n: 14, ja: "四ツ谷",     en: "Yotsuya", side: "b",        code: "YTY", lat: 35.6860, lon: 139.7302, mel: "ikst00302", old: "mel-21db6aa4", oldBack: "jb-f61662", tr: ["JC", "M", "N"] },
  { n: 15, ja: "市ケ谷",     en: "Ichigaya", side: "t",       code: "",    lat: 35.6911, lon: 139.7357, mel: "harunew", tr: ["Y", "N", "S"] },
  { n: 16, ja: "飯田橋",     en: "Iidabashi",        code: "IDB", lat: 35.7021, lon: 139.7450, mel: "ikst00302", old: "mel-21db6aa4", oldBack: "jb-f61662", tr: ["T", "Y", "N", "E"] },
  { n: 17, ja: "水道橋",     en: "Suidobashi",       code: "",    lat: 35.7020, lon: 139.7536, mel: "tokonkometea", tr: ["I"] },
  { n: 18, ja: "御茶ノ水",   en: "Ochanomizu",       code: "OCH", lat: 35.6993, lon: 139.7651, mel: "ikst00302", old: "jb-162aad", oldBack: "jb-9279c2", tr: ["JC", "M", "C"] },
  { n: 19, ja: "秋葉原",     en: "Akihabara",        code: "AKB", lat: 35.6984, lon: 139.7731, mel: "sf3", tr: ["JY", "JK", "H", "TX", "S"] },
  { n: 20, ja: "浅草橋",     en: "Asakusabashi",     code: "",    lat: 35.6972, lon: 139.7859, mel: "ikst00302", old: "jb-9e4057", oldBack: "jb-0df6be", tr: ["A"] },
  { n: 21, ja: "両国",       en: "Ryogoku",          code: "",    lat: 35.6960, lon: 139.7936, mel: "ikst00302", old: "jb-7129da", oldBack: "jb-66f244", tr: ["E"] },
  { n: 22, ja: "錦糸町",     en: "Kinshicho",        code: "KNC", lat: 35.6967, lon: 139.8145, mel: "ikst00302", old: "jb-9e4057", oldBack: "jb-0df6be", tr: ["JO", "Z"] },
  { n: 23, ja: "亀戸",       en: "Kameido",          code: "",    lat: 35.6974, lon: 139.8263, mel: "ikst00302", old: "jb-9e4057", oldBack: "jb-0df6be", tr: ["TS"] },
  { n: 24, ja: "平井",       en: "Hirai",            code: "",    lat: 35.7062, lon: 139.8424, mel: "ikst00302", old: "jb-9e4057", oldBack: "jb-0df6be", tr: [] },
  { n: 25, ja: "新小岩",     en: "Shin-Koiwa",       code: "",    lat: 35.7168, lon: 139.8580, mel: "ikst00302", old: "jb-9e4057", oldBack: "watercrown-a79182", tr: ["JO"] },
  { n: 26, ja: "小岩",       en: "Koiwa",            code: "",    lat: 35.7330, lon: 139.8823, mel: "ikst00302", old: "jb-9e4057", oldBack: "jb-0df6be", tr: [] },
  { n: 27, ja: "市川",       en: "Ichikawa",         code: "",    lat: 35.7290, lon: 139.9087, mel: "ikst00302", old: "jb-2829c0", oldBack: "jb-237147", tr: ["JO"] },
  { n: 28, ja: "本八幡",     en: "Motoyawata",       code: "",    lat: 35.7215, lon: 139.9273, mel: "ikst00302", old: "jb-9e4057", oldBack: "jb-0df6be", tr: ["S", "KS"] },
  { n: 29, ja: "下総中山",   en: "Shimosa-Nakayama", code: "",    lat: 35.7108, lon: 139.9441, mel: "ikst00302", old: "jb-0bba4a", oldBack: "jb-0abe01", tr: [] },
  { n: 30, ja: "西船橋",     en: "Nishi-Funabashi",  code: "NFB", lat: 35.7074, lon: 139.9590, mel: "ikst01702", old: "jb-0bba4a", oldBack: "jb-0abe01", tr: ["JM", "T", "TR"] },
  { n: 31, ja: "船橋",       en: "Funabashi",        code: "FNB", lat: 35.7020, lon: 139.9852, mel: "ikst00302", old: "jb-0bba4a", oldBack: "jb-0abe01", tr: ["JO", "TD", "KS"] },
  { n: 32, ja: "東船橋",     en: "Higashi-Funabashi", code: "",   lat: 35.6955, lon: 140.0030, mel: "ikst00302", old: "jb-0bba4a", oldBack: "jb-0abe01", tr: [] },
  { n: 33, ja: "津田沼",     en: "Tsudanuma",        code: "TDN", lat: 35.6912, lon: 140.0207, mel: "ikst01701", old: "jb-0bba4a", oldBack: "jb-0abe01", tr: ["JO", "KS"] },
  { n: 34, ja: "幕張本郷",   en: "Makuharihongo",    code: "",    lat: 35.6727, lon: 140.0420, mel: "ikst00302", old: "jb-0bba4a", oldBack: "jb-0abe01", tr: ["KSCB"] },
  { n: 35, ja: "幕張",       en: "Makuhari",         code: "",    lat: 35.6614, lon: 140.0570, mel: "ikst00306", old: "jb-45a9d9", oldBack: "jb-4215b2", tr: ["KSCB"] },
  { n: 36, ja: "新検見川",   en: "Shin-Kemigawa",    code: "",    lat: 35.6510, lon: 140.0710, mel: "ikst00302", old: "jb-0bba4a", oldBack: "jb-0abe01", tr: [] },
  { n: 37, ja: "稲毛",       en: "Inage",            code: "",    lat: 35.6374, lon: 140.0925, mel: "ikst00302", old: "jb-0bba4a", oldBack: "jb-0abe01", tr: ["JO"] },
  { n: 38, ja: "西千葉",     en: "Nishi-Chiba",      code: "",    lat: 35.6239, lon: 140.1035, mel: "ikst00302", old: "jb-9e4057", oldBack: "jb-0df6be", tr: [] },
  { n: 39, ja: "千葉",       en: "Chiba",            code: "CHB", lat: 35.6130, lon: 140.1130, mel: "ikst00301", tr: ["JO", "UC", "KSCB", "CM"] }
];
