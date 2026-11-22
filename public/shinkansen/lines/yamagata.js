// 山形新幹線 つばさ (東京 → 新庄), 下り order: every station a つばさ can stop at. Read by ../shared/app.js.
// 東京–福島 runs on the 東北新幹線 tracks, 福島–新庄 on the 奥羽本線 (山形線) as a "mini-Shinkansen".
// Coordinates are approximate. There are no official station numbers, so `n` is the stop order.
window.LINE = {
  code: "YS", ja: "山形新幹線", key: "skyamagata", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.6, H: 1000, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 40, hLabel: 80, hGap: 30 }
};

// Display names for the departure-melody files in ../shared/melodies/.
// skbell / kiseki / eikanwakiminikagayaku are shared with the 東北・北海道新幹線 page.
window.MELODIES = {
  skbell: "新幹線発車ベル", kiseki: "キセキ", eikanwakiminikagayaku: "栄冠は君に輝く", hanagasaondo: "花笠音頭"
};

// `mel` = file in ../shared/melodies/ (without .mp3), null where we have no melody yet.
// Melodies: kaigansansei.sub.jp (山形線 pages) says only 福島, 山形 and 新庄 play a departure melody on this route;
// the other 山形線 stations use a plain 発車ベル (or none). 新庄's melody name is still to be confirmed.
// Announcements: "train announcement/NN - <en>.mp3", numbered 下り by `n` (01 = Tokyo … 16 = Shinjo).
window.STATIONS = [
  { n: 1,  ja: "東京",           en: "Tokyo",           code: "TYO", lat: 35.6812, lon: 139.7671, side: "l", mel: "skbell",                tr: ["SKH", "SKT", "SKJ", "SKR", "SKA", "JY", "JK", "JC", "JT", "JO", "JE", "JU", "M", "JJ"] },
  { n: 2,  ja: "上野",           en: "Ueno",            code: "UEN", lat: 35.7138, lon: 139.7773, mel: "skbell",                tr: ["SKH", "SKJ", "SKR", "SKA", "JY", "JK", "JU", "JJ", "G", "H", "KS"] },
  { n: 3,  ja: "大宮",           en: "Omiya",           code: "OMY", lat: 35.9063, lon: 139.6237, side: "l", mel: "skbell",                tr: ["SKH", "SKJ", "SKR", "SKA", "JK", "JU", "JA", "KWG", "JS", "TD", "NS"] },
  { n: 4,  ja: "宇都宮",         en: "Utsunomiya",      code: "UTM", lat: 36.5590, lon: 139.8986, mel: "skbell",                tr: ["SKH", "JU", "NKL", "ULR"] },
  { n: 5,  ja: "郡山",           en: "Koriyama",        code: "KYM", lat: 37.3983, lon: 140.3887, mel: "kiseki",                tr: ["SKH", "THL", "BWL", "BEL", "SUL"] },
  { n: 6,  ja: "福島",           en: "Fukushima",       code: "FKS", lat: 37.7543, lon: 140.4597, mel: "eikanwakiminikagayaku", tr: ["SKH", "THL", "AB", "FKE"] },
  { n: 7,  ja: "米沢",           en: "Yonezawa",        code: "YZW", lat: 37.9123, lon: 140.1328, side: "l", mel: null,                    tr: ["YSK"] },
  { n: 8,  ja: "高畠",           en: "Takahata",        code: "",    lat: 37.9973, lon: 140.1683, mel: null,                    tr: [] },
  { n: 9,  ja: "赤湯",           en: "Akayu",           code: "",    lat: 38.0471, lon: 140.1431, side: "l", mel: null,                    tr: ["FNL"] },
  { n: 10, ja: "かみのやま温泉", en: "Kaminoyama-Onsen", code: "",   lat: 38.1563, lon: 140.2726, mel: null,                    tr: [] },
  { n: 11, ja: "山形",           en: "Yamagata",        code: "YGT", lat: 38.2489, lon: 140.3275, mel: "hanagasaondo",          tr: ["SZL", "ATR"] },
  { n: 12, ja: "天童",           en: "Tendo",           code: "",    lat: 38.3570, lon: 140.3770, mel: null,                    tr: [] },
  { n: 13, ja: "さくらんぼ東根", en: "Sakurambo-Higashine", code: "", lat: 38.4302, lon: 140.3966, mel: null,                   tr: [] },
  { n: 14, ja: "村山",           en: "Murayama",        code: "",    lat: 38.4851, lon: 140.3800, side: "l", mel: null,                    tr: [] },
  { n: 15, ja: "大石田",         en: "Oishida",         code: "",    lat: 38.5918, lon: 140.3729, mel: null,                    tr: [] },
  { n: 16, ja: "新庄",           en: "Shinjo",          code: "SNJ", lat: 38.7603, lon: 140.3080, mel: null,                    tr: ["OUL", "RTL", "RUW"] }
];
