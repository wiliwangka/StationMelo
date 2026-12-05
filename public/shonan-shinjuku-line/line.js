// JR 湘南新宿ライン JS24 大宮 → JS09 大船 (南行 order), then the 東海道線直通 to 小田原 and the 横須賀線直通 to 逗子.
// Read by ../shared/app.js. Coordinates are approximate. Station numbers and transfers follow JR East's JS numbering
// (JS24 大宮 – JS06 逗子) and rosen-zu.net's JS station list (2025-06).
// Main line 大宮 → 大船 → 小田原 first: the 東海道線 stations 藤沢–小田原 have no JS number, so they show their JT
// number (`pre: "JT"`). The 横須賀線 branch (JS08 北鎌倉 – JS06 逗子) comes last, `from: 15` joining it to 大船,
// so the map draws a "Y".
window.LINE = {
  code: "JS", ja: "湘南新宿ライン", key: "js", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", rot: 30, even: 0.8, H: 1000, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 30 }
};

// Display names for the departure-melody files in ../shared/melodies/ (all already on the site, see below).
window.MELODIES = {
  seseragikane: "せせらぎ (鐘強調Ver.)", sf1043: "SF10-43", susukinokogen: "すすきの高原 V1", gotadelvient: "Gota del Vient",
  komorebinosanpomichi: "木もれ日の散歩道", gotadelvientkyu: "Gota del Vient (旧更新Ver.)", kiginomezame: "木々の目覚め V1",
  humptydumpty: "Humpty Dumpty", hamabenouta1: "浜辺の歌 Ver.1", kibounowadachia: "希望の轍 Ver.A", tanabatav1: "たなばたさま Ver.1",
  watercrown: "Water Crown", oborozukiyoa: "朧月夜 Ver.A", cieloestrellado: "Cielo Estrellado", osarunokagoya1: "お猿のかごや Ver.1"
};

// Melodies: there is no 湘南新宿ライン recording yet. Where its trains leave from a platform another page already
// covers, that page's tune is reused: 西大井–大船 and 北鎌倉–逗子 share the 横須賀線 platforms (William's recordings on
// the 横須賀・総武快速線 page), 藤沢–小田原 the 東海道線 platforms (the 東海道線 page, incl. the former-tune fallback at
// 藤沢 and 国府津). 大宮–大崎 have no melody yet (the 埼京線 / 宇都宮線 pages have none either).
// Announcements: none yet, so every `ann` is false. Once in: "train announcement/NN - <en>.mp3", NN = position in this
// list (01 大宮 … 25 小田原, 26 北鎌倉 … 28 逗子).
window.STATIONS = [
  { n: 24, ann: false, ja: "大宮",     en: "Omiya",           code: "OMY", lat: 35.9064, lon: 139.6237, mel: null, tr: ["SKH", "SKJ", "SKR", "SKY", "SKA", "JK", "JU", "JA", "KWG", "TD", "NS"], thru: ["JU"] },
  { n: 23, ann: false, ja: "浦和",     en: "Urawa",           code: "URW", lat: 35.8585, lon: 139.6572, mel: null, tr: ["JK", "JU"] },
  { n: 22, ann: false, ja: "赤羽",     en: "Akabane",         code: "ABN", lat: 35.7779, lon: 139.7209, mel: null, tr: ["JK", "JU", "JA"] },
  { n: 21, ann: false, ja: "池袋",     en: "Ikebukuro",       code: "IKB", lat: 35.7295, lon: 139.7109, mel: null, tr: ["JY", "JA", "TJ", "SI", "M", "Y", "F"] },
  { n: 20, ann: false, ja: "新宿",     en: "Shinjuku",        code: "SJK", lat: 35.6896, lon: 139.7006, mel: null, tr: ["JY", "JC", "JB", "JA", "OH", "KO", "M", "S", "E"] },
  { n: 19, ann: false, ja: "渋谷",     en: "Shibuya",         code: "SBY", lat: 35.6580, lon: 139.7016, mel: null, tr: ["JY", "JA", "G", "Z", "F", "TY", "DT", "IN"] },
  { n: 18, ann: false, ja: "恵比寿",   en: "Ebisu",           code: "EBS", lat: 35.6467, lon: 139.7101, mel: null, tr: ["JY", "JA", "H"] },
  { n: 17, ann: false, ja: "大崎",     en: "Osaki",           code: "OSK", lat: 35.6197, lon: 139.7286, mel: null, tr: ["JY", "JA", "R"] },
  { n: 16, ann: false, ja: "西大井",   en: "Nishi-Oi",        code: "",    lat: 35.6018, lon: 139.7217, mel: "seseragikane", tr: ["JO"] },
  { n: 15, ann: false, ja: "武蔵小杉", en: "Musashi-Kosugi",  code: "",    lat: 35.5763, lon: 139.6596, mel: "sf1043", tr: ["JO", "JN", "TY", "MG"] },
  { n: 14, ann: false, ja: "新川崎",   en: "Shin-Kawasaki",   code: "",    lat: 35.5455, lon: 139.6685, mel: "susukinokogen", tr: ["JO"] },
  { n: 13, ann: false, ja: "横浜",     en: "Yokohama",        code: "YHM", lat: 35.4660, lon: 139.6223, mel: "gotadelvient", tr: ["JT", "JO", "JK", "JH", "TY", "KK", "SO", "MM", "YB"] },
  { n: 12, ann: false, ja: "保土ケ谷", en: "Hodogaya",        code: "",    lat: 35.4469, lon: 139.5975, mel: "gotadelvient", tr: ["JO"] },
  { n: 11, ann: false, ja: "東戸塚",   en: "Higashi-Totsuka", code: "",    lat: 35.4245, lon: 139.5598, mel: "gotadelvient", tr: ["JO"] },
  { n: 10, ann: false, ja: "戸塚",     en: "Totsuka",         code: "TTK", lat: 35.4010, lon: 139.5340, mel: "komorebinosanpomichi", tr: ["JT", "JO", "YB"] },
  { n: 9,  ann: false, ja: "大船",     en: "Ofuna",           code: "OFN", lat: 35.3540, lon: 139.5310, mel: "gotadelvientkyu", tr: ["JT", "JO", "JK", "SMR"] },
  { n: 8,  ann: false, pre: "JT", ja: "藤沢",   en: "Fujisawa",   code: "FJS", lat: 35.3388, lon: 139.4876, mel: null, old: "humptydumpty", tr: ["JT", "OE", "EN"] },
  { n: 9,  ann: false, pre: "JT", ja: "辻堂",   en: "Tsujido",    code: "",    lat: 35.3364, lon: 139.4469, mel: "hamabenouta1", tr: ["JT"] },
  { n: 10, ann: false, pre: "JT", ja: "茅ケ崎", en: "Chigasaki",  code: "",    lat: 35.3305, lon: 139.4068, mel: "kibounowadachia", tr: ["JT", "SG"] },
  { n: 11, ann: false, pre: "JT", ja: "平塚",   en: "Hiratsuka",  code: "HRT", lat: 35.3280, lon: 139.3497, mel: "tanabatav1", tr: ["JT"] },
  { n: 12, ann: false, pre: "JT", ja: "大磯",   en: "Oiso",       code: "",    lat: 35.3093, lon: 139.3125, mel: "watercrown", tr: ["JT"] },
  { n: 13, ann: false, pre: "JT", ja: "二宮",   en: "Ninomiya",   code: "",    lat: 35.2993, lon: 139.2556, mel: "oborozukiyoa", tr: ["JT"] },
  { n: 14, ann: false, pre: "JT", ja: "国府津", en: "Kozu",       code: "",    lat: 35.2777, lon: 139.2131, mel: null, old: "cieloestrellado", tr: ["JT", "CB"] },
  { n: 15, ann: false, pre: "JT", ja: "鴨宮",   en: "Kamonomiya", code: "",    lat: 35.2696, lon: 139.1786, mel: "watercrown", tr: ["JT"] },
  { n: 16, ann: false, pre: "JT", ja: "小田原", en: "Odawara",    code: "ODW", lat: 35.2564, lon: 139.1551, mel: "osarunokagoya1", tr: ["SKT", "JT", "OH", "HT", "ID"] },
  { n: 8,  ann: false, from: 15, ja: "北鎌倉", en: "Kita-Kamakura", code: "", lat: 35.3371, lon: 139.5462, mel: "gotadelvient", tr: ["JO"] },
  { n: 7,  ann: false, ja: "鎌倉",     en: "Kamakura",        code: "",    lat: 35.3190, lon: 139.5505, mel: "kiginomezame", tr: ["JO", "EN"] },
  { n: 6,  ann: false, ja: "逗子",     en: "Zushi",           code: "",    lat: 35.2967, lon: 139.5784, mel: "gotadelvient", tr: ["JO", "KKZ"] }
];
