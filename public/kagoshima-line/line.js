// JR九州 鹿児島本線 JA31 門司港 → JA00 博多 → JB28 荒尾 → 熊本 → 八代 (下り order, 232.3 km, 82 stations).
// Read by ../shared/app.js. Coordinates are approximate (stations between known points are placed by km).
// Numbering (JR九州, 2018): JA counts down 門司港 JA31 → 吉塚 JA01 towards 博多 (JA00 / JB00), JB counts up
// 竹下 JB01 → 荒尾 JB28. Stations south of 荒尾 have no number (`n: null`, shown as "—").
// 八代–川内 is the 肥薩おれんじ鉄道 since 2004; 川内–鹿児島 is its own page (../kagoshima-line-south/).
// Transfers are a first draft: please check.
window.LINE = {
  code: "JA", ja: "鹿児島本線", key: "kgs", loop: false, done: "全駅制覇！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1, // announcements are numbered in ride order: 01 門司港 … 82 八代
  map: { type: "fit", even: 1, H: 900, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 92, hAngle: 45, hGap: 30, vThin: true, sThin: true }
};

// Display names for melody files in ../shared/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// Transfer lines only the 鹿児島本線 pages use, and the 西鉄 lines the 福岡市地下鉄 pages also define in their
// own line.js. Added only where missing. 鹿児島本線 itself (KGS / KGSS) is in ../shared/lines.js.
for (const [k, v] of Object.entries({
  NNT: { kind: "fill", code: "T", color: "#d7003a", ja: "西鉄天神大牟田線",  en: "Nishitetsu Tenjin Ōmuta Line" },
  NNK: { kind: "fill", code: "",  color: "#d7003a", ja: "西鉄貝塚線",        en: "Nishitetsu Kaizuka Line" },
  CKD: { kind: "fill", code: "CK", color: "#e60012", ja: "筑豊電気鉄道",     en: "Chikuhō Electric Railroad" },
  WKM: { kind: "jr",   code: "",  color: "#a8a39d", ja: "若松線",            en: "Wakamatsu Line" },
  KSI: { kind: "jr",   code: "",  color: "#a8a39d", ja: "香椎線",            en: "Kashii Line" },
  HRD: { kind: "jr",   code: "",  color: "#a8a39d", ja: "原田線 (筑豊本線)", en: "Haruda Line" },
  AMG: { kind: "fill", code: "",  color: "#0068b7", ja: "甘木鉄道",          en: "Amagi Railway" },
  KMD: { kind: "fill", code: "",  color: "#e60012", ja: "熊本電鉄",          en: "Kumamoto Electric Railway" },
  HST: { kind: "jr",   code: "",  color: "#a8a39d", ja: "肥薩線",            en: "Hisatsu Line" }
})) if (!window.LINES[k]) window.LINES[k] = v;

// `pre` + `n` = station number (JA31 … JA00, JB01 … JB28); `n: null` = no number.
// No audio on the site yet, so every `ann` is false and every `mel` null. Once William's files are in, drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = ride order (see annNo and the audio checklist).
window.STATIONS = [
  { pre: "JA", n: 31, ann: false, ja: "門司港", en: "Mojiko", code: "MJK", lat: 33.9449, lon: 130.9622, mel: null, tr: [] },
  { pre: "JA", n: 30, ann: false, ja: "小森江", en: "Komorie", code: "", lat: 33.9228, lon: 130.9433, mel: null, tr: [] },
  { pre: "JA", n: 29, ann: false, ja: "門司", en: "Moji", code: "", lat: 33.9058, lon: 130.9327, mel: null, tr: ["SYO"] },
  { pre: "JA", n: 28, ann: false, ja: "小倉", en: "Kokura", code: "KKR", lat: 33.8866, lon: 130.8826, mel: null, tr: ["SKT", "SYO", "NPO", "HTH", "KTM"] },
  { pre: "JA", n: 27, ann: false, ja: "西小倉", en: "Nishi-Kokura", code: "", lat: 33.8893, lon: 130.8730, mel: null, tr: ["NPO", "HTH"] },
  { pre: "JA", n: 26, ann: false, ja: "九州工大前", en: "Kyushukodai-mae", code: "", lat: 33.8955, lon: 130.8418, mel: null, tr: [] },
  { pre: "JA", n: 25, ann: false, ja: "戸畑", en: "Tobata", code: "", lat: 33.8990, lon: 130.8205, mel: null, tr: [] },
  { pre: "JA", n: 24, ann: false, ja: "枝光", en: "Edamitsu", code: "", lat: 33.8797, lon: 130.8071, mel: null, tr: [] },
  { pre: "JA", n: 23, ann: false, ja: "スペースワールド", en: "Space World", code: "", lat: 33.8721, lon: 130.8018, mel: null, tr: [] },
  { pre: "JA", n: 22, ann: false, ja: "八幡", en: "Yahata", code: "", lat: 33.8645, lon: 130.7965, mel: null, tr: [] },
  { pre: "JA", n: 21, ann: false, ja: "黒崎", en: "Kurosaki", code: "", lat: 33.8660, lon: 130.7632, mel: null, tr: ["CKD"] },
  { pre: "JA", n: 20, ann: false, ja: "陣原", en: "Jinnoharu", code: "", lat: 33.8637, lon: 130.7479, mel: null, tr: [] },
  { pre: "JA", n: 19, ann: false, ja: "折尾", en: "Orio", code: "", lat: 33.8605, lon: 130.7270, mel: null, tr: ["FKY", "WKM"] },
  { pre: "JA", n: 18, ann: false, ja: "水巻", en: "Mizumaki", code: "", lat: 33.8560, lon: 130.7035, mel: null, tr: [] },
  { pre: "JA", n: 17, ann: false, ja: "遠賀川", en: "Ongagawa", code: "", lat: 33.8515, lon: 130.6800, mel: null, tr: [] },
  { pre: "JA", n: 16, ann: false, ja: "海老津", en: "Ebitsu", code: "", lat: 33.8400, lon: 130.6190, mel: null, tr: [] },
  { pre: "JA", n: 15, ann: false, ja: "教育大前", en: "Kyoikudai-mae", code: "", lat: 33.8169, lon: 130.5795, mel: null, tr: [] },
  { pre: "JA", n: 14, ann: false, ja: "赤間", en: "Akama", code: "", lat: 33.8085, lon: 130.5650, mel: null, tr: [] },
  { pre: "JA", n: 13, ann: false, ja: "東郷", en: "Togo", code: "", lat: 33.7900, lon: 130.5380, mel: null, tr: [] },
  { pre: "JA", n: 12, ann: false, ja: "東福間", en: "Higashi-Fukuma", code: "", lat: 33.7730, lon: 130.5008, mel: null, tr: [] },
  { pre: "JA", n: 11, ann: false, ja: "福間", en: "Fukuma", code: "", lat: 33.7640, lon: 130.4810, mel: null, tr: [] },
  { pre: "JA", n: 10, ann: false, ja: "千鳥", en: "Chidori", code: "", lat: 33.7449, lon: 130.4746, mel: null, tr: [] },
  { pre: "JA", n: 9, ann: false, ja: "古賀", en: "Koga", code: "", lat: 33.7310, lon: 130.4700, mel: null, tr: [] },
  { pre: "JA", n: 8, ann: false, ja: "ししぶ", en: "Shishibu", code: "", lat: 33.7202, lon: 130.4660, mel: null, tr: [] },
  { pre: "JA", n: 7, ann: false, ja: "新宮中央", en: "Shingu-Chuo", code: "", lat: 33.7094, lon: 130.4621, mel: null, tr: [] },
  { pre: "JA", n: 6, ann: false, ja: "福工大前", en: "Fukkodai-mae", code: "", lat: 33.6963, lon: 130.4573, mel: null, tr: [] },
  { pre: "JA", n: 5, ann: false, ja: "九産大前", en: "Kyusandai-mae", code: "", lat: 33.6731, lon: 130.4488, mel: null, tr: [] },
  { pre: "JA", n: 4, ann: false, ja: "香椎", en: "Kashii", code: "", lat: 33.6600, lon: 130.4440, mel: null, tr: ["KSI"] },
  { pre: "JA", n: 3, ann: false, ja: "千早", en: "Chihaya", code: "", lat: 33.6497, lon: 130.4390, mel: null, tr: ["NNK"] },
  { pre: "JA", n: 2, ann: false, ja: "箱崎", en: "Hakozaki", code: "", lat: 33.6175, lon: 130.4237, mel: null, tr: [] },
  { pre: "JA", n: 1, ann: false, ja: "吉塚", en: "Yoshizuka", code: "", lat: 33.6045, lon: 130.4232, mel: null, tr: ["FKY"] },
  { pre: "JA", n: 0, ann: false, ja: "博多", en: "Hakata", code: "HKT", lat: 33.5897, lon: 130.4207, side: "l", mel: null, tr: ["SKT", "SKK", "FKY", "FKK", "FKN"] },
  { pre: "JB", n: 1, ann: false, ja: "竹下", en: "Takeshita", code: "", lat: 33.5735, lon: 130.4300, mel: null, tr: [] },
  { pre: "JB", n: 2, ann: false, ja: "笹原", en: "Sasabaru", code: "", lat: 33.5576, lon: 130.4432, mel: null, tr: [] },
  { pre: "JB", n: 3, ann: false, ja: "南福岡", en: "Minami-Fukuoka", code: "", lat: 33.5470, lon: 130.4520, mel: null, tr: [] },
  { pre: "JB", n: 4, ann: false, ja: "春日", en: "Kasuga", code: "", lat: 33.5359, lon: 130.4639, mel: null, tr: [] },
  { pre: "JB", n: 5, ann: false, ja: "大野城", en: "Onojo", code: "", lat: 33.5238, lon: 130.4768, mel: null, tr: [] },
  { pre: "JB", n: 6, ann: false, ja: "水城", en: "Mizuki", code: "", lat: 33.5167, lon: 130.4875, mel: null, tr: [] },
  { pre: "JB", n: 7, ann: false, ja: "都府楼南", en: "Tofuro-minami", code: "", lat: 33.5056, lon: 130.5043, mel: null, tr: [] },
  { pre: "JB", n: 8, ann: false, ja: "二日市", en: "Futsukaichi", code: "", lat: 33.4985, lon: 130.5150, side: "l", mel: null, tr: [] },
  { pre: "JB", n: 9, ann: false, ja: "天拝山", en: "Tempaizan", code: "", lat: 33.4821, lon: 130.5226, mel: null, tr: [] },
  { pre: "JB", n: 10, ann: false, ja: "原田", en: "Haruda", code: "", lat: 33.4510, lon: 130.5370, mel: null, tr: ["HRD"] },
  { pre: "JB", n: 11, ann: false, ja: "けやき台", en: "Keyakidai", code: "", lat: 33.4344, lon: 130.5301, mel: null, tr: [] },
  { pre: "JB", n: 12, ann: false, ja: "基山", en: "Kiyama", code: "", lat: 33.4220, lon: 130.5250, mel: null, tr: ["AMG"] },
  { pre: "JB", n: 13, ann: false, ja: "弥生が丘", en: "Yayoigaoka", code: "", lat: 33.4050, lon: 130.5222, mel: null, tr: [] },
  { pre: "JB", n: 14, ann: false, ja: "田代", en: "Tashiro", code: "", lat: 33.3881, lon: 130.5194, mel: null, tr: [] },
  { pre: "JB", n: 15, ann: false, ja: "鳥栖", en: "Tosu", code: "", lat: 33.3784, lon: 130.5178, mel: null, tr: ["NAG"] },
  { pre: "JB", n: 16, ann: false, ja: "肥前旭", en: "Hizen-Asahi", code: "", lat: 33.3487, lon: 130.5198, mel: null, tr: [] },
  { pre: "JB", n: 17, ann: false, ja: "久留米", en: "Kurume", code: "", lat: 33.3199, lon: 130.5217, mel: null, tr: ["SKK", "KYD"] },
  { pre: "JB", n: 18, ann: false, ja: "荒木", en: "Araki", code: "", lat: 33.2800, lon: 130.5190, mel: null, tr: [] },
  { pre: "JB", n: 19, ann: false, ja: "西牟田", en: "Nishimuta", code: "", lat: 33.2490, lon: 130.5169, mel: null, tr: [] },
  { pre: "JB", n: 20, ann: false, ja: "羽犬塚", en: "Hainuzuka", code: "", lat: 33.2205, lon: 130.5150, mel: null, tr: [] },
  { pre: "JB", n: 21, ann: false, ja: "筑後船小屋", en: "Chikugo-Funagoya", code: "", lat: 33.1990, lon: 130.4955, mel: null, tr: ["SKK"] },
  { pre: "JB", n: 22, ann: false, ja: "瀬高", en: "Setaka", code: "", lat: 33.1575, lon: 130.4925, mel: null, tr: [] },
  { pre: "JB", n: 23, ann: false, ja: "南瀬高", en: "Minami-Setaka", code: "", lat: 33.1326, lon: 130.4833, mel: null, tr: [] },
  { pre: "JB", n: 24, ann: false, ja: "渡瀬", en: "Wataze", code: "", lat: 33.1003, lon: 130.4714, mel: null, tr: [] },
  { pre: "JB", n: 25, ann: false, ja: "吉野", en: "Yoshino", code: "", lat: 33.0770, lon: 130.4629, mel: null, tr: [] },
  { pre: "JB", n: 26, ann: false, ja: "銀水", en: "Ginsui", code: "", lat: 33.0571, lon: 130.4556, mel: null, tr: [] },
  { pre: "JB", n: 27, ann: false, ja: "大牟田", en: "Omuta", code: "", lat: 33.0306, lon: 130.4458, mel: null, tr: ["NNT"] },
  { pre: "JB", n: 28, ann: false, ja: "荒尾", en: "Arao", code: "", lat: 32.9870, lon: 130.4335, mel: null, tr: [] },
  { pre: "", n: null, ann: false, ja: "南荒尾", en: "Minami-Arao", code: "", lat: 32.9636, lon: 130.4415, mel: null, tr: [] },
  { pre: "", n: null, ann: false, ja: "長洲", en: "Nagasu", code: "", lat: 32.9300, lon: 130.4530, mel: null, tr: [] },
  { pre: "", n: null, ann: false, ja: "大野下", en: "Onoshimo", code: "", lat: 32.9295, lon: 130.5077, mel: null, tr: [] },
  { pre: "", n: null, ann: false, ja: "玉名", en: "Tamana", code: "", lat: 32.9290, lon: 130.5600, mel: null, tr: [] },
  { pre: "", n: null, ann: false, ja: "肥後伊倉", en: "Higo-Ikura", code: "", lat: 32.9031, lon: 130.5885, mel: null, tr: [] },
  { pre: "", n: null, ann: false, ja: "木葉", en: "Konoha", code: "", lat: 32.8790, lon: 130.6150, mel: null, tr: [] },
  { pre: "", n: null, ann: false, ja: "田原坂", en: "Tabaruzaka", code: "", lat: 32.8790, lon: 130.6480, mel: null, tr: [] },
  { pre: "", n: null, ann: false, ja: "植木", en: "Ueki", code: "", lat: 32.8890, lon: 130.6850, mel: null, tr: [] },
  { pre: "", n: null, ann: false, ja: "西里", en: "Nishisato", code: "", lat: 32.8540, lon: 130.6910, mel: null, tr: [] },
  { pre: "", n: null, ann: false, ja: "崇城大学前", en: "Sojodaigakumae", code: "", lat: 32.8298, lon: 130.6952, mel: null, tr: [] },
  { pre: "", n: null, ann: false, ja: "上熊本", en: "Kami-Kumamoto", code: "", lat: 32.8165, lon: 130.6975, mel: null, tr: ["KCT", "KMD"] },
  { pre: "", n: null, ann: false, ja: "熊本", en: "Kumamoto", code: "KMM", lat: 32.7899, lon: 130.6886, side: "l", mel: null, tr: ["SKK", "HHI", "KCT"] },
  { pre: "", n: null, ann: false, ja: "西熊本", en: "Nishi-Kumamoto", code: "", lat: 32.7616, lon: 130.6834, mel: null, tr: [] },
  { pre: "", n: null, ann: false, ja: "川尻", en: "Kawashiri", code: "", lat: 32.7430, lon: 130.6800, mel: null, tr: [] },
  { pre: "", n: null, ann: false, ja: "富合", en: "Tomiai", code: "", lat: 32.7094, lon: 130.6722, mel: null, tr: [] },
  { pre: "", n: null, ann: false, ja: "宇土", en: "Uto", code: "", lat: 32.6877, lon: 130.6672, mel: null, tr: ["MSU"] },
  { pre: "", n: null, ann: false, ja: "松橋", en: "Matsubase", code: "", lat: 32.6445, lon: 130.6650, mel: null, tr: [] },
  { pre: "", n: null, ann: false, ja: "小川", en: "Ogawa", code: "", lat: 32.5925, lon: 130.6885, mel: null, tr: [] },
  { pre: "", n: null, ann: false, ja: "有佐", en: "Arisa", code: "", lat: 32.5615, lon: 130.6657, mel: null, tr: [] },
  { pre: "", n: null, ann: false, ja: "千丁", en: "Sencho", code: "", lat: 32.5360, lon: 130.6470, mel: null, tr: [] },
  { pre: "", n: null, ann: false, ja: "新八代", en: "Shin-Yatsushiro", code: "", lat: 32.5226, lon: 130.6404, mel: null, tr: ["SKK"] },
  { pre: "", n: null, ann: false, ja: "八代", en: "Yatsushiro", code: "", lat: 32.4996, lon: 130.6094, mel: null, tr: ["HST", "HSO"] }
];
