// 丸ノ内線 (M01 荻窪 → M25 池袋) plus the 方南町支線 (Mb03 中野新橋 → Mb05 方南町), in riding order.
// The branch stations come last; `from: 5` joins 中野新橋 to 中野坂上 (index 5), so the map draws a "Y" and
// ◀ / ▶ and auto mode follow the track (◀ / ▶ at 中野坂上 open a branch picker; auto mode rides by station number and
// jumps to the unvisited branch at the end, see app.js).
// Coordinates are approximate. Transfers follow Wikipedia's station tables.
window.LINE = {
  code: "M", ja: "丸ノ内線", key: "m", loop: false, done: "全駅！",
  // Announcement files are numbered in list order: 01 荻窪 … 25 池袋, 26 中野新橋, 27 中野富士見町, 28 方南町.
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.55, rot: -80, H: 1000, padT: 40, padB: 60, padX: 150, side: "r", hW: 600, hPadX: 40, hLabel: 70, hGap: 40 }
};

// The 方南町支線 as a transfer chip at 中野坂上 (kept here, not in shared/lines.js).
Object.assign(window.LINES, {
  MB: { kind: "ring", code: "Mb", color: "#f62e36", ja: "丸ノ内線 方南町支線", en: "Marunouchi Branch (Hōnanchō)" }
});

// Display names for the departure-melody files in ../audio/melodies/.
window.MELODIES = {
  "m-89f4f6": "営団ブザー 2番線",
  "m-0e2536": "営団ブザー 1番線",
  heartbatake: "ハート畑", yumeikistep: "夢行きステップ", heartstyle: "ハートスタイル", ekinithankyou: "駅にサンキュー",
  sweetmoon: "スイートムーン", kadowomagareba: "角を曲がれば", pianoman: "ピアノマン", kiramekuogawa: "きらめく小川",
  hitoyasumi: "ひとやすみ", ekimemory: "駅メモリー", cieloazur: "cielo azur (碧空)", healingdensha: "ヒーリング電車",
  rainshower: "レインシャワー", tokyotabisugata: "東京旅姿", smiledensha: "スマイル電車", kotorinokoshin: "小鳥の行進",
  yumegokochi: "夢心地", uruoidensha: "潤い電車", ekisweet: "駅スイート", gentletrain: "ジェントルトレイン",
  sunnysidestation: "サニーサイドステーション", circlegame: "サークルゲーム", eidanbuzzer: "営団ブザー",
  dreameki: "ドリーム駅", kiraritrain: "キラリトレイン",
  ochibanohodo: "落ち葉の舗道", stylebook: "スタイルブック", specialguest: "スペシャルゲスト"
};
// Display names for the other melody files cut from William's 東京メトロ 全発車メロディ集 recording (both directions).
Object.assign(window.MELODIES, {
  hoshinookurimono: "星の贈りもの", hikarinohansha: "ひかりの反射", bluesky: "Blue Sky", hanewohirogete: "羽根をひろげて",
  comicaltrain: "Comical Train", beryl: "べリル", luckyboy: "ラッキーボーイ", endlesstrip: "Endless Trip", luckycard: "ラッキーカード",
  mitsubachinokyodai: "ミツバチの兄弟", stationbell: "ステーションベル", rainbowdensha: "レインボウ電車", trainlight: "トレインライト",
  cieloazur: "Cielo Azur (碧空)", ekiwalking: "駅ウォーキング", metrotown: "メトロタウン", randomshot: "ランダムショット",
  tokyoline: "Tokyo Line", ashitanotobira: "明日の扉", rakurakujoko: "らくらく乗降", kaitekijoko: "快適乗降", safety: "Safety",
  heartrail: "ハートレール", sutekiniheart: "素敵にハート", mountain: "マウンテン", mousugutobira: "もうすぐ扉が閉まります", francois: "フランソワ",
  kibounodensha: "希望の電車", corsage: "コサージュ", rockinmetro: "ロッキン・メトロ"
});


// `mel` = the melody on the platform in riding direction: 池袋方面 (B線) on the main line, 方南町方面 (A線) on the
// branch; at the termini 荻窪 / 池袋 / 方南町, the 2番線 / 1番線 / 1番線 tune. Sources: どこでも駅メロ, T-LOG, freedomtrain.jp.
// Each station has its own pair of melodies (main line since 2012, branch since 2019), none replaced since, so no
// station has an `old`. 茗荷谷 has no melody (neighbour complaints after the 2009 trial), only the 営団ブザー.
// Other direction (荻窪方面 / 中野坂上方面), for later: 星の贈り物, ひかりの反射, Blue sky, 羽根をひろげて, Comical Train,
// Endless Trip, ラッキーカード, ミツバチの兄弟, ステーションベル, レインボウ電車, トレインライト, 駅ウォーキング, メトロタウン,
// ランダムショット, Tokyo Line, 明日の扉, らくらく乗降, 快適乗降, Safety, ハートレール, 素敵にハート, マウンテン, もうすぐ扉が閉まります,
// フランソワ; branch ロッキンメトロ, コサージュ, 希望の電車; 中野坂上 branch platform ベリル (to 方南町) / ラッキーボーイ.
// Announcement = arriving at the station riding 荻窪 → 池袋, and 中野坂上 → 方南町 on the branch ("次は…").
// Announcements: William's final audio folder (2026-12-12), one for every station. 茗荷谷's buzzer is not recorded.
// Melodies are cut from William's 全発車メロディ集 recording; the other direction's files are in ../audio/melodies/ too.
window.STATIONS = [
  { n: 1,  ja: "荻窪",         en: "Ogikubo",           code: "", lat: 35.7046, lon: 139.6200, mel: "heartbatake", plats: [{ no: "2", mel: "heartbatake" }, { no: "1", mel: "hoshinookurimono" }], tr: ["JC", "JB"] },
  { n: 2,  ja: "南阿佐ケ谷",   en: "Minami-Asagaya",    code: "", lat: 35.6997, lon: 139.6355, mel: "yumeikistep", back: "hikarinohansha", tr: [] },
  { n: 3,  ja: "新高円寺",     en: "Shin-Koenji",       code: "", lat: 35.6978, lon: 139.6481, mel: "heartstyle", back: "bluesky", tr: [] },
  { n: 4,  ja: "東高円寺",     en: "Higashi-Koenji",    code: "", lat: 35.6978, lon: 139.6578, mel: "ekinithankyou", back: "hanewohirogete", tr: [] },
  { n: 5,  ja: "新中野",       en: "Shin-Nakano",       code: "", lat: 35.6975, lon: 139.6693, mel: "sweetmoon", back: "comicaltrain", tr: [] },
  { n: 6,  ja: "中野坂上",     en: "Nakano-Sakaue",     code: "", lat: 35.6972, lon: 139.6826, mel: "kadowomagareba", back: "endlesstrip", plats: [{ no: "3", dir: 1, mel: "kadowomagareba" }, { no: "2", dir: 1, mel: "luckyboy" }, { no: "1", dir: -1, mel: "endlesstrip" }, { no: "2", dir: -1, mel: "beryl" }], tr: ["MB", "E"] },
  { n: 7,  ja: "西新宿",       en: "Nishi-Shinjuku",    code: "", lat: 35.6943, lon: 139.6928, mel: "pianoman", back: "luckycard", tr: [] },
  { n: 8,  ja: "新宿",         en: "Shinjuku",          code: "", lat: 35.6922, lon: 139.7006, mel: "kiramekuogawa", back: "mitsubachinokyodai", tr: ["JY", "JC", "JB", "JA", "JS", "KO", "OH", "S", "E", "SS"] },
  { n: 9,  ja: "新宿三丁目",   en: "Shinjuku-Sanchome", code: "", lat: 35.6909, lon: 139.7046, mel: "hitoyasumi", back: "stationbell", tr: ["F", "S"] },
  { n: 10, ja: "新宿御苑前",   en: "Shinjuku-Gyoemmae", code: "", lat: 35.6884, lon: 139.7107, mel: "ekimemory", back: "rainbowdensha", tr: [] },
  { n: 11, ja: "四谷三丁目",   en: "Yotsuya-Sanchome",  code: "", lat: 35.6880, lon: 139.7203, mel: "cieloazur", back: "trainlight", tr: [] },
  { n: 12, ja: "四ツ谷",       en: "Yotsuya",           code: "", lat: 35.6847, lon: 139.7303, mel: "healingdensha", back: "ekiwalking", tr: ["JC", "JB", "N"] },
  { n: 13, ja: "赤坂見附",     en: "Akasaka-Mitsuke",   code: "", lat: 35.6770, lon: 139.7370, mel: "rainshower", back: "metrotown", tr: ["G", "Y", "Z", "N"] },
  { n: 14, ja: "国会議事堂前", en: "Kokkai-Gijidomae",  code: "", lat: 35.6740, lon: 139.7450, mel: "tokyotabisugata", back: "randomshot", tr: ["C", "G", "N"] },
  { n: 15, ja: "霞ケ関",       en: "Kasumigaseki",      code: "", lat: 35.6734, lon: 139.7509, mel: "smiledensha", back: "tokyoline", tr: ["H", "C"] },
  { n: 16, ja: "銀座",         en: "Ginza",             code: "", lat: 35.6717, lon: 139.7640, mel: "kotorinokoshin", back: "ashitanotobira", tr: ["G", "H", "Y"] },
  { n: 17, ja: "東京",         en: "Tokyo",             code: "", lat: 35.6814, lon: 139.7651, mel: "yumegokochi", back: "rakurakujoko", tr: ["SKT", "SKH", "SKJ", "SKR", "SKY", "SKA", "JY", "JK", "JC", "JT", "JU", "JTK", "JO", "JE"] },
  { n: 18, ja: "大手町",       en: "Otemachi",          code: "", lat: 35.6862, lon: 139.7660, mel: "uruoidensha", back: "kaitekijoko", tr: ["T", "C", "Z", "I"] },
  { n: 19, ja: "淡路町",       en: "Awajicho",          code: "", lat: 35.6955, lon: 139.7676, mel: "ekisweet", back: "safety", tr: ["S", "C"] },
  { n: 20, ja: "御茶ノ水",     en: "Ochanomizu",        code: "", lat: 35.7010, lon: 139.7645, mel: "gentletrain", back: "heartrail", tr: ["JC", "JB", "C"] },
  { n: 21, ja: "本郷三丁目",   en: "Hongo-Sanchome",    code: "", lat: 35.7071, lon: 139.7604, mel: "sunnysidestation", back: "sutekiniheart", tr: ["E"] },
  { n: 22, ja: "後楽園",       en: "Korakuen",          code: "", lat: 35.7076, lon: 139.7518, mel: "circlegame", back: "mountain", tr: ["N", "I", "E"] },
  { n: 23, ja: "茗荷谷",       en: "Myogadani",         code: "", lat: 35.7174, lon: 139.7377, mel: "m-89f4f6", back: "m-0e2536", tr: [] },
  { n: 24, ja: "新大塚",       en: "Shin-Otsuka",       code: "", lat: 35.7253, lon: 139.7300, mel: "dreameki", back: "mousugutobira", tr: [] },
  { n: 25, ja: "池袋",         en: "Ikebukuro",         code: "", lat: 35.7301, lon: 139.7110, mel: "kiraritrain", plats: [{ no: "2", mel: "kiraritrain" }, { no: "1", mel: "francois" }], tr: ["JY", "JA", "JS", "Y", "F", "TJ", "SI"] },
  // 方南町支線
  { n: 3, pre: "Mb", from: 5, leg: "方南町支線", ja: "中野新橋",   en: "Nakano-Shimbashi", code: "", lat: 35.6919, lon: 139.6741, mel: "ochibanohodo", back: "rockinmetro", tr: [] },
  { n: 4, pre: "Mb",          ja: "中野富士見町", en: "Nakano-Fujimicho", code: "", lat: 35.6884, lon: 139.6669, mel: "stylebook", back: "corsage", tr: [] },
  { n: 5, pre: "Mb",          ja: "方南町",     en: "Honancho",         code: "", lat: 35.6832, lon: 139.6566, mel: "specialguest", plats: [{ no: "1", mel: "specialguest" }, { no: "2", mel: "kibounodensha" }], tr: [] }
];

// Label placement. Desktop (map turned so east is down): branch labels to the left, the U's bottom spread out.
// Phones (north up): labels above on the 荻窪 and 池袋 legs, below on the branch and the 西新宿–銀座 stretch.
const SIDE = { "中野新橋": "l", "中野富士見町": "l", "方南町": "l", "銀座": "l", "東京": "b", "大手町": "b", "淡路町": "r" };
window.STATIONS.forEach((s, i) => {
  if (SIDE[s.ja]) s.side = SIDE[s.ja];
  s.hSide = i >= 25 || (i >= 6 && i <= 15) ? "b" : i <= 5 || i >= 20 ? "t" : undefined;
});
