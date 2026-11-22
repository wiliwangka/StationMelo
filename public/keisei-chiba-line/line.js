// 京成千葉線 KS26 京成津田沼 → KS60 千葉中央, then on over the 千原線 to KS65 ちはら台 (one through route).
// Read by ../shared/app.js. Coordinates and station numbers from the station_database open data (rounded).
window.LINE = {
  code: "KS", ja: "京成千葉線・千原線", key: "kscb", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 600, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 24 }
};

// Display names for the melody files in ../shared/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = position in riding order (01 京成津田沼 … 15 ちはら台).
window.STATIONS = [
  { n: 26,   ann: false, ja: "京成津田沼", en: "Keisei Tsudanuma", code: "", lat: 35.6836, lon: 140.0248, mel: null, tr: ["KS", "KSMT"] },
  { n: 52,   ann: false, ja: "京成幕張本郷", en: "Keisei-Makuharihongo", code: "", lat: 35.6726, lon: 140.0421, mel: null, tr: ["JB"] },
  { n: 53,   ann: false, ja: "京成幕張", en: "Keisei-Makuhari", code: "", lat: 35.6608, lon: 140.0559, mel: null, tr: [] },
  { n: 54,   ann: false, ja: "検見川", en: "Kemigawa", code: "", lat: 35.6525, lon: 140.0667, mel: null, tr: [] },
  { n: 55,   ann: false, ja: "京成稲毛", en: "Keisei-Inage", code: "", lat: 35.6378, lon: 140.0855, mel: null, tr: [] },
  { n: 56,   ann: false, ja: "みどり台", en: "Midoridai", code: "", lat: 35.6250, lon: 140.0974, mel: null, tr: [] },
  { n: 57,   ann: false, ja: "西登戸", en: "Nishi-Nobuto", code: "", lat: 35.6176, lon: 140.1028, mel: null, tr: [] },
  { n: 58,   ann: false, ja: "新千葉", en: "Shin-Chiba", code: "", lat: 35.6125, lon: 140.1086, mel: null, tr: [] },
  { n: 59,   ann: false, ja: "京成千葉", en: "Keisei-Chiba", code: "", lat: 35.6116, lon: 140.1143, mel: null, tr: ["JB", "JO", "CM"] },
  { n: 60,   ann: false, ja: "千葉中央", en: "Chibachuo", code: "", lat: 35.6074, lon: 140.1178, mel: null, tr: [] },
  { n: 61,   ann: false, ja: "千葉寺", en: "Chibadera", code: "", lat: 35.5903, lon: 140.1322, mel: null, tr: [] },
  { n: 62,   ann: false, ja: "大森台", en: "Omoridai", code: "", lat: 35.5841, lon: 140.1494, mel: null, tr: [] },
  { n: 63,   ann: false, ja: "学園前", en: "Gakuemmae", code: "", lat: 35.5604, lon: 140.1584, mel: null, tr: [] },
  { n: 64,   ann: false, ja: "おゆみ野", en: "Oyumino", code: "", lat: 35.5500, lon: 140.1663, mel: null, tr: [] },
  { n: 65,   ann: false, ja: "ちはら台", en: "Chiharadai", code: "", lat: 35.5340, lon: 140.1703, mel: null, tr: [] }
];
