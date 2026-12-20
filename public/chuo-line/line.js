// 中央線快速 (JC01 東京 → JC24 高尾), 下り order. Read by ../shared/app.js.
// Coordinates are approximate. Station codes and transfers are a first draft: please check.
window.LINE = {
  code: "JC", ja: "中央線快速", key: "jc", loop: false, done: "全駅！",
  map: { type: "fit", H: 826, padT: 40, padB: 60, padX: 150, side: "r", hW: 500, hPadX: 58, hLabel: 80,
    // zoomed phone map (app.js ZS): about one landmark in view at a time, from this list, and faint ward / city names
    zoomScene: { max: 40, gap: 55,
      icons: ["皇居", "東京駅丸の内駅舎", "新宿御苑", "都庁", "明治神宮", "中野ブロードウェイ", "井の頭公園", "ジブリ美術館",
        "小金井公園", "江戸東京たてもの園", "昭和記念公園", "多摩動物公園", "高尾山"],
      areas: [[35.6940, 139.7540, "千代田区"], [35.6990, 139.7180, "新宿区"], [35.7074, 139.6638, "中野区"],
        [35.6995, 139.6364, "杉並区"], [35.7150, 139.5661, "武蔵野市"], [35.6836, 139.5595, "三鷹市"],
        [35.6995, 139.5030, "小金井市"], [35.7108, 139.4622, "国分寺市"], [35.6839, 139.4414, "国立市"],
        [35.7139, 139.4079, "立川市"], [35.6713, 139.3950, "日野市"], [35.6664, 139.3160, "八王子市"],
        [35.7080, 139.7520, "文京区"], [35.6640, 139.6980, "渋谷区"], [35.7290, 139.4770, "小平市"],
        [35.6690, 139.4770, "府中市"], [35.7360, 139.6520, "練馬区"], [35.7060, 139.3530, "昭島市"]] } }
};

// Display names for the departure-melody files in ../audio/melodies/.
window.MELODIES = {
  sh1: "JR-SH1-1", sh21: "JR-SH2-1", sh23: "JR-SH2-3", seseragi: "せせらぎ", harutrem: "春 トレモロVer",
  ogawav1: "小川のせせらぎ V1", kiginomezame: "木々の目覚め", sunnyislands: "Sunny Islands", tanabatac: "たなばたさま C",
  tanabatad: "たなばたさま D", susukinokogen: "すすきの高原", twilight: "Twilight", medakaa: "めだかの学校 A",
  medakab: "めだかの学校 B", medakae: "めだかの学校 E", medakaf: "めだかの学校 F", sakuraa: "さくらさくら A",
  sakurab: "さくらさくら B", sakurac: "さくらさくら C", sakurad: "さくらさくら D", holiday: "ホリデイ",
  kazetotomoni: "風とともに", matatakumachinami: "瞬く街並み", hananohorokobi: "花のほころび",
  beyondtheline: "線路の彼方", beautifulhill: "美しき丘", kaigandori: "海岸通り", furuiorgel: "古いオルゴール",
  takibia: "たき火 A", takibib: "たき火 B", yuyake1: "夕焼け小焼け Ver.1", yuyake3: "夕焼け小焼け Ver.3",
  yuyake4: "夕焼け小焼け Ver.4", watercrown: "Water Crown", cieloestrellado: "Cielo Estrellado",
  vivaldiharu: "ヴィヴァルディ「春」", vivaldiaki: "ヴィヴァルディ「秋」", verderayo: "Verde Rayo", gotadelvient: "Gota del Vient",
  "mel-21ad0724": "一番星みつけた B",
  "mel-356ae2f5": "一番星みつけた A",
};

// `mel` = file in ../audio/melodies/ (without .mp3), or null while we don't have the recording yet.
// Melodies: William's recordings (MIDI recreations of the older set) plus takumick/ekimero; one per station for now.
// 荻窪 is JRE-IKST-016-02 (春 トレモロ) per William; the older set had Gota del Vient there.
// The announcement file is "../audio/announcements/chuo-line/NN - <en>.mp3".
window.STATIONS = [
  { n: 1,  ja: "東京",       en: "Tokyo",           code: "TYO", lat: 35.6812, lon: 139.7671, mel: "sh1", tr: ["SKT", "SKH", "SKJ", "SKR", "SKY", "SKA", "JY", "JK", "JT", "JO", "JE", "M", "JU", "JTK"] },
  { n: 2,  ja: "神田",       en: "Kanda",           code: "KND", lat: 35.6918, lon: 139.7709, side: "t", mel: "sunnyislands", tr: ["JY", "JK", "G"] },
  { n: 3,  ja: "御茶ノ水",   en: "Ochanomizu",      code: "OCH", lat: 35.6993, lon: 139.7651, side: "l", mel: "sh21", tr: ["JB", "M", "C"] },
  { n: 4,  ja: "四ツ谷",     en: "Yotsuya",         code: "YTY", lat: 35.6860, lon: 139.7302, mel: "seseragi", tr: ["JB", "M", "N"] },
  { n: 5,  ja: "新宿",       en: "Shinjuku",        code: "SJK", lat: 35.6896, lon: 139.7006, mel: "ogawav1", tr: ["JY", "JB", "JA", "JS", "M", "S", "E", "KO", "OH"] },
  { n: 6,  ja: "中野",       en: "Nakano",          code: "NKN", lat: 35.7056, lon: 139.6657, mel: "sh1", tr: ["JB", "T"] },
  { n: 7,  ja: "高円寺",     en: "Koenji",          code: "",    lat: 35.7054, lon: 139.6496, mel: "harutrem", tr: ["JB"] },
  { n: 8,  ja: "阿佐ケ谷",   en: "Asagaya",         code: "",    lat: 35.7049, lon: 139.6359, mel: "tanabatac", back: "tanabatad", tr: ["JB"] },
  { n: 9,  ja: "荻窪",       en: "Ogikubo",         code: "OGK", lat: 35.7046, lon: 139.6200, mel: "harutrem", tr: ["JB", "M"] },
  { n: 10, ja: "西荻窪",     en: "Nishi-Ogikubo",   code: "",    lat: 35.7037, lon: 139.5993, mel: "harutrem", tr: ["JB"] },
  { n: 11, ja: "吉祥寺",     en: "Kichijoji",       code: "KCJ", lat: 35.7031, lon: 139.5798, mel: "susukinokogen", tr: ["JB", "IN"] },
  { n: 12, ja: "三鷹",       en: "Mitaka",          code: "MTK", lat: 35.7027, lon: 139.5607, mel: "medakaa", tr: ["JB"] },
  { n: 13, ja: "武蔵境",     en: "Musashi-Sakai",   code: "",    lat: 35.7022, lon: 139.5434, mel: "sh1", tr: ["SW"] },
  { n: 14, ja: "東小金井",   en: "Higashi-Koganei", code: "",    lat: 35.7003, lon: 139.5246, mel: "sh1", tr: [] },
  { n: 15, ja: "武蔵小金井", en: "Musashi-Koganei", code: "",    lat: 35.7009, lon: 139.5065, mel: "sakuraa", tr: [] },
  { n: 16, ja: "国分寺",     en: "Kokubunji",       code: "",    lat: 35.7003, lon: 139.4807, mel: "sh23", tr: ["SKO", "ST"] },
  { n: 17, ja: "西国分寺",   en: "Nishi-Kokubunji", code: "",    lat: 35.6996, lon: 139.4655, mel: "mel-21ad0724", back: "mel-356ae2f5", tr: ["JM"] },
  { n: 18, ja: "国立",       en: "Kunitachi",       code: "",    lat: 35.6990, lon: 139.4466, mel: "holiday", tr: [] },
  { n: 19, ja: "立川",       en: "Tachikawa",       code: "TCK", lat: 35.6981, lon: 139.4136, mel: "hananohorokobi", tr: ["OM", "JN", "TT"] },
  { n: 20, ja: "日野",       en: "Hino",            code: "",    lat: 35.6794, lon: 139.3939, mel: "kaigandori", tr: [] },
  { n: 21, ja: "豊田",       en: "Toyoda",          code: "",    lat: 35.6600, lon: 139.3812, mel: "takibia", tr: [] },
  { n: 22, ja: "八王子",     en: "Hachioji",        code: "HJJ", lat: 35.6556, lon: 139.3389, mel: "yuyake1", tr: ["JH", "HC", "KO"] },
  { n: 23, ja: "西八王子",   en: "Nishi-Hachioji",  code: "",    lat: 35.6566, lon: 139.3125, mel: "watercrown", tr: [] },
  { n: 24, ja: "高尾",       en: "Takao",           code: "",    lat: 35.6423, lon: 139.2823, mel: "vivaldiharu", tr: ["KOT"], thru: ["CHE"] }
];
