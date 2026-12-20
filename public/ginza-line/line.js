// 東京メトロ銀座線, ridden 渋谷方面: G19 浅草 → G01 渋谷 (the direction William recorded). Read by ../shared/app.js.
// Coordinates are approximate. Transfers follow Tokyo Metro's station pages, including the
// out-of-station transfers it lists (永田町, 国会議事堂前, 虎ノ門ヒルズ, 銀座一丁目, 新日本橋, 上野御徒町 etc.).
window.LINE = {
  code: "G", ja: "銀座線", key: "g", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.9, H: 900, padT: 40, padB: 60, padX: 150, hW: 520, hPadX: 50, hLabel: 80, hGap: 30 }
};

// Transfer lines only this page needs.
Object.assign(window.LINES, {
  TBS: { kind: "fill", code: "TS", color: "#0f6cc3", ja: "東武スカイツリーライン", en: "Tōbu Skytree Line" }
});

// Display names for the departure-melody files in ../audio/melodies/ (none recorded yet: see
// /mnt/project-files/ginza-line/ginza-line-audio-checklist.csv for the file names William will supply).
window.MELODIES = {
  andine: "アンディーン", hayase: "早瀬", readytogo: "Ready To Go", concierge: "コンシェルジュ",
  orangepeel: "オレンジピール", tameike: "溜池山王オリジナル", tamaajisai: "玉紫陽花", fastriver: "Fast River",
  ginzakankan: "銀座カンカン娘", setsugekka: "雪月花", oedonihonbashi: "お江戸日本橋", omatsurimambo: "お祭りマンボ",
  suehirocho: "末広町オリジナル", uenohirokoji: "上野広小路オリジナル", sakuradokusho: "さくら（独唱）",
  inaricho: "稲荷町オリジナル", tawaramachi: "田原町オリジナル", hana: "花",
  eientsuzukumichi: "永遠に続く道", yokoso: "ようこそ！", itsukakitto: "いつかきっと", hoshiwosagashite: "星を探して",
  citrus: "シトラスの香り", startline: "スタートライン", mikaniro: "蜜柑色の夢"
};
// Display names for the other melody files cut from William's 東京メトロ 全発車メロディ集 recording (both directions).
Object.assign(window.MELODIES, {
  michiwakokokara: "道はここから", tameikeb: "溜池山王オリジナル", ginzakankana: "銀座カンカン娘 AメロVer.", ginzakankan: "銀座カンカン娘 サビVer.",
  oedonihonbashic: "お江戸日本橋 Ver.C", oedonihonbashid: "お江戸日本橋 Ver.D", oedonihonbashia: "お江戸日本橋 Ver.A",
  oedonihonbashib: "お江戸日本橋 Ver.B", omatsurimamboa: "お祭りマンボ Ver.A", omatsurimambo: "お祭りマンボ Ver.B",
  suehirochob: "末広町オリジナル", uenohirokojib: "上野広小路オリジナル", sakuradokushosabi: "さくら(独唱) サビVer.",
  sakuradokusho: "さくら(独唱) AメロVer.", inarichob: "稲荷町オリジナル", tawaramachib: "田原町オリジナル", hana: "花 歌い出しVer.",
  hanasabi: "花 サビVer."
});


// Melodies (takumick 2020 list; 上野 / 浅草 per Tokyo Metro's 2012 announcement): Tokyo Metro replaced the 営団
// buzzer with station melodies (mostly Switch / スタマック, about 5 s each) between 2012 and 2019. Each Ginza
// station has one tune per direction. `mel` is the 渋谷方面 (A線) one, the direction of the announcements
// (浅草 1番線 for 花); 渋谷 has only 浅草方面 platforms, so it gets アンディーン (2番線). The 浅草方面 (B線) files are in
// ../audio/melodies/ too (keys in the block above). The former melody everywhere is the 営団 buzzer, so no `old`.
// Melodies and announcements are cut from William's recordings (全発車メロディ集 video, 浅草→渋谷 ride video).
// Announcement for a station = 浅草→渋谷 onboard recording arriving there ("次は…"); 浅草 has none of its own
// (its departure announcement is at the start of 18 - Tawaramachi).
// The file is "../audio/announcements/ginza-line/NN - <en>.mp3".
window.STATIONS = [
  { n: 19, ja: "浅草",       en: "Asakusa",         code: "", lat: 35.7115, lon: 139.7976, mel: "hana",           tr: ["A", "TBS"], plats: [{ no: "1", mel: "hana" }, { no: "2", mel: "hanasabi" }] },
  { n: 18, ja: "田原町",     en: "Tawaramachi",     code: "", lat: 35.7099, lon: 139.7905, mel: "tawaramachi",    tr: [], back: "tawaramachib" },
  { n: 17, ja: "稲荷町",     en: "Inaricho",        code: "", lat: 35.7114, lon: 139.7826, mel: "inaricho",       tr: [], back: "inarichob" },
  { n: 16, ja: "上野",       en: "Ueno",            code: "", lat: 35.7114, lon: 139.7766, mel: "sakuradokushosabi",  tr: ["SKH", "SKJ", "SKR", "SKY", "SKA", "JY", "JK", "JU", "JTK", "JJ", "H", "KS"], back: "sakuradokusho" },
  { n: 15, ja: "上野広小路", en: "Ueno-hirokoji",   code: "", lat: 35.7077, lon: 139.7728, mel: "uenohirokoji",              tr: ["E", "H", "JY", "JK"], back: "uenohirokojib" },
  { n: 14, ja: "末広町",     en: "Suehirocho",      code: "", lat: 35.7027, lon: 139.7717, mel: "suehirocho",                tr: [], back: "suehirochob" },
  { n: 13, ja: "神田",       en: "Kanda",           code: "", lat: 35.6936, lon: 139.7710, mel: "omatsurimamboa",             tr: ["JC", "JY", "JK"], back: "omatsurimambo" },
  { n: 12, ja: "三越前",     en: "Mitsukoshimae",   code: "", lat: 35.6870, lon: 139.7735, mel: "oedonihonbashia",            tr: ["Z", "JO"], back: "oedonihonbashib" },
  { n: 11, ja: "日本橋",     en: "Nihombashi",      code: "", lat: 35.6820, lon: 139.7740, mel: "oedonihonbashic",            tr: ["T", "A"], back: "oedonihonbashid" },
  { n: 10, ja: "京橋",       en: "Kyobashi",        code: "", lat: 35.6767, lon: 139.7701, mel: "mikaniro",                tr: [], back: "setsugekka" },
  { n: 9,  ja: "銀座",       en: "Ginza",           code: "", lat: 35.6717, lon: 139.7640, mel: "ginzakankana",               tr: ["M", "H", "Y"], back: "ginzakankan" },
  { n: 8,  ja: "新橋",       en: "Shimbashi",       code: "", lat: 35.6668, lon: 139.7584, mel: "startline",      tr: ["JY", "JK", "JT", "JO", "A", "E", "U"], back: "fastriver" },
  { n: 7,  ja: "虎ノ門",     en: "Toranomon",       code: "", lat: 35.6700, lon: 139.7497, mel: "citrus",     tr: ["H"], back: "tamaajisai" },
  { n: 6,  ja: "溜池山王",   en: "Tameike-sanno",   code: "", side: "t", lat: 35.6736, lon: 139.7414, mel: "tameike",        tr: ["N", "M", "C"], back: "tameikeb" },
  { n: 5,  ja: "赤坂見附",   en: "Akasaka-mitsuke", code: "", lat: 35.6770, lon: 139.7371, mel: "hoshiwosagashite",     tr: ["M", "Y", "Z", "N"], back: "orangepeel" },
  { n: 4,  ja: "青山一丁目", en: "Aoyama-itchome",  code: "", lat: 35.6727, lon: 139.7240, mel: "itsukakitto",      tr: ["Z", "E"], back: "concierge" },
  { n: 3,  ja: "外苑前",     en: "Gaiemmae",        code: "", lat: 35.6705, lon: 139.7177, mel: "yokoso",      tr: [], back: "readytogo" },
  { n: 2,  ja: "表参道",     en: "Omote-sando",     code: "", lat: 35.6652, lon: 139.7123, mel: "eientsuzukumichi",         tr: ["C", "Z"], back: "hayase" },
  { n: 1,  ja: "渋谷",       en: "Shibuya",         code: "", lat: 35.6590, lon: 139.7016, mel: "andine",         tr: ["JY", "JA", "JS", "Z", "F", "TY", "DT", "IN"], plats: [{ no: "2", mel: "andine" }, { no: "1", mel: "michiwakokokara" }] }
];
