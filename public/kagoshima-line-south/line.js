// JR九州 鹿児島本線 (南側) 川内 → 鹿児島中央 → 鹿児島 (下り order, 49.3 km, 14 stations). Read by ../shared/app.js.
// The northern section 門司港–八代 is ../kagoshima-line/; 八代–川内 is the 肥薩おれんじ鉄道 since 2004.
// These stations have no JR九州 station numbers (`n: null`, shown as "—"). Coordinates are approximate
// (stations between known points are placed by km). Transfers are a first draft: please check.
window.LINE = {
  code: "", ja: "鹿児島本線", key: "kgss", loop: false, done: "全駅制覇！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1, // announcements are numbered in ride order: 01 川内 … 14 鹿児島
  map: { type: "fit", even: 0.6, H: 760, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 92, hGap: 22 }
};

// Display names for melody files in ../shared/melodies/. None yet, so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = ride order (01 川内 … 14 鹿児島).
window.STATIONS = [
  { pre: "", n: null, ann: false, ja: "川内", en: "Sendai", code: "", lat: 31.8157, lon: 130.3135, mel: null, tr: ["SKK", "HSO"] },
  { pre: "", n: null, ann: false, ja: "隈之城", en: "Kumanojo", code: "None", lat: 31.7960, lon: 130.3150, mel: null, tr: [] },
  { pre: "", n: null, ann: false, ja: "木場茶屋", en: "Kobanchaya", code: "None", lat: 31.7620, lon: 130.2990, mel: null, tr: [] },
  { pre: "", n: null, ann: false, ja: "串木野", en: "Kushikino", code: "", lat: 31.7155, lon: 130.2725, mel: null, tr: [] },
  { pre: "", n: null, ann: false, ja: "神村学園前", en: "Kamimuragakuenmae", code: "", lat: 31.7019, lon: 130.2823, mel: null, tr: [] },
  { pre: "", n: null, ann: false, ja: "市来", en: "Ichiki", code: "", lat: 31.6870, lon: 130.2930, mel: null, tr: [] },
  { pre: "", n: null, ann: false, ja: "湯之元", en: "Yunomoto", code: "None", lat: 31.6680, lon: 130.3130, mel: null, tr: [] },
  { pre: "", n: null, ann: false, ja: "東市来", en: "Higashi-Ichiki", code: "", lat: 31.6520, lon: 130.3370, mel: null, tr: [] },
  { pre: "", n: null, ann: false, ja: "伊集院", en: "Ijuin", code: "", lat: 31.6280, lon: 130.3975, mel: null, tr: [] },
  { pre: "", n: null, ann: false, ja: "薩摩松元", en: "Satsuma-Matsumoto", code: "None", lat: 31.6120, lon: 130.4500, mel: null, tr: [] },
  { pre: "", n: null, ann: false, ja: "上伊集院", en: "Kami-Ijuin", code: "", lat: 31.6045, lon: 130.4680, mel: null, tr: [] },
  { pre: "", n: null, ann: false, ja: "広木", en: "Hiroki", code: "None", lat: 31.5960, lon: 130.5020, mel: null, tr: [] },
  { pre: "", n: null, ann: false, ja: "鹿児島中央", en: "Kagoshima-Chuo", code: "KGC", lat: 31.5838, lon: 130.5413, side: "l", mel: null, tr: ["SKK", "NPO", "IBS", "KGT"] },
  { pre: "", n: null, ann: false, ja: "鹿児島", en: "Kagoshima", code: "", lat: 31.6018, lon: 130.5640, mel: null, tr: ["NPO", "KGT"] }
];
