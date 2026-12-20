// 東京メトロ南北線, ridden 目黒方面 (B線): N19 赤羽岩淵 → N01 目黒 (the direction William recorded). Read by ../shared/app.js.
// Coordinates are approximate. Transfers follow Tokyo Metro's station guide.
window.LINE = {
  code: "N", ja: "南北線", key: "n", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.6, H: 900, padT: 40, padB: 60, padX: 150, side: "r", hW: 420, hPadX: 40, hLabel: 80, hGap: 30 }
};

// Transfer lines only this page needs.
Object.assign(window.LINES, {
  SR: { kind: "fill", code: "SR", color: "#0b6cb4", ja: "埼玉高速鉄道線", en: "Saitama Rapid Railway" }
});

// Display names for the departure-melody files in ../audio/melodies/ (nb- = 南北線, by スイッチ, since March 2015).
window.MELODIES = {
  "nb-ginnoshizuku": "銀のしずく", "nb-tsukanoma": "つかの間の", "nb-mintbell": "ミントベル",
  "nb-sazanami": "さざ波", "nb-pocoapoco": "poco a poco", "nb-ashitahenokaidan": "明日への階段",
  "nb-gogonohitotoki": "午後のひととき", "nb-akaruimizube": "明るい水辺", "nb-sakanoarumachi": "坂のある街",
  "nb-takemeout": "Take Me Out to the Ball Game", "nb-hanasakumanabiya": "花咲く学び舎", "nb-nextstep": "Next Step",
  "nb-bismuth": "ビスマス", "nb-sakuranamiki": "桜並木を望んで", "nb-chizowohirogete": "地図を広げて",
  "nb-chiisanaorgel": "小さなオルゴール", "nb-tokinoshirabe": "時のしらべ", "nb-teaspoon": "ティー・スプーン",
  otonashigawa: "音無川"
};
// Display names for the other melody files cut from William's 東京メトロ 全発車メロディ集 recording (both directions).
Object.assign(window.MELODIES, {
  "nb-terracotta": "テラコッタ", "nb-tsukanoma": "つかの間の", "nb-yakudosurutokai": "躍動する都会", "nb-emeraldgreen": "エメラルド・グリーン",
  "nb-sutekinaomise": "素敵なお店", "nb-karinnomi": "カリンの実", "nb-hidamari": "陽だまり", "nb-tennensui": "天然水",
  "nb-kibonoyoake": "希望の夜明け", "nb-sophianokane": "ソフィアの鐘の音", "nb-oasis": "オアシス", "nb-mizunotawamure": "水の戯れ",
  "nb-takemeout": "Take Me Out to the Ball Game Ver.A", "nb-takemeoutb": "Take Me Out to the Ball Game Ver.B",
  "nb-ichonamikimichi": "銀杏の並木道", "nb-yashikinoarumachi": "屋敷のある街", "nb-tsutsuji": "ツツジ、咲く", "nb-kazenoyukue": "風のゆくえ",
  "nb-knocker": "ノッカー", "nb-itsumonoekide": "いつもの駅で", "nb-tsukiwaminamini": "月は南に", "nb-rhythmgarden": "リズムガーデン"
});


// `mel` = current melody on the 目黒方面 (B線) platform, introduced 10–13 March 2015 (hassya.net, takumick.com), cut from
// William's 全発車メロディ集 recording; the 赤羽岩淵方面 (A線) files are in ../audio/melodies/ too. 白金高輪 uses 3番線
// エメラルド・グリーン (4番線 素敵なお店 is the 三田線 side; on the A線 side 1番線 つかの間の, 2番線 躍動する都会).
// 音無川 (吉村弘), which every station played before 2015, is not recorded yet; add it back as `old` when it is.
// 目黒方面 (B線) tunes (now `mel`): 白金台 テラコッタ, 白金高輪 素敵なお店, 麻布十番 カリンの実, 六本木一丁目 陽だまり,
// 溜池山王 天然水, 永田町 希望の夜明け, 四ツ谷 ソフィアの鐘の音, 市ケ谷 オアシス, 飯田橋 水の戯れ, 後楽園 (same),
// 東大前 銀杏の並木道, 本駒込 屋敷のある街, 駒込 ツツジ、咲く, 西ケ原 風のゆくえ, 王子 ノッカー, 王子神谷 いつもの駅で,
// 志茂 月は南に, 赤羽岩淵 リズムガーデン. 目黒 is a Tokyu station and rings Tokyu's departure bell, so it has no melody.
// Announcements: William's final audio folder (2026-12-12), one for every station. The file is "../audio/announcements/namboku-line/NN - <en>.mp3".
window.STATIONS = [
  { n: 19, ja: "赤羽岩淵",     en: "Akabane-iwabuchi",  code: "",    lat: 35.7834, lon: 139.7222, mel: "nb-rhythmgarden", back: "nb-teaspoon", tr: ["SR"], thru: ["SR"] },
  { n: 18, ja: "志茂",         en: "Shimo",             code: "",    lat: 35.7786, lon: 139.7323, mel: "nb-tsukiwaminamini", back: "nb-tokinoshirabe", tr: [] },
  { n: 17, ja: "王子神谷",     en: "Oji-kamiya",        code: "",    lat: 35.7652, lon: 139.7360, mel: "nb-itsumonoekide", back: "nb-chiisanaorgel", tr: [] },
  { n: 16, ja: "王子",         en: "Oji",               code: "",    lat: 35.7536, lon: 139.7375, mel: "nb-knocker", back: "nb-chizowohirogete", tr: ["JK", "SA"] },
  { n: 15, ja: "西ケ原",       en: "Nishigahara",       code: "",    lat: 35.7461, lon: 139.7421, mel: "nb-kazenoyukue", back: "nb-sakuranamiki", tr: [] },
  { n: 14, ja: "駒込",         en: "Komagome",          code: "",    lat: 35.7365, lon: 139.7470, mel: "nb-tsutsuji", back: "nb-bismuth", tr: ["JY"] },
  { n: 13, ja: "本駒込",       en: "Hon-komagome",      code: "",    lat: 35.7245, lon: 139.7537, mel: "nb-yashikinoarumachi", back: "nb-nextstep", tr: [] },
  { n: 12, ja: "東大前",       en: "Todaimae",          code: "",    lat: 35.7178, lon: 139.7578, mel: "nb-ichonamikimichi", back: "nb-hanasakumanabiya", tr: [] },
  { n: 11, ja: "後楽園",       en: "Korakuen",          code: "",    lat: 35.7077, lon: 139.7520, mel: "nb-takemeoutb", back: "nb-takemeout", tr: ["M", "I", "E"] },
  { n: 10, ja: "飯田橋",       en: "Iidabashi",         code: "",    lat: 35.7021, lon: 139.7450, mel: "nb-mizunotawamure", back: "nb-akaruimizube", tr: ["JB", "T", "Y", "E"] },
  { n: 9,  ja: "市ケ谷",       en: "Ichigaya",          code: "",    lat: 35.6911, lon: 139.7357, mel: "nb-oasis", back: "nb-sakanoarumachi", tr: ["JB", "Y", "S"] },
  { n: 8,  ja: "四ツ谷",       en: "Yotsuya", side: "l", code: "",   lat: 35.6855, lon: 139.7299, mel: "nb-sophianokane", back: "nb-gogonohitotoki", tr: ["JC", "JB", "M"] },
  { n: 7,  ja: "永田町",       en: "Nagatacho",         code: "",    lat: 35.6786, lon: 139.7404, mel: "nb-kibonoyoake", back: "nb-ashitahenokaidan", tr: ["Y", "Z", "G", "M"] },
  { n: 6,  ja: "溜池山王",     en: "Tameike-sanno",     code: "",    lat: 35.6735, lon: 139.7414, mel: "nb-tennensui", back: "nb-pocoapoco", tr: ["G", "M", "C"] },
  { n: 5,  ja: "六本木一丁目", en: "Roppongi-itchome",  code: "",    lat: 35.6655, lon: 139.7395, mel: "nb-hidamari", back: "nb-sazanami", tr: [] },
  { n: 4,  ja: "麻布十番",     en: "Azabu-juban",       code: "",    lat: 35.6547, lon: 139.7370, mel: "nb-karinnomi", back: "nb-mintbell", tr: ["E"] },
  { n: 3,  ja: "白金高輪",     en: "Shirokane-takanawa", code: "",   lat: 35.6429, lon: 139.7343, mel: "nb-emeraldgreen", back: "nb-tsukanoma", plats: [{ no: "3", dir: 1, mel: "nb-emeraldgreen" }, { no: "4", dir: 1, mel: "nb-sutekinaomise" }, { no: "1", dir: -1, mel: "nb-tsukanoma" }, { no: "2", dir: -1, mel: "nb-yakudosurutokai" }], tr: ["I"] },
  { n: 2,  ja: "白金台",       en: "Shirokanedai",      code: "",    lat: 35.6378, lon: 139.7263, mel: "nb-terracotta", back: "nb-ginnoshizuku", tr: ["I"] },
  { n: 1,  ja: "目黒",         en: "Meguro",            code: ""   , lat: 35.6337, lon: 139.7158, mel: null, tr: ["JY", "I", "MG"], thru: ["MG"] }
];
