// JR 常磐線 品川 → 上野 → 取手 → 水戸 → いわき → 仙台 (下り order). Read by ../shared/app.js. Coordinates are approximate.
// 品川 – 東京 – 上野 is the 上野東京ライン, which 快速 / 中距離 trains run through on: those stations keep their JT numbers (`pre: "JT"`).
// One page for the 快速 (JJ01 上野 – JJ10 取手) and 各駅停車 (JL19 綾瀬 – JL32 取手) stops: 快速 stations keep their
// JJ number, 各停-only stations use `pre: "JL"`. 各停 trains run through from the 千代田線 at 綾瀬. Past 取手 the page
// follows the 中距離 / 特急 trains to 水戸, いわき, 原ノ町 and 岩沼 (end of the 常磐線), then the 東北本線 into 仙台;
// those stations have no numbers (`n: null`). The three-letter codes there (MIT, IWK, SND) are our own.
window.LINE = {
  code: "JJ", ja: "常磐線", key: "jj", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.85, vThin: true, H: 900, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hAngle: 45, hGap: 26 }
};

// Display names for the melody files in ../shared/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = position in riding order (01 品川 … 22 取手 … 88 仙台).
window.STATIONS = [
  { n: 3,    ann: false, pre: "JT", ja: "品川",    en: "Shinagawa",      code: "SGW",  lat: 35.6285, lon: 139.7387, mel: null, tr: ["SKT", "JY", "JK", "JT", "JO", "KK"] },
  { n: 2,    ann: false, pre: "JT", ja: "新橋",    en: "Shimbashi",      code: "SMB",  lat: 35.6663, lon: 139.7583, mel: null, tr: ["JY", "JK", "JT", "JO", "G", "A", "U"] },
  { n: 1,    ann: false, pre: "JT", ja: "東京",    en: "Tokyo",          code: "TYO",  lat: 35.6812, lon: 139.7671, mel: null, tr: ["SKT", "SKH", "SKJ", "SKR", "SKY", "SKA", "JY", "JK", "JC", "JT", "JO", "JE", "JU", "M"] },
  { n: 1,    ann: false, ja: "上野",    en: "Ueno",           code: "UEN",  lat: 35.7138, lon: 139.7773, mel: null, tr: ["SKH", "SKJ", "SKR", "SKY", "SKA", "JY", "JK", "JU", "G", "H", "KS"] },
  { n: 2,    ann: false, ja: "日暮里",   en: "Nippori",        code: "NPR",  lat: 35.7281, lon: 139.7707, mel: null, tr: ["JY", "JK", "KS", "NT"] },
  { n: 3,    ann: false, ja: "三河島",   en: "Mikawashima",    code: "",     lat: 35.7333, lon: 139.7772, mel: null, tr: [] },
  { n: 4,    ann: false, ja: "南千住",   en: "Minami-senju",   code: "",     lat: 35.7335, lon: 139.7990, mel: null, tr: ["H", "TX"] },
  { n: 5,    ann: false, ja: "北千住",   en: "Kita-senju",     code: "KTS",  lat: 35.7497, lon: 139.8049, mel: null, tr: ["JL", "H", "C", "TSK", "TX"] },
  { n: 19,   ann: false, pre: "JL", ja: "綾瀬",    en: "Ayase",          code: "",     lat: 35.7623, lon: 139.8247, mel: null, tr: ["C"] },
  { n: 20,   ann: false, pre: "JL", ja: "亀有",    en: "Kameari",        code: "",     lat: 35.7664, lon: 139.8478, mel: null, tr: [] },
  { n: 21,   ann: false, pre: "JL", ja: "金町",    en: "Kanamachi",      code: "",     lat: 35.7690, lon: 139.8706, mel: null, tr: ["KSKM"] },
  { n: 6,    ann: false, ja: "松戸",    en: "Matsudo",        code: "MTD",  lat: 35.7843, lon: 139.9007, mel: null, tr: ["JL", "KSMT"] },
  { n: 23,   ann: false, pre: "JL", ja: "北松戸",   en: "Kita-matsudo",   code: "",     lat: 35.8008, lon: 139.9118, mel: null, tr: [] },
  { n: 24,   ann: false, pre: "JL", ja: "馬橋",    en: "Mabashi",        code: "",     lat: 35.8113, lon: 139.9172, mel: null, tr: ["RT"] },
  { n: 25,   ann: false, pre: "JL", ja: "新松戸",   en: "Shin-matsudo",   code: "",     lat: 35.8257, lon: 139.9213, mel: null, tr: ["JM", "RT"] },
  { n: 26,   ann: false, pre: "JL", ja: "北小金",   en: "Kita-kogane",    code: "",     lat: 35.8336, lon: 139.9318, mel: null, tr: [] },
  { n: 27,   ann: false, pre: "JL", ja: "南柏",    en: "Minami-kashiwa", code: "",     lat: 35.8448, lon: 139.9545, mel: null, tr: [] },
  { n: 7,    ann: false, ja: "柏",     en: "Kashiwa",        code: "KSW",  lat: 35.8622, lon: 139.9708, mel: null, tr: ["JL", "TD"] },
  { n: 29,   ann: false, pre: "JL", ja: "北柏",    en: "Kita-kashiwa",   code: "",     lat: 35.8756, lon: 139.9890, mel: null, tr: [] },
  { n: 8,    ann: false, ja: "我孫子",   en: "Abiko",          code: "",     lat: 35.8728, lon: 140.0108, mel: null, tr: ["JL", "JNR"] },
  { n: 9,    ann: false, ja: "天王台",   en: "Tennodai",       code: "",     lat: 35.8731, lon: 140.0414, mel: null, tr: ["JL"] },
  { n: 10,   ann: false, ja: "取手",    en: "Toride",         code: "",     lat: 35.8955, lon: 140.0631, mel: null, tr: ["JL", "KTD"] },
  // 取手 → 仙台: no station numbers (`n: null`), served by 中距離 / 特急 trains. 岩沼 is where the 常磐線 ends;
  // its trains run on over the 東北本線 to 仙台. Jヴィレッジ is a 臨時駅 (most trains stop at weekends); 偕楽園 (open only
  // in plum season) is left out.
  { n: null, ann: false, ja: "藤代", en: "Fujishiro", code: "", lat: 35.9195, lon: 140.1150, mel: null, tr: [] },
  { n: null, ann: false, ja: "龍ケ崎市", en: "Ryugasakishi", code: "", lat: 35.9336, lon: 140.1467, mel: null, tr: ["KRG"] },
  { n: null, ann: false, ja: "牛久", en: "Ushiku", code: "", lat: 35.9768, lon: 140.1426, mel: null, tr: [] },
  { n: null, ann: false, ja: "ひたち野うしく", en: "Hitachino-ushiku", code: "", lat: 36.0083, lon: 140.1556, mel: null, tr: [] },
  { n: null, ann: false, ja: "荒川沖", en: "Arakawaoki", code: "", lat: 36.0373, lon: 140.1726, mel: null, tr: [] },
  { n: null, ann: false, ja: "土浦", en: "Tsuchiura", code: "", lat: 36.0785, lon: 140.2066, mel: null, tr: [] },
  { n: null, ann: false, ja: "神立", en: "Kandatsu", code: "", lat: 36.1209, lon: 140.2321, mel: null, tr: [] },
  { n: null, ann: false, ja: "高浜", en: "Takahama", code: "", lat: 36.1701, lon: 140.2774, mel: null, tr: [] },
  { n: null, ann: false, ja: "石岡", en: "Ishioka", code: "", lat: 36.1913, lon: 140.2838, mel: null, tr: [] },
  { n: null, ann: false, ja: "羽鳥", en: "Hatori", code: "", lat: 36.2463, lon: 140.2690, mel: null, tr: [] },
  { n: null, ann: false, ja: "岩間", en: "Iwama", code: "", lat: 36.2985, lon: 140.2898, mel: null, tr: [] },
  { n: null, ann: false, ja: "友部", en: "Tomobe", code: "", lat: 36.3434, lon: 140.3171, mel: null, tr: ["MTL"] },
  { n: null, ann: false, ja: "内原", en: "Uchihara", code: "", lat: 36.3540, lon: 140.3640, mel: null, tr: [] },
  { n: null, ann: false, ja: "赤塚", en: "Akatsuka", code: "", lat: 36.3787, lon: 140.4193, mel: null, tr: [] },
  { n: null, ann: false, ja: "水戸", en: "Mito", code: "MIT", lat: 36.3708, lon: 140.4763, mel: null, tr: ["SUL", "KRT"] },
  { n: null, ann: false, ja: "勝田", en: "Katsuta", code: "", lat: 36.3950, lon: 140.5245, mel: null, tr: ["HTM"] },
  { n: null, ann: false, ja: "佐和", en: "Sawa", code: "", lat: 36.4363, lon: 140.5520, mel: null, tr: [] },
  { n: null, ann: false, ja: "東海", en: "Tokai", code: "", lat: 36.4727, lon: 140.5664, mel: null, tr: [] },
  { n: null, ann: false, ja: "大甕", en: "Omika", code: "", lat: 36.5162, lon: 140.6264, mel: null, tr: [] },
  { n: null, ann: false, ja: "常陸多賀", en: "Hitachi-taga", code: "", lat: 36.5503, lon: 140.6448, mel: null, tr: [] },
  { n: null, ann: false, ja: "日立", en: "Hitachi", code: "", lat: 36.5905, lon: 140.6614, mel: null, tr: [] },
  { n: null, ann: false, ja: "小木津", en: "Ogitsu", code: "", lat: 36.6435, lon: 140.6830, mel: null, tr: [] },
  { n: null, ann: false, ja: "十王", en: "Juo", code: "", lat: 36.6799, lon: 140.6884, mel: null, tr: [] },
  { n: null, ann: false, ja: "高萩", en: "Takahagi", code: "", lat: 36.7180, lon: 140.7157, mel: null, tr: [] },
  { n: null, ann: false, ja: "南中郷", en: "Minami-nakago", code: "", lat: 36.7530, lon: 140.7330, mel: null, tr: [] },
  { n: null, ann: false, ja: "磯原", en: "Isohara", code: "", lat: 36.7937, lon: 140.7516, mel: null, tr: [] },
  { n: null, ann: false, ja: "大津港", en: "Otsuko", code: "", lat: 36.8443, lon: 140.7743, mel: null, tr: [] },
  { n: null, ann: false, ja: "勿来", en: "Nakoso", code: "", lat: 36.8660, lon: 140.7975, mel: null, tr: [] },
  { n: null, ann: false, ja: "植田", en: "Ueda", code: "", lat: 36.9078, lon: 140.8086, mel: null, tr: [] },
  { n: null, ann: false, ja: "泉", en: "Izumi", code: "", lat: 36.9382, lon: 140.8476, mel: null, tr: [] },
  { n: null, ann: false, ja: "湯本", en: "Yumoto", code: "", lat: 37.0068, lon: 140.8459, mel: null, tr: [] },
  { n: null, ann: false, ja: "いわき", en: "Iwaki", code: "IWK", lat: 37.0557, lon: 140.8875, mel: null, tr: ["BEL"] },
  { n: null, ann: false, ja: "草野", en: "Kusano", code: "", lat: 37.0890, lon: 140.9230, mel: null, tr: [] },
  { n: null, ann: false, ja: "四ツ倉", en: "Yotsukura", code: "", lat: 37.1095, lon: 140.9820, mel: null, tr: [] },
  { n: null, ann: false, ja: "久ノ浜", en: "Hisanohama", code: "", lat: 37.1477, lon: 141.0022, mel: null, tr: [] },
  { n: null, ann: false, ja: "末続", en: "Suetsugi", code: "", lat: 37.1833, lon: 141.0040, mel: null, tr: [] },
  { n: null, ann: false, ja: "広野", en: "Hirono", code: "", lat: 37.2134, lon: 140.9982, mel: null, tr: [] },
  { n: null, ann: false, ja: "Jヴィレッジ", en: "J-Village", code: "", lat: 37.2420, lon: 141.0050, mel: null, tr: [] },
  { n: null, ann: false, ja: "木戸", en: "Kido", code: "", lat: 37.2627, lon: 140.9949, mel: null, tr: [] },
  { n: null, ann: false, ja: "竜田", en: "Tatsuta", code: "", lat: 37.3018, lon: 141.0042, mel: null, tr: [] },
  { n: null, ann: false, ja: "富岡", en: "Tomioka", code: "", lat: 37.3374, lon: 141.0277, mel: null, tr: [] },
  { n: null, ann: false, ja: "夜ノ森", en: "Yonomori", code: "", lat: 37.3738, lon: 141.0139, mel: null, tr: [] },
  { n: null, ann: false, ja: "大野", en: "Ono", code: "", lat: 37.4110, lon: 141.0003, mel: null, tr: [] },
  { n: null, ann: false, ja: "双葉", en: "Futaba", code: "", lat: 37.4479, lon: 141.0040, mel: null, tr: [] },
  { n: null, ann: false, ja: "浪江", en: "Namie", code: "", lat: 37.4945, lon: 140.9947, mel: null, tr: [] },
  { n: null, ann: false, ja: "桃内", en: "Momouchi", code: "", lat: 37.5320, lon: 140.9950, mel: null, tr: [] },
  { n: null, ann: false, ja: "小高", en: "Odaka", code: "", lat: 37.5631, lon: 140.9947, mel: null, tr: [] },
  { n: null, ann: false, ja: "磐城太田", en: "Iwaki-ota", code: "", lat: 37.6038, lon: 140.9675, mel: null, tr: [] },
  { n: null, ann: false, ja: "原ノ町", en: "Haranomachi", code: "", lat: 37.6382, lon: 140.9640, mel: null, tr: [] },
  { n: null, ann: false, ja: "鹿島", en: "Kashima", code: "", lat: 37.7010, lon: 140.9547, mel: null, tr: [] },
  { n: null, ann: false, ja: "日立木", en: "Nittaki", code: "", lat: 37.7480, lon: 140.9450, mel: null, tr: [] },
  { n: null, ann: false, ja: "相馬", en: "Soma", code: "", lat: 37.7966, lon: 140.9268, mel: null, tr: [] },
  { n: null, ann: false, ja: "駒ケ嶺", en: "Komagamine", code: "", lat: 37.8501, lon: 140.9168, mel: null, tr: [] },
  { n: null, ann: false, ja: "新地", en: "Shinchi", code: "", lat: 37.8788, lon: 140.9301, mel: null, tr: [] },
  { n: null, ann: false, ja: "坂元", en: "Sakamoto", code: "", lat: 37.9232, lon: 140.8940, mel: null, tr: [] },
  { n: null, ann: false, ja: "山下", en: "Yamashita", code: "", lat: 37.9649, lon: 140.8794, mel: null, tr: [] },
  { n: null, ann: false, ja: "浜吉田", en: "Hamayoshida", code: "", lat: 37.9939, lon: 140.8736, mel: null, tr: [] },
  { n: null, ann: false, ja: "亘理", en: "Watari", code: "", lat: 38.0386, lon: 140.8536, mel: null, tr: [] },
  { n: null, ann: false, ja: "逢隈", en: "Okuma", code: "", lat: 38.0729, lon: 140.8728, mel: null, tr: [] },
  { n: null, ann: false, ja: "岩沼", en: "Iwanuma", code: "", lat: 38.1044, lon: 140.8672, mel: null, tr: ["THL"] },
  { n: null, ann: false, ja: "館腰", en: "Tatekoshi", code: "", lat: 38.1376, lon: 140.8828, mel: null, tr: [] },
  { n: null, ann: false, ja: "名取", en: "Natori", code: "", lat: 38.1725, lon: 140.8925, mel: null, tr: ["SAA"] },
  { n: null, ann: false, ja: "南仙台", en: "Minami-sendai", code: "", lat: 38.2013, lon: 140.8988, mel: null, tr: [] },
  { n: null, ann: false, ja: "太子堂", en: "Taishido", code: "", lat: 38.2193, lon: 140.8907, mel: null, tr: [] },
  { n: null, ann: false, ja: "長町", en: "Nagamachi", code: "", lat: 38.2261, lon: 140.8862, mel: null, tr: ["SDN"] },
  { n: null, ann: false, ja: "仙台", en: "Sendai", code: "SND", lat: 38.2601, lon: 140.8822, mel: null, tr: ["SKH", "SKA", "THL", "SSL", "SZL", "SAA", "SDN", "SDT"] }
];
