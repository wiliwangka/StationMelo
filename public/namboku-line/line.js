// 東京メトロ南北線 (N01 目黒 → N19 赤羽岩淵), 赤羽岩淵方面 (A線) order. Read by ../shared/app.js.
// Coordinates are approximate. Transfers follow Tokyo Metro's station guide.
window.LINE = {
  code: "N", ja: "南北線", key: "n", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.6, H: 900, padT: 40, padB: 60, padX: 150, side: "r", hW: 420, hPadX: 40, hLabel: 80, hGap: 30 }
};

// Transfer lines only this page needs.
Object.assign(window.LINES, {
  SR: { kind: "fill", code: "SR", color: "#0b6cb4", ja: "埼玉高速鉄道線", en: "Saitama Rapid Railway" }
});

// Display names for the departure-melody files in ../shared/melodies/ (nb- = 南北線, by スイッチ, since March 2015).
window.MELODIES = {
  "nb-ginnoshizuku": "銀のしずく", "nb-tsukanoma": "つかの間の躍動する都会", "nb-mintbell": "ミントベル",
  "nb-sazanami": "さざ波", "nb-pocoapoco": "poco a poco", "nb-ashitahenokaidan": "明日への階段",
  "nb-gogonohitotoki": "午後のひととき", "nb-akaruimizube": "明るい水辺", "nb-sakanoarumachi": "坂のある街",
  "nb-takemeout": "Take Me Out to the Ball Game", "nb-hanasakumanabiya": "花咲く学び舎", "nb-nextstep": "Next Step",
  "nb-bismuth": "ビスマス", "nb-sakuranamiki": "桜並木を望んで", "nb-chizowohirogete": "地図を広げて",
  "nb-chiisanaorgel": "小さなオルゴール", "nb-tokinoshirabe": "時のしらべ", "nb-teaspoon": "ティー・スプーン",
  otonashigawa: "音無川"
};

// `mel` = current melody on the 赤羽岩淵方面 (A線) platform, introduced 10–13 March 2015 (hassya.net, takumick.com).
// `old` = 音無川 (吉村弘), which every Namboku station played before that. The page defaults to whichever is more
// unique on the line (William's rule), so each station's own tune leads and ⇄ 別メロ plays 音無川.
// 目黒方面 (B線) tunes, for reference: 白金台 テラコッタ, 白金高輪 素敵なお店, 麻布十番 カリンの実, 六本木一丁目 陽だまり,
// 溜池山王 天然水, 永田町 希望の夜明け, 四ツ谷 ソフィアの鐘の音, 市ケ谷 オアシス, 飯田橋 水の戯れ, 後楽園 (same),
// 東大前 銀杏の並木道, 本駒込 屋敷のある街, 駒込 ツツジ、咲く, 西ケ原 風のゆくえ, 王子 ノッカー, 王子神谷 いつもの駅で,
// 志茂 月は南に, 赤羽岩淵 リズムガーデン. 目黒 is a Tokyu station and rings Tokyu's departure bell, so it has no melody.
// Announcement for a station = William's 赤羽岩淵方面 recording arriving there ("次は…"); 01 is the opening
// announcement at 目黒. The file is "train announcement/NN - <en>.mp3".
window.STATIONS = [
  { n: 1,  ja: "目黒",         en: "Meguro",            code: ""   , lat: 35.6337, lon: 139.7158, mel: null, tr: ["JY", "I", "MG"] },
  { n: 2,  ja: "白金台",       en: "Shirokanedai",      code: "",    lat: 35.6378, lon: 139.7263, mel: "nb-ginnoshizuku", old: "otonashigawa", tr: ["I"] },
  { n: 3,  ja: "白金高輪",     en: "Shirokane-takanawa", code: "",   lat: 35.6429, lon: 139.7343, mel: "nb-tsukanoma", old: "otonashigawa", tr: ["I"] },
  { n: 4,  ja: "麻布十番",     en: "Azabu-juban",       code: "",    lat: 35.6547, lon: 139.7370, mel: "nb-mintbell", old: "otonashigawa", tr: ["E"] },
  { n: 5,  ja: "六本木一丁目", en: "Roppongi-itchome",  code: "",    lat: 35.6655, lon: 139.7395, mel: "nb-sazanami", old: "otonashigawa", tr: [] },
  { n: 6,  ja: "溜池山王",     en: "Tameike-sanno",     code: "",    lat: 35.6735, lon: 139.7414, mel: "nb-pocoapoco", old: "otonashigawa", tr: ["G", "M", "C"] },
  { n: 7,  ja: "永田町",       en: "Nagatacho",         code: "",    lat: 35.6786, lon: 139.7404, mel: "nb-ashitahenokaidan", old: "otonashigawa", tr: ["Y", "Z", "G", "M"] },
  { n: 8,  ja: "四ツ谷",       en: "Yotsuya", side: "l", code: "",   lat: 35.6855, lon: 139.7299, mel: "nb-gogonohitotoki", old: "otonashigawa", tr: ["JC", "JB", "M"] },
  { n: 9,  ja: "市ケ谷",       en: "Ichigaya",          code: "",    lat: 35.6911, lon: 139.7357, mel: "nb-akaruimizube", old: "otonashigawa", tr: ["JB", "Y", "S"] },
  { n: 10, ja: "飯田橋",       en: "Iidabashi",         code: "",    lat: 35.7021, lon: 139.7450, mel: "nb-sakanoarumachi", old: "otonashigawa", tr: ["JB", "T", "Y", "E"] },
  { n: 11, ja: "後楽園",       en: "Korakuen",          code: "",    lat: 35.7077, lon: 139.7520, mel: "nb-takemeout", old: "otonashigawa", tr: ["M", "I", "E"] },
  { n: 12, ja: "東大前",       en: "Todaimae",          code: "",    lat: 35.7178, lon: 139.7578, mel: "nb-hanasakumanabiya", old: "otonashigawa", tr: [] },
  { n: 13, ja: "本駒込",       en: "Hon-komagome",      code: "",    lat: 35.7245, lon: 139.7537, mel: "nb-nextstep", old: "otonashigawa", tr: [] },
  { n: 14, ja: "駒込",         en: "Komagome",          code: "",    lat: 35.7365, lon: 139.7470, mel: "nb-bismuth", old: "otonashigawa", tr: ["JY"] },
  { n: 15, ja: "西ケ原",       en: "Nishigahara",       code: "",    lat: 35.7461, lon: 139.7421, mel: "nb-sakuranamiki", old: "otonashigawa", tr: [] },
  { n: 16, ja: "王子",         en: "Oji",               code: "",    lat: 35.7536, lon: 139.7375, mel: "nb-chizowohirogete", old: "otonashigawa", tr: ["JK", "SA"] },
  { n: 17, ja: "王子神谷",     en: "Oji-kamiya",        code: "",    lat: 35.7652, lon: 139.7360, mel: "nb-chiisanaorgel", old: "otonashigawa", tr: [] },
  { n: 18, ja: "志茂",         en: "Shimo",             code: "",    lat: 35.7786, lon: 139.7323, mel: "nb-tokinoshirabe", old: "otonashigawa", tr: [] },
  { n: 19, ja: "赤羽岩淵",     en: "Akabane-iwabuchi",  code: "",    lat: 35.7834, lon: 139.7222, mel: "nb-teaspoon", old: "otonashigawa", tr: ["SR"] }
];
