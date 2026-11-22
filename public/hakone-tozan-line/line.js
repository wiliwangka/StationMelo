// 箱根登山鉄道 鉄道線 OH47 小田原 → OH57 強羅 (上り坂 order). Read by ../shared/app.js. Coordinates are approximate.
// The line shares Odakyu's OH numbers. Since 2008 only Odakyu trains run 小田原–箱根湯本; the mountain section
// (箱根湯本–強羅) climbs with switchbacks at 出山信号場, 大平台 and 上大平台信号場. The cable car goes on from 強羅.
window.LINE = {
  code: "OH", ja: "箱根登山鉄道", key: "ht", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 1, H: 700, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 58, hLabel: 80, hGap: 16 }
};

// Display names for the melody files in ../shared/melodies/ (none on the site yet, see below).
window.MELODIES = {
  hakonehachiri: "箱根八里"
};

// What the platforms play (no audio on the site yet, so every `mel` is null and every `ann` is false):
// 箱根湯本: 「箱根八里」 (ねとらぼ 2019-11-29); no source found for the other stations.
// Once William's files are in, set `mel` to the file name and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = position in riding order (01 小田原 … 11 強羅).
window.STATIONS = [
  { n: 47,   ann: false, ja: "小田原",   en: "Odawara",          code: "ODW",  lat: 35.2564, lon: 139.1554, mel: null, tr: ["OH", "SKT", "JT", "ID"] },
  { n: 48,   ann: false, ja: "箱根板橋",  en: "Hakone-itabashi",  code: "",     lat: 35.2488, lon: 139.1452, mel: null, tr: [] },
  { n: 49,   ann: false, ja: "風祭",    en: "Kazamatsuri",      code: "",     lat: 35.2448, lon: 139.1309, mel: null, tr: [] },
  { n: 50,   ann: false, ja: "入生田",   en: "Iriuda",           code: "",     lat: 35.2386, lon: 139.1199, mel: null, tr: [] },
  { n: 51,   ann: false, ja: "箱根湯本",  en: "Hakone-yumoto",    code: "",     lat: 35.2329, lon: 139.1056, mel: null, tr: [] },
  { n: 52,   ann: false, ja: "塔ノ沢",   en: "Tonosawa",         code: "",     lat: 35.2343, lon: 139.0960, mel: null, tr: [] },
  { n: 53,   ann: false, ja: "大平台",   en: "Ohiradai",         code: "",     lat: 35.2349, lon: 139.0763, mel: null, tr: [] },
  { n: 54,   ann: false, ja: "宮ノ下",   en: "Miyanoshita",      code: "",     lat: 35.2401, lon: 139.0626, mel: null, tr: [] },
  { n: 55,   ann: false, ja: "小涌谷",   en: "Kowakudani",       code: "",     lat: 35.2405, lon: 139.0499, mel: null, tr: [] },
  { n: 56,   ann: false, side: "l", ja: "彫刻の森",  en: "Chokoku-no-mori",  code: "",     lat: 35.2449, lon: 139.0507, mel: null, tr: [] },
  { n: 57,   ann: false, ja: "強羅",    en: "Gora",             code: "",     lat: 35.2479, lon: 139.0482, mel: null, tr: ["HTC"] }
];
