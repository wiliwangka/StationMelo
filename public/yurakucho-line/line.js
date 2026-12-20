// 東京メトロ有楽町線, ridden 和光市方面: Y24 新木場 → Y01 和光市 (the direction William recorded). Read by ../shared/app.js.
// Coordinates are approximate. Transfers follow Wikipedia's station table (walking transfers included
// where Tokyo Metro announces them, e.g. 永田町–赤坂見附, 有楽町–日比谷, 銀座一丁目–銀座).
window.LINE = {
  code: "Y", ja: "有楽町線", key: "y", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.9, H: 900, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 44, hLabel: 80, hGap: 30 }
};

// Transfer lines only this page needs (kept here so the shared dictionary stays small).
Object.assign(window.LINES, {
  SY: { kind: "fill", code: "SI", color: "#ef810f", ja: "西武有楽町線", en: "Seibu Yūrakuchō Line" }
});

// Display names for the departure-melody files in ../audio/melodies/. Every Yurakucho melody is an
// original by Switch (株式会社スイッチ; arr. 塩塚博 / 福嶋尚哉 / 谷本貴義), rolled out 2011–2014 to replace
// the 営団ブザー. Keys are prefixed "sw" so they cannot collide with JR files of a similar name.
window.MELODIES = {
  "waninatte": "輪になって",
  "tj-edf4da": "TOAオリジナルチャイム8",
  "tj-075ee1": "TOAオリジナルチャイム7",
  swdenshalight: "電車ライト", swharari: "はらり", swletstrain: "レッツトレイン", swhajimaruyo: "始まるよ",
  swwaninatte: "輪になって", swkoorogi: "こおろぎ", swmoukimasu: "もう来ます", swwakuwaku: "ワクワク電車",
  swoverflow: "オーバーフロー", swcarrot: "キャロット", swstardensha: "スター電車", swsawayaka: "さわやかステーション",
  swyasuminagara: "休みながら", swdenshaestep: "電車へステップ", swbright: "bright", swok: "OK!",
  swmild: "マイルド電車", swtokinospiral: "時のスパイラル", swboken: "冒険電車", swkazaguruma: "かざぐるま",
  swhoshinobutokai: "星の舞踏会", swkazekaoru: "風香る駅", swlovely: "ラブリートレイン", swhoshinoyukue: "星のゆくえ",
  swcommon: "common", swukiuki: "電車でウキウキ", swcutie: "キューティー電車", swkirameki: "きらめき電車",
  swsamurai: "サムライ電車", swpapillon: "パピヨン", swyukigeshiki: "雪景色", swchikatetsugasuki: "地下鉄が好き",
  swissho: "一緒に", swumbrella: "アンブレラ・ワルツ", swhanadokei: "花時計", swrolling: "Rolling",
  swamegaagareba: "雨が上がれば", swmezame: "目覚めの電車", swedonomachi: "江戸の街", swtabinozenjitsu: "旅の前日",
  swtantonton: "たんとんとん", swflowertrain: "フラワートレイン", swskip: "スキップ車両", swkakekomi: "駆け込み禁止",
  swashitawakitto: "明日はきっと", swkiramekuhome: "きらめくホーム"
};
// Display names for the other melody files cut from William's 東京メトロ 全発車メロディ集 recording (both directions).
Object.assign(window.MELODIES, {
  swekistretch: "駅ストレッチ", swmukyu: "無休", swstardensha: "スター車両", swkazewamidorino: "風はみどりの"
});


// `mel` = the 和光市方面 (B線) melody, from William's 全発車メロディ集 recording (the 新木場方面 files are in ../audio/melodies/ too). Tokyo Metro gives each platform its own tune, and no station has a
// current + former pair (all replaced the 営団ブザー), so there is no ⇄ 別メロ here. 和光市方面 melodies (now `mel`): 成増 はらり, 赤塚 始まるよ, 平和台 こおろぎ, 氷川台 ワクワク電車, 小竹向原 キャロット, 千川 さわやかステーション,
// 要町 電車へステップ, 池袋 OK!, 東池袋 時のスパイラル, 護国寺 かざぐるま, 江戸川橋 風香る駅, 飯田橋 星のゆくえ,
// 市ケ谷 電車でウキウキ, 麹町 きらめき電車, 永田町 パピヨン, 桜田門 地下鉄が好き, 有楽町 アンブレラ・ワルツ,
// 銀座一丁目 Rolling, 新富町 目覚めの電車, 月島 旅の前日, 豊洲 風はみどりの (the video's title; older lists say フラワートレイン), 辰巳 駆け込み禁止.
// 和光市 is a Tōbu station (TOA chimes, the 2012 きらめくホーム trial was withdrawn), so it has none.
// 新木場 is the terminus: its only melody, 明日はきっと, is for trains leaving toward 和光市.
// Sources: hassya.net (2015), takumick.com (2020); melodies may have changed since.
// Announcement for a station = William's 新木場→和光市 recording arriving there ("次は…"); 新木場 has none of its own
// (its departure announcement is at the start of 23 - Tatsumi).
// The file is "../audio/announcements/yurakucho-line/NN - <en>.mp3".
window.STATIONS = [
  { n: 24, ja: "新木場",       en: "Shin-Kiba",          code: "", lat: 35.6459, lon: 139.8270, mel: "swashitawakitto", tr: ["JE", "R"] },
  { n: 23, ja: "辰巳",         en: "Tatsumi",            code: "", lat: 35.6456, lon: 139.8107, mel: "swkakekomi", back: "swskip", tr: [] },
  { n: 22, ja: "豊洲",         en: "Toyosu",             code: "", lat: 35.6547, lon: 139.7965, mel: "swkazewamidorino", tr: ["U"] },
  { n: 21, ja: "月島",         en: "Tsukishima",         code: "", lat: 35.6648, lon: 139.7845, mel: "swtabinozenjitsu", back: "swedonomachi", tr: ["E"] },
  { n: 20, ja: "新富町",       en: "Shintomicho",        code: "", lat: 35.6707, lon: 139.7735, mel: "swmezame", back: "swamegaagareba", tr: [] },
  { n: 19, ja: "銀座一丁目",   en: "Ginza-itchome", side: "l", code: "", lat: 35.6745, lon: 139.7671, mel: "swrolling", back: "swhanadokei", tr: ["G", "M", "H"] },
  { n: 18, ja: "有楽町",       en: "Yurakucho", code: "", lat: 35.6749, lon: 139.7633, mel: "swumbrella", back: "swissho", tr: ["JY", "JK", "H", "C", "I"] },
  { n: 17, ja: "桜田門",       en: "Sakuradamon", side: "l", code: "", lat: 35.6774, lon: 139.7516, mel: "swchikatetsugasuki", back: "swyukigeshiki", tr: [] },
  { n: 16, ja: "永田町",       en: "Nagatacho", side: "l", code: "", lat: 35.6786, lon: 139.7400, mel: "swpapillon", back: "swsamurai", tr: ["Z", "N", "G", "M"] },
  { n: 15, ja: "麹町",         en: "Kojimachi", side: "l", code: "", lat: 35.6838, lon: 139.7372, mel: "swkirameki", back: "swcutie", tr: [] },
  { n: 14, ja: "市ケ谷",       en: "Ichigaya", side: "l", code: "", lat: 35.6918, lon: 139.7358, mel: "swukiuki", back: "swcommon", tr: ["JB", "N", "S"] },
  { n: 13, ja: "飯田橋",       en: "Iidabashi",          code: "", lat: 35.7021, lon: 139.7450, mel: "swhoshinoyukue", back: "swlovely", tr: ["JB", "T", "N", "E"] },
  { n: 12, ja: "江戸川橋",     en: "Edogawabashi",       code: "", lat: 35.7097, lon: 139.7336, mel: "swkazekaoru", back: "swhoshinobutokai", tr: [] },
  { n: 11, ja: "護国寺",       en: "Gokokuji",           code: "", lat: 35.7191, lon: 139.7275, mel: "swkazaguruma", back: "swboken", tr: [] },
  { n: 10, ja: "東池袋",       en: "Higashi-Ikebukuro",  code: "", lat: 35.7256, lon: 139.7194, mel: "swtokinospiral", back: "swmild", tr: ["SA"] },
  { n: 9,  ja: "池袋",         en: "Ikebukuro", code: "", lat: 35.7295, lon: 139.7109, mel: "swok", back: "swbright", tr: ["JY", "JA", "JS", "M", "F", "TJ", "SI"] },
  { n: 8,  ja: "要町",         en: "Kanamecho",          code: "", lat: 35.7333, lon: 139.6984, mel: "swdenshaestep", back: "swyasuminagara", tr: ["F"] },
  { n: 7,  ja: "千川",         en: "Senkawa",            code: "", lat: 35.7384, lon: 139.6893, mel: "swsawayaka", back: "swstardensha", tr: ["F"] },
  { n: 6,  ja: "小竹向原",     en: "Kotake-Mukaihara",   code: "", lat: 35.7433, lon: 139.6799, mel: "swcarrot", back: "swoverflow", plats: [{ no: "3", dir: 1, mel: "swcarrot" }, { no: "4", dir: 1, mel: "swmukyu" }, { no: "1", dir: -1, mel: "swoverflow" }, { no: "2", dir: -1, mel: "swekistretch" }], tr: ["F", "SY"] },
  { n: 5,  ja: "氷川台",       en: "Hikawadai",          code: "", lat: 35.7496, lon: 139.6655, mel: "swwakuwaku", back: "swmoukimasu", tr: ["F"] },
  { n: 4,  ja: "平和台",       en: "Heiwadai",           code: "", lat: 35.7578, lon: 139.6541, mel: "swkoorogi", back: "waninatte", tr: ["F"] },
  { n: 3,  ja: "地下鉄赤塚",   en: "Chikatetsu-Akatsuka", code: "", lat: 35.7699, lon: 139.6443, mel: "swhajimaruyo", back: "swletstrain", tr: ["F", "TJ"] },
  { n: 2,  ja: "地下鉄成増",   en: "Chikatetsu-Narimasu", code: "", lat: 35.7765, lon: 139.6315, mel: "swharari", back: "swdenshalight", tr: ["F", "TJ"] },
  { n: 1,  ja: "和光市",   en: "Wakoshi",            code: "", lat: 35.7880, lon: 139.6127, mel: "tj-edf4da", back: "tj-075ee1", tr: ["F", "TJ"], thru: ["TJ"] }
];
