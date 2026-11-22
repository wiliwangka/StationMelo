// 南海高野線 NK01 なんば → NK86 極楽橋 (下り order, as the trains run). NK01–NK06 are shared with the 南海本線 tracks
// (今宮戎 and 萩ノ茶屋 have platforms on the 高野線 tracks only); the line itself starts at 汐見橋 (NK06-5, the 汐見橋線
// chip at 岸里玉出) and NK51 帝塚山 is its first own number. 極楽橋 meets the 高野山ケーブル up to 高野山.
// Coordinates from Wikidata (rounded); announcements in ride order (01 なんば … 42 極楽橋).
window.LINE = {
  code: "NK", ja: "南海高野線", key: "nky", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1, // announcements are numbered in ride order
  map: { type: "fit", even: 0.85, H: 1000, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 30 }
};

// Display names for melody files in ../shared/melodies/. None yet (no audio on the site for this line), so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, set `mel` and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = ride order (01 なんば … 42 極楽橋).
window.STATIONS = [
  { n: 1, ann: false,              ja: "なんば",     en: "Namba",                           code: "", lat: 34.6634, lon: 135.5019, mel: null, tr: ["NAN", "OMM", "OMYB", "OMSN", "KNR", "HNB", "JWQ"] },
  { n: 2, ann: false,              ja: "今宮戎",     en: "Imamiyaebisu",                    code: "", lat: 34.6551, lon: 135.5016, mel: null, tr: [] },
  { n: 3, ann: false,              ja: "新今宮",     en: "Shin-Imamiya",                    code: "", lat: 34.6502, lon: 135.5010, mel: null, tr: ["NAN", "JWO", "JWQ", "OMM", "OMSK", "HNK"] },
  { n: 4, ann: false,              ja: "萩ノ茶屋",    en: "Haginochaya",                     code: "", lat: 34.6458, lon: 135.4991, mel: null, tr: [] },
  { n: 5, ann: false,              ja: "天下茶屋",    en: "Tengachaya",                      code: "", lat: 34.6372, lon: 135.4967, mel: null, tr: ["NAN", "OMSK"] },
  { n: 6, ann: false,              ja: "岸里玉出",    en: "Kishinosato-Tamade",              code: "", lat: 34.6292, lon: 135.4946, mel: null, tr: ["NAN", "NKS", "OMYB"] },
  { n: 51, ann: false,             ja: "帝塚山",     en: "Tezukayama",                      code: "", lat: 34.6223, lon: 135.4980, mel: null, tr: [] },
  { n: 52, ann: false,             ja: "住吉東",     en: "Sumiyoshihigashi",                code: "", lat: 34.6129, lon: 135.4970, mel: null, tr: [] },
  { n: 53, ann: false,             ja: "沢ノ町",     en: "Sawanocho",                       code: "", lat: 34.6062, lon: 135.4970, mel: null, tr: [] },
  { n: 54, ann: false,             ja: "我孫子前",    en: "Abikomae",                        code: "", lat: 34.6006, lon: 135.4971, mel: null, tr: [] },
  { n: 55, ann: false,             ja: "浅香山",     en: "Asakayama",                       code: "", lat: 34.5891, lon: 135.4909, mel: null, tr: [] },
  { n: 56, ann: false,             ja: "堺東",      en: "Sakaihigashi",                    code: "", lat: 34.5755, lon: 135.4848, mel: null, tr: [] },
  { n: 57, ann: false,             ja: "三国ヶ丘",    en: "Mikunigaoka",                     code: "", lat: 34.5653, lon: 135.4928, mel: null, tr: ["JWR"] },
  { n: 58, ann: false,             ja: "百舌鳥八幡",   en: "Mozuhachiman",                    code: "", lat: 34.5606, lon: 135.4987, mel: null, tr: [] },
  { n: 59, ann: false,             ja: "中百舌鳥",    en: "Nakamozu",                        code: "", lat: 34.5558, lon: 135.5050, mel: null, tr: ["OMM", "SBK"] },
  { n: 60, ann: false,             ja: "白鷺",      en: "Shirasagi",                       code: "", lat: 34.5503, lon: 135.5133, mel: null, tr: [] },
  { n: 61, ann: false,             ja: "初芝",      en: "Hatsushiba",                      code: "", lat: 34.5425, lon: 135.5265, mel: null, tr: [] },
  { n: 62, ann: false,             ja: "萩原天神",    en: "Hagiharatenjin",                  code: "", lat: 34.5376, lon: 135.5345, mel: null, tr: [] },
  { n: 63, ann: false,             ja: "北野田",     en: "Kitanoda",                        code: "", lat: 34.5230, lon: 135.5432, mel: null, tr: [] },
  { n: 64, ann: false,             ja: "狭山",      en: "Sayama",                          code: "", lat: 34.5163, lon: 135.5485, mel: null, tr: [] },
  { n: 65, ann: false,             ja: "大阪狭山市",   en: "Osakasayamashi",                  code: "", lat: 34.5041, lon: 135.5570, mel: null, tr: [] },
  { n: 66, ann: false,             ja: "金剛",      en: "Kongo",                           code: "", lat: 34.4952, lon: 135.5594, mel: null, tr: [] },
  { n: 67, ann: false,             ja: "滝谷",      en: "Takidani",                        code: "", lat: 34.4792, lon: 135.5620, mel: null, tr: [] },
  { n: 68, ann: false,             ja: "千代田",     en: "Chiyoda",                         code: "", lat: 34.4689, lon: 135.5664, mel: null, tr: [] },
  { n: 69, ann: false,             ja: "河内長野",    en: "Kawachinagano",                   code: "", lat: 34.4511, lon: 135.5731, mel: null, tr: ["KNN"] },
  { n: 70, ann: false,             ja: "三日市町",    en: "Mikkaichicho",                    code: "", lat: 34.4367, lon: 135.5713, mel: null, tr: [] },
  { n: 71, ann: false,             ja: "美加の台",    en: "Mikanodai",                       code: "", lat: 34.4246, lon: 135.5774, mel: null, tr: [] },
  { n: 72, ann: false,             ja: "千早口",     en: "Chihayaguchi",                    code: "", lat: 34.4117, lon: 135.5899, mel: null, tr: [] },
  { n: 73, ann: false,             ja: "天見",      en: "Amami",                           code: "", lat: 34.3968, lon: 135.5954, mel: null, tr: [] },
  { n: 74, ann: false,             ja: "紀見峠",     en: "Kimitoge",                        code: "", lat: 34.3662, lon: 135.6001, mel: null, tr: [] },
  { n: 75, ann: false,             ja: "林間田園都市",  en: "Rinkandenentoshi",                code: "", lat: 34.3558, lon: 135.6034, mel: null, tr: [] },
  { n: 76, ann: false,             ja: "御幸辻",     en: "Miyukitsuji",                     code: "", lat: 34.3377, lon: 135.6021, mel: null, tr: [] },
  { n: 77, ann: false,             ja: "橋本",      en: "Hashimoto",                       code: "", lat: 34.3181, lon: 135.6149, mel: null, tr: ["WKN"] },
  { n: 78, ann: false,             ja: "紀伊清水",    en: "Kii-Shimizu",                     code: "", lat: 34.3073, lon: 135.6043, mel: null, tr: [] },
  { n: 79, ann: false,             ja: "学文路",     en: "Kamuro",                          code: "", lat: 34.2966, lon: 135.5804, mel: null, tr: [] },
  { n: 80, ann: false,             ja: "九度山",     en: "Kudoyama",                        code: "", lat: 34.2881, lon: 135.5645, mel: null, tr: [] },
  { n: 81, ann: false,             ja: "高野下",     en: "Koyashita",                       code: "", lat: 34.2719, lon: 135.5663, mel: null, tr: [] },
  { n: 82, ann: false,             ja: "下古沢",     en: "Shimo-Kosawa",                    code: "", lat: 34.2665, lon: 135.5532, mel: null, tr: [] },
  { n: 83, ann: false,             ja: "上古沢",     en: "Kami-Kosawa",                     code: "", lat: 34.2573, lon: 135.5479, mel: null, tr: [] },
  { n: 84, ann: false,             ja: "紀伊細川",    en: "Kii-Hosokawa",                    code: "", lat: 34.2357, lon: 135.5537, mel: null, tr: [] },
  { n: 85, ann: false,             ja: "紀伊神谷",    en: "Kii-Kamiya",                      code: "", lat: 34.2428, lon: 135.5711, mel: null, tr: [] },
  { n: 86, ann: false,             ja: "極楽橋",     en: "Gokurakubashi",                   code: "", lat: 34.2340, lon: 135.5821, mel: null, tr: ["KYC"] }
];
