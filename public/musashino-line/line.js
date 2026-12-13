// JR 武蔵野線 JM10 西船橋 → JM35 府中本町 (numbers count up from 西船橋). Read by ../shared/app.js. Coordinates are approximate.
// JM01–JM09 are not used: many trains run on from 西船橋 to the 京葉線 (../keiyo-line/), which keeps its JE numbers.
window.LINE = {
  code: "JM", ja: "武蔵野線", key: "jm", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 900, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 28 }
};

// Display names for the melody files in ../audio/melodies/.
window.MELODIES = {
  ikst01901: "JRE-IKST-019-01",
  ikst00202: "JRE-IKST-002-02",
  ikst00201: "JRE-IKST-002-01",
  "mel-fbc7e6ff": "パシフィック",
  sf2214: "SF22-14",
  "mel-6dd8e2c1": "南越谷阿波踊り A",
  "mel-ee5c6139": "南越谷阿波踊り B",
  "mel-41c5a392": "集まれ!踊り人 A",
  "mel-98f8ac3b": "集まれ!踊り人 B",
  "mel-db8c2731": "鉄腕アトム C",
  "mel-f1b5af1a": "鉄腕アトム D",
  ikst01902: "JRE-IKST-019-02",
  "mel-aaf90d89": "国分寺市の歌 A",
  "mel-7a5d533c": "国分寺市の歌 B",
};

// Announcements: William's final audio folder (2026-12-12), one for every station.
// Melodies: from the same folder (ekimero.com station recordings, or YouTube cuts where ekimero has none); `mel` plays riding ▶, `back` riding ◀.
// Announcements: "../audio/announcements/musashino-line/NN - <en>.mp3", NN = position in riding order (01 西船橋 … 26 府中本町).
window.STATIONS = [
  { n: 10,   ja: "西船橋",        en: "Nishi-funabashi",    code: "NFB",  lat: 35.7074, lon: 139.9590, mel: "ikst01901", back: "ikst00202", tr: ["JB", "JE", "T", "TR"], thru: ["JE"] },
  { n: 11,   ja: "船橋法典",       en: "Funabashi-hoten",    code: "",     lat: 35.7278, lon: 139.9578, mel: "ikst00201", back: "ikst00202", tr: [] },
  { n: 12,   ja: "市川大野",       en: "Ichikawa-ono",       code: "",     lat: 35.7526, lon: 139.9524, mel: "ikst00201", back: "ikst00202", tr: [] },
  { n: 13,   ja: "東松戸",        en: "Higashi-matsudo",    code: "",     lat: 35.7704, lon: 139.9437, mel: "ikst00201", back: "ikst00202", tr: ["KSHS", "KSSA"] },
  { n: 14,   ja: "新八柱",        en: "Shin-yahashira",     code: "",     lat: 35.7920, lon: 139.9384, mel: "ikst00201", back: "ikst00202", tr: ["KSMT"] },
  { n: 15,   ja: "新松戸",        en: "Shin-matsudo",       code: "",     lat: 35.8257, lon: 139.9213, mel: "ikst00201", back: "ikst00202", tr: ["JL", "RT"] },
  { n: 16,   ja: "南流山",        en: "Minami-nagareyama",  code: "",     lat: 35.8384, lon: 139.9035, mel: "mel-fbc7e6ff", back: "sf2214", tr: ["TX"] },
  { n: 17,   ja: "三郷",         en: "Misato",             code: "",     lat: 35.8444, lon: 139.8775, mel: "ikst00201", back: "ikst00202", tr: [] },
  { n: 18,   ja: "新三郷",        en: "Shin-misato",        code: "",     lat: 35.8594, lon: 139.8676, mel: "ikst00201", back: "ikst00202", tr: [] },
  { n: 19,   ja: "吉川美南",       en: "Yoshikawa-minami",   code: "",     lat: 35.8695, lon: 139.8584, mel: "ikst00201", back: "ikst00202", tr: [] },
  { n: 20,   ja: "吉川",         en: "Yoshikawa",          code: "",     lat: 35.8764, lon: 139.8433, mel: "ikst00201", back: "ikst00202", tr: [] },
  { n: 21,   ja: "越谷レイクタウン",   en: "Koshigaya-laketown", code: "",     lat: 35.8757, lon: 139.8219, mel: "ikst00201", back: "ikst00202", tr: [] },
  { n: 22,   ja: "南越谷",        en: "Minami-koshigaya",   code: "",     lat: 35.8758, lon: 139.7900, mel: "mel-6dd8e2c1", back: "mel-ee5c6139", tr: ["TSK"] },
  { n: 23,   ja: "東川口",        en: "Higashi-kawaguchi",  code: "",     lat: 35.8746, lon: 139.7442, mel: "ikst00201", back: "ikst00202", tr: ["SR"] },
  { n: 24,   ja: "東浦和",        en: "Higashi-urawa",      code: "",     lat: 35.8636, lon: 139.7086, mel: "ikst00201", back: "ikst00202", tr: [] },
  { n: 25,   ja: "南浦和",        en: "Minami-urawa",       code: "",     lat: 35.8474, lon: 139.6690, mel: "ikst00201", back: "ikst00202", tr: ["JK"] },
  { n: 26,   ja: "武蔵浦和",       en: "Musashi-urawa",      code: "",     lat: 35.8456, lon: 139.6476, mel: "ikst00201", back: "ikst00202", tr: ["JA"] },
  { n: 27,   ja: "西浦和",        en: "Nishi-urawa",        code: "",     lat: 35.8299, lon: 139.6278, mel: "ikst00201", back: "ikst00202", tr: [] },
  { n: 28,   ja: "北朝霞",        en: "Kita-asaka",         code: "",     lat: 35.8155, lon: 139.5873, mel: "mel-41c5a392", back: "mel-98f8ac3b", tr: ["TJ"] },
  { n: 29,   ja: "新座",         en: "Niiza",              code: "",     lat: 35.8037, lon: 139.5651, mel: "mel-db8c2731", back: "mel-f1b5af1a", tr: [] },
  { n: 30,   ja: "東所沢",        en: "Higashi-tokorozawa", code: "",     lat: 35.7950, lon: 139.5137, mel: "ikst00201", back: "ikst01902", tr: [] },
  { n: 31,   ja: "新秋津",        en: "Shin-akitsu",        code: "",     lat: 35.7785, lon: 139.4931, mel: "ikst00201", back: "ikst00202", tr: ["SI"] },
  { n: 32,   ja: "新小平",        en: "Shin-kodaira",       code: "",     lat: 35.7310, lon: 139.4708, mel: "ikst00201", back: "ikst00202", tr: [] },
  { n: 33,   ja: "西国分寺",       en: "Nishi-kokubunji",    code: "",     lat: 35.6996, lon: 139.4655, mel: "mel-aaf90d89", back: "mel-7a5d533c", tr: ["JC"] },
  { n: 34,   ja: "北府中",        en: "Kita-fuchu",         code: "",     lat: 35.6818, lon: 139.4718, mel: "ikst00201", back: "ikst00202", tr: [] },
  { n: 35,   ja: "府中本町",       en: "Fuchu-hommachi",     code: "",     lat: 35.6656, lon: 139.4772, mel: "ikst00201", back: "ikst00202", tr: ["JN"] }
];
