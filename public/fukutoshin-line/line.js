// 東京メトロ副都心線 (F01 和光市 → F16 渋谷), 渋谷方面 order. Read by ../shared/app.js.
// Coordinates are approximate. Transfers follow Tokyo Metro's station pages. F01–F06 share track with 有楽町線.
window.LINE = {
  code: "F", ja: "副都心線", key: "f", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.5, H: 760, padT: 40, padB: 60, padX: 150, side: "r", hW: 500, hPadX: 40, hLabel: 80, hGap: 30 }
};

// Transfer lines only this page uses.
Object.assign(window.LINES, {
  SY: { kind: "fill", code: "SI", color: "#ef810f", ja: "西武有楽町線", en: "Seibu Yūrakuchō Line" }
});
window.LINES.F.page = "../fukutoshin-line/";

// Display names for the departure-melody files in ../audio/melodies/.
// Tokyo Metro's Fukutoshin tunes (2008 opening; 地下鉄成増–氷川台 from Feb 2011) are original station melodies.
window.MELODIES = {
  toachime7: "TOA オリジナルチャイム7", kiramekuhome: "きらめくホーム", denshalight: "電車ライト", letstrain: "レッツトレイン",
  waninatte: "輪になって", moukimasu: "もう来ます", overflow: "オーバーフロー", onthecorner: "オン・ザ・コーナー",
  cityrunner: "City Runner", tokyocity: "TOKYO CITY", seaside: "シーサイド", christophe: "クリストフ",
  hanasakumachikado: "花咲く街角", fushiginowaltz: "不思議のワルツ", guruguru: "ぐるぐる",
  tentomushi: "てんとう虫のステップ", otoginowaltz: "おとぎのワルツ"
};
// Display names for the other melody files cut from William's 東京メトロ 全発車メロディ集 recording (both directions).
Object.assign(window.MELODIES, {
  goodday: "Good day", eastparadise: "イーストパラダイス", morningstation: "Morning station", teatime: "ティータイム",
  silverrail: "シルバーレール", kazewokanjite: "風を感じて", harunotsubasa: "春の翼", yumemiruheart: "夢見るハート", plattosanpo: "プラット散歩",
  yukkuriikou: "ゆっくり行こう", aistation: "愛ステーション"
});


// `mel` = the 渋谷方面 (southbound) platform's melody on the Fukutoshin-line track, per ekimero.com (current) and
// hassya.net / takumick.com (history). `old` = what it played before; the page defaults to the more unique one.
// 和光市 old: きらめくホーム ran on P3 2012/7/7–12/17 before the chime. 東新宿 old: 花咲く街角 until the 2015/5/30
// renumbering. 和光市方面 platforms play a second tune (e.g. 池袋 Morning Station, 渋谷 愛ステーション), not used here.
// Announcement for a station = William's 渋谷方面 F Liner recording, which runs as an express (急行) and only stops at
// 小竹向原, 池袋, 新宿三丁目, 明治神宮前 and 渋谷; the other stations have none yet. 和光市's departure announcement is at the
// start of 06 - Kotake-mukaihara. 和光市's TOA chime is not recorded, so it plays its former きらめくホーム.
// Melodies are cut from William's 全発車メロディ集 recording (地下鉄成増–小竹向原 from the 有楽町線 新木場方面 platforms). File: "../audio/announcements/fukutoshin-line/NN - <en>.mp3".
window.STATIONS = [
  { n: 1,  ann: false, ja: "和光市",         en: "Wakoshi",            code: "", lat: 35.7880, lon: 139.6124, mel: null, old: "kiramekuhome", tr: ["Y", "TJ"], thru: ["TJ"] },
  { n: 2,  ann: false, ja: "地下鉄成増",     en: "Chikatetsu-narimasu", code: "", lat: 35.7766, lon: 139.6314, mel: "denshalight", tr: ["Y", "TJ"] },
  { n: 3,  ann: false, ja: "地下鉄赤塚",     en: "Chikatetsu-akatsuka", code: "", lat: 35.7700, lon: 139.6443, mel: "letstrain", tr: ["Y", "TJ"] },
  { n: 4,  ann: false, ja: "平和台",         en: "Heiwadai",           code: "", lat: 35.7579, lon: 139.6538, mel: "waninatte", tr: ["Y"] },
  { n: 5,  ann: false, ja: "氷川台",         en: "Hikawadai",          code: "", lat: 35.7495, lon: 139.6655, mel: "moukimasu", tr: ["Y"] },
  { n: 6,  ja: "小竹向原",       en: "Kotake-mukaihara",   code: "", lat: 35.7434, lon: 139.6796, mel: "overflow", tr: ["Y", "SY"] },
  { n: 7,  ann: false, ja: "千川",           en: "Senkawa",            code: "", lat: 35.7383, lon: 139.6893, mel: "onthecorner", tr: ["Y"] },
  { n: 8,  ann: false, ja: "要町",           en: "Kanamecho",          code: "", lat: 35.7333, lon: 139.6987, mel: "cityrunner", tr: ["Y"] },
  { n: 9,  ja: "池袋",           en: "Ikebukuro",          code: "", lat: 35.7295, lon: 139.7109, mel: "tokyocity", tr: ["JY", "JA", "JS", "M", "Y", "TJ", "SI"] },
  { n: 10, ann: false, ja: "雑司が谷",       en: "Zoshigaya",          code: "", lat: 35.7203, lon: 139.7146, mel: "seaside", tr: ["SA"] },
  { n: 11, ann: false, ja: "西早稲田",       en: "Nishi-waseda",       code: "", lat: 35.7075, lon: 139.7095, mel: "christophe", tr: [] },
  { n: 12, ann: false, ja: "東新宿",         en: "Higashi-shinjuku",   code: "", lat: 35.6979, lon: 139.7075, mel: "kiramekuhome", old: "hanasakumachikado", tr: ["E"] },
  { n: 13, ja: "新宿三丁目",     en: "Shinjuku-sanchome",  code: "", lat: 35.6906, lon: 139.7048, mel: "fushiginowaltz", tr: ["M", "S"] },
  { n: 14, ann: false, ja: "北参道",         en: "Kita-sando",         code: "", lat: 35.6782, lon: 139.7054, mel: "guruguru", tr: [] },
  { n: 15, ja: "明治神宮前〈原宿〉", en: "Meiji-jingumae",  code: "", lat: 35.6695, lon: 139.7034, mel: "tentomushi", tr: ["C", "JY"] },
  { n: 16, ja: "渋谷",           en: "Shibuya",            code: "", lat: 35.6590, lon: 139.7016, mel: "otoginowaltz", tr: ["JY", "JA", "JS", "G", "Z", "TY", "DT", "IN"], thru: ["TY"] }
];
