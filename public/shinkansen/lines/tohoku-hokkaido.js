// 東北新幹線 + 北海道新幹線 (東京 → 新青森 → 新函館北斗), one through page in 下り order. Read by ../shared/app.js.
// Coordinates are approximate. Shinkansen stations have no official numbers, so the page counts 01–26 (code "SH")
// and the three-letter station codes are our own. Transfers are a first draft: please check.
window.LINE = {
  code: "SH", ja: "東北・北海道新幹線", key: "skh", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.75, H: 1000, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 40, hLabel: 80, hGap: 34 }
};

// Display names for the departure-melody files in ../shared/melodies/.
window.MELODIES = {
  skbell: "新幹線発車ベル", kiseki: "キセキ", eikanwakiminikagayaku: "栄冠は君に輝く", aobajokoiuta: "青葉城恋唄",
  watercrown: "Water Crown", yuguredoki: "夕暮れ時はさびしそう", kazetotomoni: "風と共に", daijoubu: "ダイジョウブ",
  hachinohekouta: "八戸小唄", nebutabayashi: "ねぶた囃子"
};

// `mel` = file in ../shared/melodies/ (without .mp3), `old` = the former melody where it differs; the page plays the
// more unique of the two (William's rule), so 盛岡 defaults to ダイジョウブ over the generic 風と共に.
// Melodies: takumick.com/tohokusinkansen-melody (2020) plus JR East press releases (八戸小唄 2022, ダイジョウブ 2019).
// 東京–新白河, 白石蔵王 and 古川 use the plain Shinkansen bell. The Hokkaido Shinkansen stations (奥津軽いまべつ,
// 木古内, 新函館北斗) have no melody yet: we couldn't confirm what plays there.
// Announcements: "train announcement/NN - <en>.mp3", numbered 下り (01 = the opening announcement leaving Tokyo).
window.STATIONS = [
  { n: 1,  ja: "東京",         en: "Tokyo",            code: "TYO", lat: 35.6812, lon: 139.7671, side: "l", mel: "skbell",  tr: ["SKT", "SKY", "SKA", "SKJ", "SKR", "JY", "JK", "JC", "JT", "JO", "JE", "M", "JU", "JJ"] },
  { n: 2,  ja: "上野",         en: "Ueno",             code: "UEN", lat: 35.7138, lon: 139.7773, mel: "skbell",            tr: ["SKY", "SKA", "SKJ", "SKR", "JY", "JK", "JU", "JJ", "G", "H", "KS"] },
  { n: 3,  ja: "大宮",         en: "Omiya",            code: "OMY", lat: 35.9063, lon: 139.6238, mel: "skbell",            tr: ["SKY", "SKA", "SKJ", "SKR", "JK", "JU", "JA", "KWG", "JS", "TD", "NS"] },
  { n: 4,  ja: "小山",         en: "Oyama",            code: "OYM", lat: 36.3132, lon: 139.8063, mel: "skbell",            tr: ["JU", "MTL", "RML"] },
  { n: 5,  ja: "宇都宮",       en: "Utsunomiya",       code: "UTM", lat: 36.5590, lon: 139.8984, mel: "skbell",            tr: ["SKY", "JU", "NKL", "ULR"] },
  { n: 6,  ja: "那須塩原",     en: "Nasushiobara",     code: "NSH", lat: 36.9311, lon: 140.0204, mel: "skbell",            tr: ["THL"] },
  { n: 7,  ja: "新白河",       en: "Shin-Shirakawa",   code: "SSK", lat: 37.1233, lon: 140.1883, mel: "skbell",            tr: ["THL"] },
  { n: 8,  ja: "郡山",         en: "Koriyama",         code: "KRY", lat: 37.3983, lon: 140.3887, mel: "kiseki",            tr: ["SKY", "THL", "BWL", "BEL", "SUL"] },
  { n: 9,  ja: "福島",         en: "Fukushima",        code: "FKS", lat: 37.7542, lon: 140.4596, mel: "eikanwakiminikagayaku", tr: ["SKY", "THL", "OUL", "AB", "FKE"] },
  { n: 10, ja: "白石蔵王",     en: "Shiroishi-Zao",    code: "SRZ", lat: 37.9961, lon: 140.6346, mel: "skbell",            tr: [] },
  { n: 11, ja: "仙台",         en: "Sendai",           code: "SND", lat: 38.2601, lon: 140.8822, mel: "aobajokoiuta",      tr: ["SKA", "THL", "JJ", "SSL", "SZL", "SAA", "SDN", "SDT"] },
  { n: 12, ja: "古川",         en: "Furukawa",         code: "FRK", lat: 38.5713, lon: 140.9681, mel: "skbell",            tr: ["RTL"] },
  { n: 13, ja: "くりこま高原", en: "Kurikoma-Kogen",   code: "KKG", lat: 38.7488, lon: 141.0712, mel: "watercrown",        tr: [] },
  { n: 14, ja: "一ノ関",       en: "Ichinoseki",       code: "ICS", lat: 38.9258, lon: 141.1352, mel: "yuguredoki",        tr: ["THL", "OFL"] },
  { n: 15, ja: "水沢江刺",     en: "Mizusawa-Esashi",  code: "MZE", lat: 39.1440, lon: 141.1871, mel: "kazetotomoni",      tr: [] },
  { n: 16, ja: "北上",         en: "Kitakami",         code: "KTK", lat: 39.2869, lon: 141.1214, mel: "kazetotomoni",      tr: ["THL", "KTL"] },
  { n: 17, ja: "新花巻",       en: "Shin-Hanamaki",    code: "SHM", lat: 39.4093, lon: 141.1737, mel: "kazetotomoni",      tr: ["KML"] },
  { n: 18, ja: "盛岡",         en: "Morioka",          code: "MOR", lat: 39.7016, lon: 141.1365, mel: "kazetotomoni", old: "daijoubu", tr: ["SKA", "THL", "YDL", "IGR"] },
  { n: 19, ja: "いわて沼宮内", en: "Iwate-Numakunai",  code: "INM", lat: 39.9634, lon: 141.2181, mel: "kazetotomoni",      tr: ["IGR"] },
  { n: 20, ja: "二戸",         en: "Ninohe",           code: "NHE", lat: 40.2610, lon: 141.2930, mel: "kazetotomoni",      tr: ["IGR"] },
  { n: 21, ja: "八戸",         en: "Hachinohe",        code: "HCN", lat: 40.5092, lon: 141.4313, mel: "hachinohekouta", old: "kazetotomoni", tr: ["HNL", "AOI"] },
  { n: 22, ja: "七戸十和田",   en: "Shichinohe-Towada", code: "SNT", lat: 40.7202, lon: 141.1530, side: "l", mel: "kazetotomoni",     tr: [] },
  { n: 23, ja: "新青森",       en: "Shin-Aomori",      code: "SAO", lat: 40.8279, lon: 140.6936, mel: "nebutabayashi",     tr: ["OUL"] },
  { n: 24, ja: "奥津軽いまべつ", en: "Okutsugaru-Imabetsu", code: "OIM", lat: 41.1446, lon: 140.5150, mel: null,          tr: ["TGL"] },
  { n: 25, ja: "木古内",       en: "Kikonai",          code: "KKN", lat: 41.6782, lon: 140.4339, mel: null,                tr: ["DIR"] },
  { n: 26, ja: "新函館北斗",   en: "Shin-Hakodate-Hokuto", code: "SHH", lat: 41.9047, lon: 140.6487, side: "l", mel: null,  tr: ["HKL"] }
];
