// JR 武蔵野線 JM10 西船橋 → JM35 府中本町 (numbers count up from 西船橋). Read by ../shared/app.js. Coordinates are approximate.
// JM01–JM09 are not used: many trains run on from 西船橋 to the 京葉線 (../keiyo-line/), which keeps its JE numbers.
window.LINE = {
  code: "JM", ja: "武蔵野線", key: "jm", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 900, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 28 }
};

// Display names for the melody files in ../audio/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "../audio/announcements/musashino-line/NN - <en>.mp3", NN = position in riding order (01 西船橋 … 26 府中本町).
window.STATIONS = [
  { n: 10,   ann: false, ja: "西船橋",        en: "Nishi-funabashi",    code: "NFB",  lat: 35.7074, lon: 139.9590, mel: null, tr: ["JB", "JE", "T", "TR"], thru: ["JE"] },
  { n: 11,   ann: false, ja: "船橋法典",       en: "Funabashi-hoten",    code: "",     lat: 35.7278, lon: 139.9578, mel: null, tr: [] },
  { n: 12,   ann: false, ja: "市川大野",       en: "Ichikawa-ono",       code: "",     lat: 35.7526, lon: 139.9524, mel: null, tr: [] },
  { n: 13,   ann: false, ja: "東松戸",        en: "Higashi-matsudo",    code: "",     lat: 35.7704, lon: 139.9437, mel: null, tr: ["KSHS", "KSSA"] },
  { n: 14,   ann: false, ja: "新八柱",        en: "Shin-yahashira",     code: "",     lat: 35.7920, lon: 139.9384, mel: null, tr: ["KSMT"] },
  { n: 15,   ann: false, ja: "新松戸",        en: "Shin-matsudo",       code: "",     lat: 35.8257, lon: 139.9213, mel: null, tr: ["JL", "RT"] },
  { n: 16,   ann: false, ja: "南流山",        en: "Minami-nagareyama",  code: "",     lat: 35.8384, lon: 139.9035, mel: null, tr: ["TX"] },
  { n: 17,   ann: false, ja: "三郷",         en: "Misato",             code: "",     lat: 35.8444, lon: 139.8775, mel: null, tr: [] },
  { n: 18,   ann: false, ja: "新三郷",        en: "Shin-misato",        code: "",     lat: 35.8594, lon: 139.8676, mel: null, tr: [] },
  { n: 19,   ann: false, ja: "吉川美南",       en: "Yoshikawa-minami",   code: "",     lat: 35.8695, lon: 139.8584, mel: null, tr: [] },
  { n: 20,   ann: false, ja: "吉川",         en: "Yoshikawa",          code: "",     lat: 35.8764, lon: 139.8433, mel: null, tr: [] },
  { n: 21,   ann: false, ja: "越谷レイクタウン",   en: "Koshigaya-laketown", code: "",     lat: 35.8757, lon: 139.8219, mel: null, tr: [] },
  { n: 22,   ann: false, ja: "南越谷",        en: "Minami-koshigaya",   code: "",     lat: 35.8758, lon: 139.7900, mel: null, tr: ["TSK"] },
  { n: 23,   ann: false, ja: "東川口",        en: "Higashi-kawaguchi",  code: "",     lat: 35.8746, lon: 139.7442, mel: null, tr: ["SR"] },
  { n: 24,   ann: false, ja: "東浦和",        en: "Higashi-urawa",      code: "",     lat: 35.8636, lon: 139.7086, mel: null, tr: [] },
  { n: 25,   ann: false, ja: "南浦和",        en: "Minami-urawa",       code: "",     lat: 35.8474, lon: 139.6690, mel: null, tr: ["JK"] },
  { n: 26,   ann: false, ja: "武蔵浦和",       en: "Musashi-urawa",      code: "",     lat: 35.8456, lon: 139.6476, mel: null, tr: ["JA"] },
  { n: 27,   ann: false, ja: "西浦和",        en: "Nishi-urawa",        code: "",     lat: 35.8299, lon: 139.6278, mel: null, tr: [] },
  { n: 28,   ann: false, ja: "北朝霞",        en: "Kita-asaka",         code: "",     lat: 35.8155, lon: 139.5873, mel: null, tr: ["TJ"] },
  { n: 29,   ann: false, ja: "新座",         en: "Niiza",              code: "",     lat: 35.8037, lon: 139.5651, mel: null, tr: [] },
  { n: 30,   ann: false, ja: "東所沢",        en: "Higashi-tokorozawa", code: "",     lat: 35.7950, lon: 139.5137, mel: null, tr: [] },
  { n: 31,   ann: false, ja: "新秋津",        en: "Shin-akitsu",        code: "",     lat: 35.7785, lon: 139.4931, mel: null, tr: ["SI"] },
  { n: 32,   ann: false, ja: "新小平",        en: "Shin-kodaira",       code: "",     lat: 35.7310, lon: 139.4708, mel: null, tr: [] },
  { n: 33,   ann: false, ja: "西国分寺",       en: "Nishi-kokubunji",    code: "",     lat: 35.6996, lon: 139.4655, mel: null, tr: ["JC"] },
  { n: 34,   ann: false, ja: "北府中",        en: "Kita-fuchu",         code: "",     lat: 35.6818, lon: 139.4718, mel: null, tr: [] },
  { n: 35,   ann: false, ja: "府中本町",       en: "Fuchu-hommachi",     code: "",     lat: 35.6656, lon: 139.4772, mel: null, tr: ["JN"] }
];
