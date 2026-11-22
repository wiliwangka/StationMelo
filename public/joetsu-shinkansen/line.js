// 上越新幹線 (東京 → 新潟, plus the seasonal ガーラ湯沢 branch), 下り order. Read by ../shared/app.js.
// Coordinates are approximate. 東京–大宮 is shared with the 東北新幹線 track; 高崎 is where the 北陸新幹線 branches off.
// Transfers: at most 10 per station so the desktop panel fits (東京 drops JO / JE / JU, 上野 drops JJ).
// Shinkansen stations have no station numbers, so the badge just counts 01–13.
window.LINE = {
  code: "", ja: "上越新幹線", key: "skj", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.45, H: 826, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 52, hLabel: 92, hGap: 18 }
};

// Display names for the melody / chime files in ../shared/melodies/ (none recorded yet).
// skbell = the JR East Shinkansen departure bell, shared with the 東北・北陸・山形・秋田 pages.
// fc-* = the ふるさとチャイム: the hometown tunes the 東北・上越新幹線 played in-train on arrival at each
// station from 1982 to 1991 (and again on the 2022 E2 200系-colour train). One tune per station, so under
// William's "most unique sound" rule they are the default wherever a station has one.
window.MELODIES = {
  skbell: "新幹線発車ベル", "fc-hana": "ふるさとチャイム 花", "fc-omiyaodori": "ふるさとチャイム 大宮おどり",
  "fc-chichibuondo": "ふるさとチャイム 秩父音頭", "fc-yagibushi": "ふるさとチャイム 八木節",
  "fc-joshumagouta": "ふるさとチャイム 上州馬子唄", "fc-yuzawaryojo": "ふるさとチャイム 湯沢旅情",
  "fc-sanyobushi": "ふるさとチャイム 浦佐サンヨ節", "fc-nagaokajinku": "ふるさとチャイム 長岡甚句",
  "fc-iwamurojinku": "ふるさとチャイム 岩室甚句", "fc-sadookesa": "ふるさとチャイム 佐渡おけさ"
};

// `mel` = file in ../shared/melodies/ (without .mp3), null until William's recordings arrive.
// Plan (see the audio checklist): mel: "skbell" at every station, old: "fc-…" where the station had a
// ふるさとチャイム, so the page defaults to the chime and ⇄ 別メロ plays the bell.
// ふるさとチャイム titles from dic.pixiv.net/a/ふるさとチャイム and hassya.net/shanai/tec.php.
// 東京, 本庄早稲田 (opened 2004) and ガーラ湯沢 (1990, seasonal) never had one.
// Announcements: "train announcement/NN - <en>.mp3", NN = n (ガーラ湯沢 is 13).
// ガーラ湯沢 is a branch off 越後湯沢 (index 7), drawn as a short spur.
window.STATIONS = [
  { n: 1,  ja: "東京",       en: "Tokyo",         code: "TYO", lat: 35.6812, lon: 139.7671, side: "l", mel: null, tr: ["SKH", "SKR", "SKY", "SKA", "SKT", "JY", "JK", "JC", "JT", "JE", "JO", "M", "JU", "JJ"] },
  { n: 2,  ja: "上野",       en: "Ueno",          code: "UEN", lat: 35.7138, lon: 139.7773, mel: null, tr: ["SKH", "SKR", "SKY", "SKA", "JY", "JK", "JU", "G", "H", "KS", "JJ"] },
  { n: 3,  ja: "大宮",       en: "Omiya",         code: "OMY", lat: 35.9064, lon: 139.6237, mel: null, tr: ["SKH", "SKR", "SKY", "SKA", "JK", "JU", "JA", "KWG", "JS", "NS", "TD"] },
  { n: 4,  ja: "熊谷",       en: "Kumagaya",      code: "",    lat: 36.1393, lon: 139.3898, mel: null, tr: ["SKR", "JU", "CHC"] },
  { n: 5,  ja: "本庄早稲田", en: "Honjo-Waseda",  code: "",    lat: 36.2190, lon: 139.1787, mel: null, tr: ["SKR"] },
  { n: 6,  ja: "高崎",       en: "Takasaki",      code: "TKS", lat: 36.3229, lon: 139.0127, mel: null, tr: ["SKR", "JU", "JOL", "SNE", "RYM", "HC", "JSD"] },
  { n: 7,  ja: "上毛高原",   en: "Jomo-Kogen",    code: "",    lat: 36.6955, lon: 138.9781, mel: null, tr: [] },
  { n: 8,  ja: "越後湯沢",   en: "Echigo-Yuzawa", code: "",    lat: 36.9357, lon: 138.8094, side: "l", mel: null, tr: ["JOL", "HHK"] },
  { n: 9,  ja: "浦佐",       en: "Urasa",         code: "",    lat: 37.1675, lon: 138.9228, mel: null, tr: ["JOL"] },
  { n: 10, ja: "長岡",       en: "Nagaoka",       code: "",    lat: 37.4473, lon: 138.8517, mel: null, tr: ["SNE", "JOL"] },
  { n: 11, ja: "燕三条",     en: "Tsubame-Sanjo", code: "",    lat: 37.6485, lon: 138.9366, mel: null, tr: ["YHK"] },
  { n: 12, ja: "新潟",       en: "Niigata",       code: "NGT", lat: 37.9125, lon: 139.0610, mel: null, tr: ["SNE", "HSN", "ESG"] },
  { n: 13, ja: "ガーラ湯沢", en: "Gala-Yuzawa",   code: "",    lat: 36.9497, lon: 138.7977, from: 7, mel: null, tr: [] }
];
