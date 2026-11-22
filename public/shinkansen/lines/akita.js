// 秋田新幹線 こまち (東京 → 秋田), 下り order. Read by ../shared/app.js.
// The こまち runs coupled to a はやぶさ on the 東北新幹線 to 盛岡, then on its own over the 田沢湖線 to 大曲
// (where it reverses) and the 奥羽本線 to 秋田. Only the regular こまち stops are listed; a few trains also call
// at 宇都宮, 郡山, 福島, 古川, 一ノ関, 北上 etc. (those are on the 東北新幹線 page).
// Shinkansen stations have no official numbers, so AK01–AK10 are this site's own. Coordinates are approximate.
window.LINE = {
  code: "AK", ja: "秋田新幹線", key: "ak", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.75, H: 860, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80 }
};

// Display names for the departure-melody files in ../shared/melodies/.
// skbell / aobajokoiuta / daijoubu are shared with the 東北新幹線 page (same file names there).
window.MELODIES = {
  skbell: "新幹線 発車ベル", aobajokoiuta: "青葉城恋唄", daijoubu: "ダイジョウブ", obonaibushi: "生保内節",
  oyamabayashi: "飾山囃子", yumenosora: "夢の空", obakobushi: "おばこ節", ashitawakitto: "明日はきっといい日になる"
};

// `mel` = file in ../shared/melodies/ (without .mp3), `old` = the former melody where it differs.
// Melodies (first draft, from atwiki 発車メロディーwiki 田沢湖線, 7-pref.com, trafficnews.jp 2016, mt-station.jp):
// 東京 / 上野 / 大宮 ring the JR East Shinkansen bell; 仙台 plays 青葉城恋唄 (since 2016/7/1); 盛岡 ダイジョウブ;
// 雫石 has no melody listed; 田沢湖 生保内節; 角館 飾山囃子; 大曲 夢の空 since 2017/7/1 (おばこ節 2012–2017);
// 秋田 明日はきっといい日になる.
// Announcements: "train announcement/NN - <en>.mp3" in ride order: 01 = after leaving 東京, NN = arriving at that station.
window.STATIONS = [
  { n: 1,  ja: "東京",   en: "Tokyo",      code: "TYO", lat: 35.6812, lon: 139.7671, side: "l", mel: "skbell",
    tr: ["SKT", "SKH", "SKJ", "SKR", "SKY", "JY", "JK", "JC", "JT", "JO", "JE", "JU", "M", "JJ"] },
  { n: 2,  ja: "上野",   en: "Ueno",       code: "UEN", lat: 35.7138, lon: 139.7773, mel: "skbell",
    tr: ["SKH", "SKJ", "SKR", "SKY", "JY", "JK", "JU", "JJ", "G", "H", "KS"] },
  { n: 3,  ja: "大宮",   en: "Omiya",      code: "OMY", lat: 35.9064, lon: 139.6237, mel: "skbell",
    tr: ["SKH", "SKJ", "SKR", "SKY", "JK", "JU", "JA", "KWG", "JS", "TD", "NS"] },
  { n: 4,  ja: "仙台",   en: "Sendai",     code: "SDI", lat: 38.2601, lon: 140.8822, mel: "aobajokoiuta",
    tr: ["SKH", "JTH", "JSS", "JSZ", "SAL", "SDN", "SDT"] },
  { n: 5,  ja: "盛岡",   en: "Morioka",    code: "MOR", lat: 39.7016, lon: 141.1365, mel: "daijoubu",
    tr: ["SKH", "JTZ", "JTH", "JYM", "IGR"] },
  { n: 6,  ja: "雫石",   en: "Shizukuishi", code: "",   lat: 39.6966, lon: 140.9736, mel: null,
    tr: ["JTZ"] },
  { n: 7,  ja: "田沢湖", en: "Tazawako",   code: "",    lat: 39.7003, lon: 140.7230, mel: "obonaibushi",
    tr: ["JTZ"] },
  { n: 8,  ja: "角館",   en: "Kakunodate", code: "",    lat: 39.5958, lon: 140.5636, mel: "oyamabayashi",
    tr: ["JTZ", "AN"] },
  { n: 9,  ja: "大曲",   en: "Omagari",    code: "",    lat: 39.4533, lon: 140.4847, mel: "yumenosora", old: "obakobushi",
    tr: ["JTZ", "JOU"] },
  { n: 10, ja: "秋田",   en: "Akita",      code: "AKT", lat: 39.7174, lon: 140.1290, mel: "ashitawakitto",
    tr: ["JOU", "JUE", "JOG"] }
];
