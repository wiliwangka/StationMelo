// 相鉄本線 SO01 横浜 → SO18 海老名, then two branches: いずみ野線 SO31 南万騎が原 – SO37 湘南台 (`from: 9`, 二俣川)
// and 相鉄新横浜線 SO51 羽沢横浜国大 – SO52 新横浜 (`from: 7`, 西谷), where trains run on to the JR / 東急 lines.
// Read by ../shared/app.js. Coordinates are approximate.
window.LINE = {
  code: "SO", ja: "相鉄線", key: "so", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, rot: 86, H: 900, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for the melody files in ../shared/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = position in riding order (01 横浜 … 27 新横浜).
window.STATIONS = [
  { n: 1,    ann: false, ja: "横浜",       en: "Yokohama",                code: "YHM",  lat: 35.4658, lon: 139.6223, mel: null, tr: ["JK", "JT", "JO", "JS", "JH", "TY", "MM", "KK", "YB"] },
  { n: 2,    ann: false, ja: "平沼橋",      en: "Hiranumabashi",           code: "",     lat: 35.4630, lon: 139.6131, mel: null, tr: [] },
  { n: 3,    ann: false, ja: "西横浜",      en: "Nishi-yokohama",          code: "",     lat: 35.4580, lon: 139.6035, mel: null, tr: [] },
  { n: 4,    ann: false, ja: "天王町",      en: "Tennocho",                code: "",     lat: 35.4628, lon: 139.5950, mel: null, tr: [] },
  { n: 5,    ann: false, ja: "星川",       en: "Hoshikawa",               code: "",     lat: 35.4667, lon: 139.5888, mel: null, tr: [] },
  { n: 6,    ann: false, ja: "和田町",      en: "Wadamachi",               code: "",     lat: 35.4717, lon: 139.5786, mel: null, tr: [] },
  { n: 7,    ann: false, ja: "上星川",      en: "Kami-hoshikawa",          code: "",     lat: 35.4752, lon: 139.5646, mel: null, tr: [] },
  { n: 8,    ann: false, ja: "西谷",       en: "Nishiya",                 code: "",     lat: 35.4785, lon: 139.5555, mel: null, tr: [] },
  { n: 9,    ann: false, ja: "鶴ヶ峰",      en: "Tsurugamine",             code: "",     lat: 35.4782, lon: 139.5450, mel: null, tr: [] },
  { n: 10,   ann: false, ja: "二俣川",      en: "Futamatagawa",            code: "",     lat: 35.4634, lon: 139.5326, mel: null, tr: [] },
  { n: 11,   ann: false, ja: "希望ヶ丘",     en: "Kibogaoka",               code: "",     lat: 35.4588, lon: 139.5167, mel: null, tr: [] },
  { n: 12,   ann: false, ja: "三ツ境",      en: "Mitsukyo",                code: "",     lat: 35.4552, lon: 139.4975, mel: null, tr: [] },
  { n: 13,   ann: false, ja: "瀬谷",       en: "Seya",                    code: "",     lat: 35.4661, lon: 139.4927, mel: null, tr: [] },
  { n: 14,   ann: false, ja: "大和",       en: "Yamato",                  code: "",     lat: 35.4697, lon: 139.4617, mel: null, tr: ["OE"] },
  { n: 15,   ann: false, ja: "相模大塚",     en: "Sagami-otsuka",           code: "",     lat: 35.4687, lon: 139.4432, mel: null, tr: [] },
  { n: 16,   ann: false, ja: "さがみ野",     en: "Sagamino",                code: "",     lat: 35.4637, lon: 139.4244, mel: null, tr: [] },
  { n: 17,   ann: false, ja: "かしわ台",     en: "Kashiwadai",              code: "",     lat: 35.4637, lon: 139.4091, mel: null, tr: [] },
  { n: 18,   ann: false, ja: "海老名",      en: "Ebina",                   code: "",     lat: 35.4524, lon: 139.3912, mel: null, tr: ["OH", "SG"] },
  { n: 31,   ann: false, from: 9, ja: "南万騎が原",    en: "Minami-makigahara",       code: "",     lat: 35.4573, lon: 139.5274, mel: null, tr: [] },
  { n: 32,   ann: false, ja: "緑園都市",     en: "Ryokuentoshi",            code: "",     lat: 35.4415, lon: 139.5241, mel: null, tr: [] },
  { n: 33,   ann: false, ja: "弥生台",      en: "Yayoidai",                code: "",     lat: 35.4296, lon: 139.5110, mel: null, tr: [] },
  { n: 34,   ann: false, ja: "いずみ野",     en: "Izumino",                 code: "",     lat: 35.4210, lon: 139.5008, mel: null, tr: [] },
  { n: 35,   ann: false, ja: "いずみ中央",    en: "Izumi-chuo",              code: "",     lat: 35.4094, lon: 139.4935, mel: null, tr: [] },
  { n: 36,   ann: false, ja: "ゆめが丘",     en: "Yumegaoka",               code: "",     lat: 35.4004, lon: 139.4787, mel: null, tr: [] },
  { n: 37,   ann: false, ja: "湘南台",      en: "Shonandai",               code: "",     lat: 35.3965, lon: 139.4668, mel: null, tr: ["OE", "YB"] },
  { n: 51,   ann: false, from: 7, side: "l", ja: "羽沢横浜国大",   en: "Hazawa yokohama-kokudai", code: "",     lat: 35.4914, lon: 139.5844, mel: null, tr: [] },
  { n: 52,   ann: false, side: "l", ja: "新横浜",      en: "Shin-yokohama",           code: "SYH",  lat: 35.5075, lon: 139.6176, mel: null, tr: ["SKT", "JH", "YB", "TSH"] }
];
