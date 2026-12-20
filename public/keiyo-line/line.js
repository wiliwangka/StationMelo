// 京葉線 (JE01 東京 → JE18 蘇我), 下り order. Read by ../shared/app.js.
// Coordinates are approximate. Transfers follow Wikipedia's station table. The Musashino Line branch
// (市川塩浜 / 南船橋 → 西船橋) is shown as a transfer, not drawn.
window.LINE = {
  code: "JE", ja: "京葉線", key: "je", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.5, H: 826, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 40, hLabel: 92, hGap: 22 }
};

// Display names for the departure-melody files in ../audio/melodies/.
window.MELODIES = {
  "je-b5de18": "シーウィンド",
  "je-3b980e": "Esperanza",
  "je-49607d": "幸福の銀レール",
  "je-0d028a": "通勤ステップ",
  "je-dbf8a0": "It&#39;s a Small World V1",
  "je-639268": "Zip-A-Dee-Doo-Dah",
  "je-70861d": "海辺の散歩",
  "je-74d38e": "Verde Rayo V2",
  ikst00401: "JRE-IKST-004-01", ikst00102: "JRE-IKST-001-02", verderayo: "Verde Rayo V2", beautifulhill: "美しき丘",
  syncopation: "シンコペーション", kouennokaede: "公園の楓", jubileea: "Come Join the Jubilee A",
  zipadeedoodah: "Zip-a-Dee-Doo-Dah", seeyouagain: "see you again", kiginomezame: "木々の目覚め V1",
  hanatosora: "花と空", kofukunoginrail: "幸福の銀レール", natsuironojikan: "夏色の時間", esperanza: "Esperanza",
  welovemarines: "We Love Marines", midorinoshasou: "緑の車窓", dreamtime: "ドリームタイム",
  kugatsunokaze: "九月の風 V1", overa: "Over A", cieloestrellado: "Cielo Estrellado"
};

// `mel` = current melody, `old` = former one (`oldBack` riding ◀ where William's history recordings
// differ by direction). The page plays the current one; ⇄ 別メロ plays the former. From William's 京葉線 全メロディ集
// recordings: since the 2020s most stations play the generic JRE-IKST-001-01 (上り) / 001-02 (下り); their former
// named melodies are on ⇄ 別メロ.
// The announcement file is "../audio/announcements/keiyo-line/NN - <en>.mp3" (Tokyo → Soga local).
window.STATIONS = [
  { n: 1,  ja: "東京",         en: "Tokyo",             code: "TYO", lat: 35.6788, lon: 139.7660, mel: "ikst00401", old: "je-74d38e", tr: ["SKT", "SKH", "SKJ", "SKR", "SKY", "SKA", "JY", "JK", "JC", "JT", "JO", "JU", "JTK", "M"] },
  { n: 2,  ja: "八丁堀",       en: "Hatchobori",        code: "",    lat: 35.6749, lon: 139.7776, mel: "ikst00102", old: "je-74d38e", tr: ["H"] },
  { n: 3,  ja: "越中島",       en: "Etchujima",         code: "",    lat: 35.6680, lon: 139.7926, mel: "ikst00102", old: "je-74d38e", tr: [] },
  { n: 4,  ja: "潮見",         en: "Shiomi",            code: "",    lat: 35.6589, lon: 139.8172, mel: "ikst00102", old: "beautifulhill", tr: [] },
  { n: 5,  ja: "新木場",       en: "Shin-Kiba",         code: "SKB", lat: 35.6458, lon: 139.8270, mel: "ikst00102", old: "syncopation", tr: ["Y", "R"] },
  { n: 6,  ja: "葛西臨海公園", en: "Kasai-Rinkai Park", code: "",    lat: 35.6443, lon: 139.8613, mel: "ikst00102", old: "je-70861d", tr: [] },
  { n: 7,  ja: "舞浜",         en: "Maihama",           code: "",    lat: 35.6365, lon: 139.8838, mel: "jubileea", old: "je-639268", oldBack: "je-dbf8a0", tr: ["DRL"] },
  { n: 8,  ja: "新浦安",       en: "Shin-Urayasu",      code: "",    lat: 35.6497, lon: 139.9126, mel: "ikst00102", old: "seeyouagain", tr: [] },
  { n: 9,  ja: "市川塩浜",     en: "Ichikawashiohama",  code: "",    lat: 35.6612, lon: 139.9318, mel: "ikst00102", old: "kiginomezame", tr: ["JM"] },
  { n: 10, ja: "二俣新町",     en: "Futamatashinmachi", code: "",    lat: 35.6800, lon: 139.9567, mel: "ikst00102", old: "hanatosora", tr: [] },
  { n: 11, ja: "南船橋",       en: "Minami-Funabashi",  code: "",    lat: 35.6829, lon: 139.9917, mel: "ikst00102", old: "je-0d028a", oldBack: "je-49607d", tr: ["JM"] },
  { n: 12, ja: "新習志野",     en: "Shin-Narashino",    code: "",    lat: 35.6722, lon: 140.0124, mel: "ikst00102", old: "natsuironojikan", tr: [] },
  { n: 13, ja: "幕張豊砂",     en: "Makuhari-Toyosuna", code: "",    lat: 35.6588, lon: 140.0326, mel: "ikst00102", old: "je-3b980e", oldBack: "je-b5de18", tr: [] },
  { n: 14, ja: "海浜幕張",     en: "Kaihin-Makuhari",   code: "",    lat: 35.6485, lon: 140.0420, mel: "welovemarines", tr: [] },
  { n: 15, ja: "検見川浜",     en: "Kemigawahama",      code: "",    lat: 35.6337, lon: 140.0688, mel: "ikst00102", old: "midorinoshasou", tr: [] },
  { n: 16, ja: "稲毛海岸",     en: "Inagekaigan",       code: "",    lat: 35.6236, lon: 140.0807, mel: "ikst00102", old: "dreamtime", tr: [] },
  { n: 17, ja: "千葉みなと",   en: "Chiba-Minato",      code: "",    lat: 35.6062, lon: 140.1035, mel: "ikst00102", old: "kugatsunokaze", tr: ["CM"] },
  { n: 18, ja: "蘇我",         en: "Soga",              code: "",    lat: 35.5822, lon: 140.1305, mel: "overa", old: "cieloestrellado", tr: ["UC"], thru: ["UC"] }
];
