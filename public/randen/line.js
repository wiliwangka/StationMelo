// 嵐電 (京福電気鉄道) 嵐山本線 A1 四条大宮 → A13 嵐山 (7.2 km), plus the 北野線 B1 撮影所前 → B9 北野白梅町 (3.8 km)
// as a branch from A8 帷子ノ辻 (`from: 7`, `pre: "B"`). Coordinates from Wikidata (rounded); announcements in ride order
// (01 四条大宮 … 13 嵐山, 14 撮影所前 … 22 北野白梅町).
window.LINE = {
  code: "A", ja: "嵐電", key: "rdn", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1, // announcements are numbered in ride order
  map: { type: "fit", even: 0.6, H: 620, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 58, hLabel: 80, hGap: 18 }
};

// Display names for melody files in ../shared/melodies/. None yet (no audio on the site for this line), so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, set `mel` and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = ride order (01 四条大宮 … 22 北野白梅町).
window.STATIONS = [
  { pre: "A", n: 1, ann: false,    ja: "四条大宮",               en: "Shijo-Omiya",                     code: "", lat: 35.0034, lon: 135.7484, mel: null, tr: ["HKK"] },
  { pre: "A", n: 2, ann: false,    ja: "西院",                 en: "Sai",                             code: "", lat: 35.0038, lon: 135.7333, mel: null, tr: ["HKK"] },
  { pre: "A", n: 3, ann: false,    ja: "西大路三条",              en: "Nishioji-Sanjo",                  code: "", lat: 35.0081, lon: 135.7321, mel: null, tr: [] },
  { pre: "A", n: 4, ann: false,    ja: "山ノ内",                en: "Yamanouchi",                      code: "", lat: 35.0083, lon: 135.7231, mel: null, tr: [] },
  { pre: "A", n: 5, ann: false,    ja: "嵐電天神川",              en: "Randen-Tenjingawa",               code: "", lat: 35.0103, lon: 135.7150, mel: null, tr: ["KTZ"] },
  { pre: "A", n: 6, ann: false,    ja: "蚕ノ社",                en: "Kaikonoyashiro",                  code: "", lat: 35.0119, lon: 135.7130, mel: null, tr: [] },
  { pre: "A", n: 7, ann: false,    ja: "太秦広隆寺",              en: "Uzumasa-Koryuji",                 code: "", lat: 35.0135, lon: 135.7082, mel: null, tr: [] },
  { pre: "A", n: 8, ann: false,    ja: "帷子ノ辻",               en: "Katabiranotsuji",                 code: "", lat: 35.0151, lon: 135.7002, mel: null, tr: ["RDK"] },
  { pre: "A", n: 9, ann: false,    ja: "有栖川",                en: "Arisugawa",                       code: "", lat: 35.0153, lon: 135.6944, mel: null, tr: [] },
  { pre: "A", n: 10, ann: false,   ja: "車折神社",               en: "Kurumazaki-jinja",                code: "", lat: 35.0168, lon: 135.6891, mel: null, tr: [] },
  { pre: "A", n: 11, ann: false,   ja: "鹿王院",                en: "Rokuoin",                         code: "", lat: 35.0170, lon: 135.6856, mel: null, tr: [] },
  { pre: "A", n: 12, ann: false,   ja: "嵐電嵯峨",               en: "Randen-Saga",                     code: "", lat: 35.0165, lon: 135.6814, mel: null, tr: ["JWE", "SGK"] },
  { pre: "A", n: 13, ann: false,   ja: "嵐山",                 en: "Arashiyama",                      code: "", lat: 35.0152, lon: 135.6777, mel: null, tr: [] },
  { pre: "B", n: 1, ann: false, from: 7, ja: "撮影所前",               en: "Satsueisho-mae",                  code: "", lat: 35.0157, lon: 135.7028, mel: null, tr: [] },
  { pre: "B", n: 2, ann: false,    ja: "常盤",                 en: "Tokiwa",                          code: "", lat: 35.0206, lon: 135.7048, mel: null, tr: [] },
  { pre: "B", n: 3, ann: false,    ja: "鳴滝",                 en: "Narutaki",                        code: "", lat: 35.0236, lon: 135.7058, mel: null, tr: [] },
  { pre: "B", n: 4, ann: false,    ja: "宇多野",                en: "Utano",                           code: "", lat: 35.0272, lon: 135.7097, mel: null, tr: [] },
  { pre: "B", n: 5, ann: false,    ja: "御室仁和寺",              en: "Omuro-Ninnaji",                   code: "", lat: 35.0266, lon: 135.7139, mel: null, tr: [] },
  { pre: "B", n: 6, ann: false,    ja: "妙心寺",                en: "Myoshinji",                       code: "", lat: 35.0266, lon: 135.7185, mel: null, tr: [] },
  { pre: "B", n: 7, ann: false,    ja: "龍安寺",                en: "Ryoanji",                         code: "", lat: 35.0278, lon: 135.7211, mel: null, tr: [] },
  { pre: "B", n: 8, ann: false,    ja: "等持院・立命館大学衣笠キャンパス前",  en: "Tojiin-Ritsumeikan-Kinugasa",     code: "", lat: 35.0279, lon: 135.7240, mel: null, tr: [] },
  { pre: "B", n: 9, ann: false,    ja: "北野白梅町",              en: "Kitano-Hakubaicho",               code: "", lat: 35.0274, lon: 135.7308, mel: null, tr: [] }
];
