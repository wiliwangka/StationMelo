// 都営三田線 (I01 目黒 → I27 西高島平), 西高島平方面 order. Read by ../shared/app.js.
// Coordinates are approximate. Transfers follow Wikipedia's station table (out-of-station walks included:
// 三田 ↔ JR 田町, 日比谷 ↔ 有楽町, 大手町 ↔ 東京, 春日 ↔ 後楽園, 西巣鴨 ↔ 都電 新庚申塚, 新板橋 ↔ JR 板橋).
window.LINE = {
  code: "I", ja: "都営三田線", key: "mita", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.85, H: 900, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 40, hLabel: 80, hGap: 30 }
};

// Display names for the departure-melody files in ../audio/melodies/.
window.MELODIES = {
  "mita-9ce874": "音無川の流れ B",
  "mita-5b76c1": "音無川の流れ A",
  "mita-435ca7": "メロディー",
  "mita-d3b418": "素直な心",
  mitaf04: "アイリス（仮想）",
  mitaf05: "ローズゼラニウム（仮想）",
  mitaf06: "立版古（仮想）",
  mitaf07: "ビル群の日の出（仮想）",
  mitaf08: "有楽町で逢いましょう verA（仮想）",
  mitaf09: "丸ノ内サディスティック verA（仮想）",
  mitaf10: "ステンドグラス（仮想）",
  mitaf11: "すいすい（仮想）",
  mitaf12: "紺碧光輝（仮想）",
  mitaf13: "専門性（仮想）",
  mitaf14: "葛根（仮想）",
  mitaf15: "またね!（仮想）",
  mitaf16: "ラッキーセブン（仮想）",
  mitaf17: "群青列車（仮想）",
  mitaf18: "consultation（仮想）",
  mitaf19: "上履き（仮想）",
  mitaf20: "次の街へ（仮想）",
  mitaf21: "商店街の時計台（仮想）",
  mitaf22: "sky（仮想）",
  mitaf23: "優しいウソ（仮想）",
  mitaf24: "帰郷（仮想）",
  mitaf25: "春愁秋思（仮想）",
  mitaf26: "坂をのぼれば（仮想）",
  mitaf27: "夕堤の涼風（仮想）",
  otonashigawa: "音無川の流れ", sunaonakokoro: "素直な心", toeimelody: "メロディー（都営）",
  "nb-ginnoshizuku": "銀のしずく",
  "nb-terracotta": "テラコッタ",
  "nb-tsukanoma": "つかの間の",
  "nb-sutekinaomise": "素敵なお店",
};

// `mel` = file in ../audio/melodies/ (without .mp3), or null while we don't have the recording yet.
// What the stations play (researched Nov 2026, see the PR and the audio checklist CSV):
// - 三田 → 西高島平 (24 stations, managed by Toei): until Feb 2023 every station played 「音無川の流れ」
//   (吉村弘, the old Namboku sign). Between 2023-02-04 (新高島平 first) and the 2023-03-18 timetable change they
//   all switched to Toei's common sign tunes 「素直な心」 and 「メロディー」 (itabashi-times / news-trains), one
//   tune per direction, shared with the other Toei pages (sunaonakokoro.mp3, toeimelody.mp3).
//   Since Dec 2026 the stations play William's own 三田線 recordings of the real tunes: ▶ (西高島平方面)
//   「メロディー」 (mita-435ca7), ◀ (目黒方面) 「素直な心」 (mita-d3b418); 西高島平 (terminus) only 「素直な心」.
//   ⇄ 別メロ plays the generation before: 「音無川の流れ」, William's A (西高島平方面) / B (目黒方面) recordings.
//   William's 仮想発車メロディ (IMAGINARY fan-made tunes, mitaf04–27) are no longer played: ⇄ is current vs former only.
//   I04 mitaf04: アイリス (作曲 朝の霧雨)
//   I05 mitaf05: ローズゼラニウム (作曲 たくにゃん)
//   I06 mitaf06: 立版古 (作曲 なお)
//   I07 mitaf07: ビル群の日の出 (作曲 たんとん豊洲)
//   I08 mitaf08: 有楽町で逢いましょう verA (作曲 編曲 なお)
//   I09 mitaf09: 丸ノ内サディスティック verA (作曲 編曲 朝の霧雨)
//   I10 mitaf10: ステンドグラス (作曲 たくにゃん)
//   I11 mitaf11: すいすい (作曲 なお)
//   I12 mitaf12: 紺碧光輝 (作曲 Cielo-H)
//   I13 mitaf13: 専門性 (作曲 朝の霧雨)
//   I14 mitaf14: 葛根 (作曲 朝の霧雨)
//   I15 mitaf15: またね! (作曲 ももやま)
//   I16 mitaf16: ラッキーセブン (作曲 ぴよちゃん)
//   I17 mitaf17: 群青列車 (作曲 国際クレイジー)
//   I18 mitaf18: consultation (作曲 朝の霧雨)
//   I19 mitaf19: 上履き (作曲 ももやま)
//   I20 mitaf20: 次の街へ (作曲 なお)
//   I21 mitaf21: 商店街の時計台 (作曲 たんとん豊洲)
//   I22 mitaf22: sky (作曲 音鉄国際クルーズターミナル)
//   I23 mitaf23: 優しいウソ (作曲 たんとん豊洲)
//   I24 mitaf24: 帰郷 (作曲 国際クレイジー)
//   I25 mitaf25: 春愁秋思 (作曲 たくにゃん)
//   I26 mitaf26: 坂をのぼれば (作曲 ぴよちゃん)
//   I27 mitaf27: 夕堤の涼風 (作曲 たんとん豊洲)
// - 目黒 (Tokyu): no melody, Tokyu departure bell.
// - 白金台 / 白金高輪 (Tokyo Metro): Namboku-style station melodies by スイッチ. 白金台 「銀のしずく」 / 「テラコッタ」;
//   白金高輪 Mita platforms 「つかの間の躍動する都会」 / 「素敵なお店」 (takumick 2019).
// The announcement file is "../audio/announcements/mita-line/NN - <en>.mp3": the approach to station NN from the one before
// (目黒 has none, as the ride starts there).
window.STATIONS = [
  { n: 1,  ja: "目黒",         en: "Meguro", side: "r",                code: "",    lat: 35.6337, lon: 139.7158, mel: null, tr: ["JY", "N", "MG"], thru: ["MG"] },
  { n: 2,  ja: "白金台",       en: "Shirokanedai", side: "t",          code: "",    lat: 35.6378, lon: 139.7262, mel: "nb-ginnoshizuku", back: "nb-terracotta", tr: ["N"] },
  { n: 3,  ja: "白金高輪",     en: "Shirokane-takanawa", side: "b",    code: "",    lat: 35.6428, lon: 139.7343, mel: "nb-tsukanoma", back: "nb-sutekinaomise", tr: ["N"] },
  { n: 4,  ja: "三田",         en: "Mita", side: "l",                  code: "",    lat: 35.6485, lon: 139.7466, mel: "mita-435ca7", back: "mita-d3b418", old: "mita-5b76c1", oldBack: "mita-9ce874", tr: ["A", "JY", "JK"] },
  { n: 5,  ja: "芝公園",       en: "Shibakoen", side: "l",             code: "",    lat: 35.6545, lon: 139.7495, mel: "mita-435ca7", back: "mita-d3b418", old: "mita-5b76c1", oldBack: "mita-9ce874", tr: [] },
  { n: 6,  ja: "御成門",       en: "Onarimon",              code: "",    lat: 35.6610, lon: 139.7514, mel: "mita-435ca7", back: "mita-d3b418", old: "mita-5b76c1", oldBack: "mita-9ce874", tr: [] },
  { n: 7,  ja: "内幸町",       en: "Uchisaiwaicho",         code: "",    lat: 35.6698, lon: 139.7555, mel: "mita-435ca7", back: "mita-d3b418", old: "mita-5b76c1", oldBack: "mita-9ce874", tr: [] },
  { n: 8,  ja: "日比谷",       en: "Hibiya",                code: "",    lat: 35.6753, lon: 139.7598, mel: "mita-435ca7", back: "mita-d3b418", old: "mita-5b76c1", oldBack: "mita-9ce874", tr: ["H", "C", "Y", "JY", "JK"] },
  { n: 9,  ja: "大手町",       en: "Otemachi",              code: "",    lat: 35.6862, lon: 139.7633, mel: "mita-435ca7", back: "mita-d3b418", old: "mita-5b76c1", oldBack: "mita-9ce874", tr: ["SKT", "SKH", "SKJ", "SKR", "SKY", "SKA", "M", "T", "C", "Z", "JY", "JK", "JC", "JT", "JO"] },
  { n: 10, ja: "神保町",       en: "Jimbocho",              code: "",    lat: 35.6959, lon: 139.7578, mel: "mita-435ca7", back: "mita-d3b418", old: "mita-5b76c1", oldBack: "mita-9ce874", tr: ["Z", "S"] },
  { n: 11, ja: "水道橋",       en: "Suidobashi",            code: "",    lat: 35.7036, lon: 139.7525, mel: "mita-435ca7", back: "mita-d3b418", old: "mita-5b76c1", oldBack: "mita-9ce874", tr: ["JB"] },
  { n: 12, ja: "春日",         en: "Kasuga",                code: "",    lat: 35.7093, lon: 139.7533, mel: "mita-435ca7", back: "mita-d3b418", old: "mita-5b76c1", oldBack: "mita-9ce874", tr: ["E", "M", "N"] },
  { n: 13, ja: "白山",         en: "Hakusan",               code: "",    lat: 35.7212, lon: 139.7520, mel: "mita-435ca7", back: "mita-d3b418", old: "mita-5b76c1", oldBack: "mita-9ce874", tr: [] },
  { n: 14, ja: "千石",         en: "Sengoku",               code: "",    lat: 35.7275, lon: 139.7448, mel: "mita-435ca7", back: "mita-d3b418", old: "mita-5b76c1", oldBack: "mita-9ce874", tr: [] },
  { n: 15, ja: "巣鴨",         en: "Sugamo",                code: "",    lat: 35.7334, lon: 139.7392, mel: "mita-435ca7", back: "mita-d3b418", old: "mita-5b76c1", oldBack: "mita-9ce874", tr: ["JY"] },
  { n: 16, ja: "西巣鴨",       en: "Nishi-sugamo",          code: "",    lat: 35.7437, lon: 139.7287, mel: "mita-435ca7", back: "mita-d3b418", old: "mita-5b76c1", oldBack: "mita-9ce874", tr: ["SA"] },
  { n: 17, ja: "新板橋",       en: "Shin-itabashi",         code: "",    lat: 35.7457, lon: 139.7198, mel: "mita-435ca7", back: "mita-d3b418", old: "mita-5b76c1", oldBack: "mita-9ce874", tr: ["JA"] },
  { n: 18, ja: "板橋区役所前", en: "Itabashi-kuyakushomae", code: "",    lat: 35.7512, lon: 139.7092, mel: "mita-435ca7", back: "mita-d3b418", old: "mita-5b76c1", oldBack: "mita-9ce874", tr: [] },
  { n: 19, ja: "板橋本町",     en: "Itabashi-honcho",       code: "",    lat: 35.7650, lon: 139.7050, mel: "mita-435ca7", back: "mita-d3b418", old: "mita-5b76c1", oldBack: "mita-9ce874", tr: [] },
  { n: 20, ja: "本蓮沼",       en: "Motohasunuma",          code: "",    lat: 35.7685, lon: 139.7022, mel: "mita-435ca7", back: "mita-d3b418", old: "mita-5b76c1", oldBack: "mita-9ce874", tr: [] },
  { n: 21, ja: "志村坂上",     en: "Shimura-sakaue",        code: "",    lat: 35.7758, lon: 139.6953, mel: "mita-435ca7", back: "mita-d3b418", old: "mita-5b76c1", oldBack: "mita-9ce874", tr: [] },
  { n: 22, ja: "志村三丁目",   en: "Shimura-sanchome",      code: "",    lat: 35.7774, lon: 139.6860, mel: "mita-435ca7", back: "mita-d3b418", old: "mita-5b76c1", oldBack: "mita-9ce874", tr: [] },
  { n: 23, ja: "蓮根",         en: "Hasune",                code: "",    lat: 35.7836, lon: 139.6788, mel: "mita-435ca7", back: "mita-d3b418", old: "mita-5b76c1", oldBack: "mita-9ce874", tr: [] },
  { n: 24, ja: "西台",         en: "Nishidai", side: "l",              code: "",    lat: 35.7868, lon: 139.6740, mel: "mita-435ca7", back: "mita-d3b418", old: "mita-5b76c1", oldBack: "mita-9ce874", tr: [] },
  { n: 25, ja: "高島平",       en: "Takashimadaira", side: "b",        code: "",    lat: 35.7891, lon: 139.6612, mel: "mita-435ca7", back: "mita-d3b418", old: "mita-5b76c1", oldBack: "mita-9ce874", tr: [] },
  { n: 26, ja: "新高島平",     en: "Shin-takashimadaira", side: "t",   code: "",    lat: 35.7893, lon: 139.6542, mel: "mita-435ca7", back: "mita-d3b418", old: "mita-5b76c1", oldBack: "mita-9ce874", tr: [] },
  { n: 27, ja: "西高島平",     en: "Nishi-takashimadaira", side: "b",  code: "",    lat: 35.7896, lon: 139.6457, mel: "mita-d3b418", old: "mita-9ce874", tr: [] }
];
