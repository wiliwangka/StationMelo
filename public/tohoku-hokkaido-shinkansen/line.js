// 東北新幹線 + 北海道新幹線 (東京 → 新青森 → 新函館北斗), one through page in 下り order. Read by ../shared/app.js.
// Coordinates are approximate. Shinkansen stations have no official numbers, so the page counts 01–26 (code "SH")
// and the three-letter station codes are our own. Transfers are a first draft: please check.
window.LINE = {
  code: "SH", ja: "東北・北海道新幹線", key: "skh", loop: false, done: "全駅！", melTags: ["", ""],
  map: { type: "fit", even: 0.75, H: 1000, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 40, hLabel: 80, hGap: 34 }
};

// Display names for the departure-melody files in ../shared/melodies/.
window.MELODIES = {
  rombellhigh: "ROMベル 高音", rombelllow: "ROMベル 低音", uenobell: "上野ベル",
  ikst101xx: "JRE-IKST-101-XX", ikst10101: "JRE-IKST-101-01", ikst10102: "JRE-IKST-101-02",
  ikst10101low: "JRE-IKST-101-01 微低音", ikst10102low: "JRE-IKST-101-02 微低音",
  kiseki: "キセキ", eikanwakiminikagayaku: "栄冠は君に輝く",
  shiroishishiminka: "白石市民歌", shiroishiondo: "白石音頭", aobajokoiuta: "青葉城恋唄",
  yuguredoki: "夕暮れ時はさびしそう", kimiwatennenshoku: "君は天然色 Aメロ・イントロ", kimiwatennenshokusabi: "君は天然色 サビ",
  hoshimeguri: "星めぐりの歌 (下り)", hoshimeguriup: "星めぐりの歌 (上り)",
  daijoubuguitar: "ダイジョウブ ギター", daijoubupiano: "ダイジョウブ ピアノ・ヴァイオリン",
  hachinohekouta: "八戸小唄 三味線調", hachinohekoutasynth: "八戸小唄 シンセサイザー調",
  nebutabayashi: "ねぶた囃子", hokkaidobell: "北海道新幹線 発車ベル"
};

// The 2026 departure sounds. `mel` = file in ../shared/melodies/ (without .mp3). Stations with two sounds (one per
// platform or direction) put the second in `old`, and the ⇄ 別メロ button plays it; LINE.melTags is blank because
// these are alternatives, not current / former. 新花巻 plays one tune per direction, so its 上り version is `back`.
// Most stations use the JR East standard melody JRE-IKST-101; 東京 and 古川 the ROM bell; the three Hokkaido
// stations share the Hokkaido Shinkansen bell.
// Announcements: "train announcement/NN - <en>.mp3", the onboard arrival announcement for each station (下り).
window.STATIONS = [
  { n: 1,  ja: "東京",         en: "Tokyo",            code: "TYO", lat: 35.6812, lon: 139.7671, side: "l", mel: "rombellhigh", old: "rombelllow",  tr: ["SKT", "SKY", "SKA", "SKJ", "SKR", "JY", "JK", "JC", "JT", "JO", "JE", "M", "JU", "JJ"] },
  { n: 2,  ja: "上野",         en: "Ueno",             code: "UEN", lat: 35.7138, lon: 139.7773, mel: "uenobell",            tr: ["SKY", "SKA", "SKJ", "SKR", "JY", "JK", "JU", "JJ", "G", "H", "KS"] },
  { n: 3,  ja: "大宮",         en: "Omiya",            code: "OMY", lat: 35.9063, lon: 139.6238, mel: "ikst101xx",            tr: ["SKY", "SKA", "SKJ", "SKR", "JK", "JU", "JA", "KWG", "JS", "TD", "NS"] },
  { n: 4,  ja: "小山",         en: "Oyama",            code: "OYM", lat: 36.3132, lon: 139.8063, mel: "ikst10101", old: "ikst10102",            tr: ["JU", "MTL", "RML"] },
  { n: 5,  ja: "宇都宮",       en: "Utsunomiya",       code: "UTM", lat: 36.5590, lon: 139.8984, mel: "ikst10101", old: "ikst10102",            tr: ["SKY", "JU", "NKL", "ULR"] },
  { n: 6,  ja: "那須塩原",     en: "Nasushiobara",     code: "NSH", lat: 36.9311, lon: 140.0204, mel: "ikst10101low", old: "ikst10102low",            tr: ["THL"] },
  { n: 7,  ja: "新白河",       en: "Shin-Shirakawa",   code: "SSK", lat: 37.1233, lon: 140.1883, mel: "ikst10101low", old: "ikst10102low",            tr: ["THL"] },
  { n: 8,  ja: "郡山",         en: "Koriyama",         code: "KRY", lat: 37.3983, lon: 140.3887, mel: "kiseki",            tr: ["SKY", "THL", "BWL", "BEL", "SUL"] },
  { n: 9,  ja: "福島",         en: "Fukushima",        code: "FKS", lat: 37.7542, lon: 140.4596, mel: "eikanwakiminikagayaku", tr: ["SKY", "THL", "OUL", "AB", "FKE"] },
  { n: 10, ja: "白石蔵王",     en: "Shiroishi-Zao",    code: "SRZ", lat: 37.9961, lon: 140.6346, mel: "shiroishishiminka", old: "shiroishiondo",            tr: [] },
  { n: 11, ja: "仙台",         en: "Sendai",           code: "SND", lat: 38.2601, lon: 140.8822, mel: "aobajokoiuta",      tr: ["SKA", "THL", "JJ", "SSL", "SZL", "SAA", "SDN", "SDT"] },
  { n: 12, ja: "古川",         en: "Furukawa",         code: "FRK", lat: 38.5713, lon: 140.9681, mel: "rombellhigh", old: "rombelllow",            tr: ["RTL"] },
  { n: 13, ja: "くりこま高原", en: "Kurikoma-Kogen",   code: "KKG", lat: 38.7488, lon: 141.0712, mel: "ikst10101", old: "ikst10102",        tr: [] },
  { n: 14, ja: "一ノ関",       en: "Ichinoseki",       code: "ICS", lat: 38.9258, lon: 141.1352, mel: "yuguredoki",        tr: ["THL", "OFL"] },
  { n: 15, ja: "水沢江刺",     en: "Mizusawa-Esashi",  code: "MZE", lat: 39.1440, lon: 141.1871, mel: "kimiwatennenshoku", old: "kimiwatennenshokusabi",      tr: [] },
  { n: 16, ja: "北上",         en: "Kitakami",         code: "KTK", lat: 39.2869, lon: 141.1214, mel: "ikst10101", old: "ikst10102",      tr: ["THL", "KTL"] },
  { n: 17, ja: "新花巻",       en: "Shin-Hanamaki",    code: "SHM", lat: 39.4093, lon: 141.1737, mel: "hoshimeguri", back: "hoshimeguriup",      tr: ["KML"] },
  { n: 18, ja: "盛岡",         en: "Morioka",          code: "MOR", lat: 39.7016, lon: 141.1365, mel: "daijoubuguitar", old: "daijoubupiano", tr: ["SKA", "THL", "YDL", "IGR"] },
  { n: 19, ja: "いわて沼宮内", en: "Iwate-Numakunai",  code: "INM", lat: 39.9634, lon: 141.2181, mel: "ikst10101", old: "ikst10102",      tr: ["IGR"] },
  { n: 20, ja: "二戸",         en: "Ninohe",           code: "NHE", lat: 40.2610, lon: 141.2930, mel: "ikst10101", old: "ikst10102",      tr: ["IGR"] },
  { n: 21, ja: "八戸",         en: "Hachinohe",        code: "HCN", lat: 40.5092, lon: 141.4313, mel: "hachinohekouta", old: "hachinohekoutasynth", tr: ["HNL", "AOI"] },
  { n: 22, ja: "七戸十和田",   en: "Shichinohe-Towada", code: "SNT", lat: 40.7202, lon: 141.1530, side: "l", mel: "ikst10101", old: "ikst10102",     tr: [] },
  { n: 23, ja: "新青森",       en: "Shin-Aomori",      code: "SAO", lat: 40.8279, lon: 140.6936, mel: "nebutabayashi",     tr: ["OUL"] },
  { n: 24, ja: "奥津軽いまべつ", en: "Okutsugaru-Imabetsu", code: "OIM", lat: 41.1446, lon: 140.5150, mel: "hokkaidobell",          tr: ["TGL"] },
  { n: 25, ja: "木古内",       en: "Kikonai",          code: "KKN", lat: 41.6782, lon: 140.4339, mel: "hokkaidobell",                tr: ["DIR"] },
  { n: 26, ja: "新函館北斗",   en: "Shin-Hakodate-Hokuto", code: "SHH", lat: 41.9047, lon: 140.6487, side: "l", mel: "hokkaidobell",  tr: ["HKL"] }
];
