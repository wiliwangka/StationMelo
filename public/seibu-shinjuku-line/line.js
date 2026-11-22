// 西武新宿線 SS01 西武新宿 → SS29 本川越, plus the 拝島線 (SS30 萩山 → SS36 拝島) as a branch from SS19 小平.
// Read by ../shared/app.js. Coordinates and station numbers from the station_database open data (rounded).
// Branch stations come last; a station's `from` is the index of its junction, so the map draws a "Y" and ◀ / ▶ and
// auto mode follow the track.
window.LINE = {
  code: "SS", ja: "西武新宿線・拝島線", key: "ss", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 1008, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 30 }
};

// Display names for the melody files in ../shared/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = position in riding order (01 西武新宿 … 36 拝島).
window.STATIONS = [
  { n: 1,    ann: false, ja: "西武新宿", en: "Seibu-Shinjuku", code: "", lat: 35.6963, lon: 139.7000, mel: null, tr: ["JY", "JC", "JB", "JA", "M", "S", "E", "OH", "KO"] },
  { n: 2,    ann: false, ja: "高田馬場", en: "Takadanobaba", code: "", lat: 35.7127, lon: 139.7037, mel: null, tr: ["JY", "T"] },
  { n: 3,    ann: false, ja: "下落合", en: "Shimo-Ochiai", code: "", lat: 35.7158, lon: 139.6954, mel: null, tr: [] },
  { n: 4,    ann: false, ja: "中井", en: "Nakai", code: "", lat: 35.7151, lon: 139.6870, mel: null, tr: ["E"] },
  { n: 5,    ann: false, ja: "新井薬師前", en: "Araiyakushi-Mae", code: "", lat: 35.7158, lon: 139.6726, mel: null, tr: [] },
  { n: 6,    ann: false, ja: "沼袋", en: "Numabukuro", code: "", lat: 35.7195, lon: 139.6638, mel: null, tr: [] },
  { n: 7,    ann: false, ja: "野方", en: "Nogata", code: "", lat: 35.7197, lon: 139.6527, mel: null, tr: [] },
  { n: 8,    ann: false, ja: "都立家政", en: "Toritsu-Kasei", code: "", lat: 35.7223, lon: 139.6448, mel: null, tr: [] },
  { n: 9,    ann: false, ja: "鷺ノ宮", en: "Saginomiya", code: "", lat: 35.7226, lon: 139.6389, mel: null, tr: [] },
  { n: 10,   ann: false, ja: "下井草", en: "Shimo-Igusa", code: "", lat: 35.7239, lon: 139.6247, mel: null, tr: [] },
  { n: 11,   ann: false, ja: "井荻", en: "Iogi", code: "", lat: 35.7247, lon: 139.6153, mel: null, tr: [] },
  { n: 12,   ann: false, ja: "上井草", en: "Kami-Igusa", code: "", lat: 35.7253, lon: 139.6029, mel: null, tr: [] },
  { n: 13,   ann: false, ja: "上石神井", en: "Kami-Shakujii", code: "", lat: 35.7262, lon: 139.5923, mel: null, tr: [] },
  { n: 14,   ann: false, ja: "武蔵関", en: "Musashi-Seki", code: "", lat: 35.7276, lon: 139.5764, mel: null, tr: [] },
  { n: 15,   ann: false, ja: "東伏見", en: "Higashi-Fushimi", code: "", lat: 35.7288, lon: 139.5635, mel: null, tr: [] },
  { n: 16,   ann: false, ja: "西武柳沢", en: "Seibu-Yagisawa", code: "", lat: 35.7286, lon: 139.5525, mel: null, tr: [] },
  { n: 17,   ann: false, ja: "田無", en: "Tanashi", code: "", lat: 35.7273, lon: 139.5393, mel: null, tr: [] },
  { n: 18,   ann: false, ja: "花小金井", en: "Hana-Koganei", code: "", lat: 35.7261, lon: 139.5132, mel: null, tr: [] },
  { n: 19,   ann: false, ja: "小平", en: "Kodaira", code: "", lat: 35.7370, lon: 139.4885, mel: null, tr: [] },
  { n: 20,   ann: false, ja: "久米川", en: "Kumegawa", code: "", lat: 35.7496, lon: 139.4727, mel: null, tr: [] },
  { n: 21,   ann: false, ja: "東村山", en: "Higashi-Murayama", code: "", lat: 35.7601, lon: 139.4658, mel: null, tr: ["SSE", "SKO"] },
  { n: 22,   ann: false, ja: "所沢", en: "Tokorozawa", code: "", lat: 35.7866, lon: 139.4733, mel: null, tr: ["SI"] },
  { n: 23,   ann: false, ja: "航空公園", en: "Koku-Koen", code: "", lat: 35.7983, lon: 139.4656, mel: null, tr: [] },
  { n: 24,   ann: false, ja: "新所沢", en: "Shin-Tokorozawa", code: "", lat: 35.8059, lon: 139.4571, mel: null, tr: [] },
  { n: 25,   ann: false, ja: "入曽", en: "Iriso", code: "", lat: 35.8325, lon: 139.4273, mel: null, tr: [] },
  { n: 26,   ann: false, ja: "狭山市", en: "Sayamashi", code: "", lat: 35.8569, lon: 139.4130, mel: null, tr: [] },
  { n: 27,   ann: false, ja: "新狭山", en: "Shin-Sayama", code: "", lat: 35.8740, lon: 139.4335, mel: null, tr: [] },
  { n: 28,   ann: false, ja: "南大塚", en: "Minami-Otsuka", code: "", lat: 35.8897, lon: 139.4542, mel: null, tr: [] },
  { n: 29,   ann: false, ja: "本川越", en: "Hon-Kawagoe", code: "", lat: 35.9135, lon: 139.4811, mel: null, tr: [] },
  { n: 30,   ann: false, from: 18, ja: "萩山", en: "Hagiyama", code: "", lat: 35.7408, lon: 139.4769, mel: null, tr: ["ST"] },
  { n: 31,   ann: false, ja: "小川", en: "Ogawa", code: "", lat: 35.7376, lon: 139.4635, mel: null, tr: ["SKO"] },
  { n: 32,   ann: false, ja: "東大和市", en: "Higashi-Yamatoshi", code: "", lat: 35.7328, lon: 139.4342, mel: null, tr: [] },
  { n: 33,   ann: false, ja: "玉川上水", en: "Tamagawa-Josui", code: "", lat: 35.7318, lon: 139.4184, mel: null, tr: ["TT"] },
  { n: 34,   ann: false, ja: "武蔵砂川", en: "Musashi-Sunagawa", code: "", lat: 35.7289, lon: 139.3923, mel: null, tr: [] },
  { n: 35,   ann: false, ja: "西武立川", en: "Seibu-Tachikawa", code: "", lat: 35.7262, lon: 139.3701, mel: null, tr: [] },
  { n: 36,   ann: false, ja: "拝島", en: "Haijima", code: "", lat: 35.7213, lon: 139.3435, mel: null, tr: ["OM", "ITK", "HC"] }
];
