// 東京臨海高速鉄道りんかい線 R01 新木場 → R08 大崎. Read by ../shared/app.js. Coordinates are approximate.
// Most trains run on from 大崎 over the 埼京線 (../saikyo-line/, JA08 大崎 onward).
window.LINE = {
  code: "R", ja: "りんかい線", key: "r", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.6, H: 700, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 16 }
};

// Display names for the melody files in ../audio/melodies/.
window.MELODIES = {
  "cieloestrellado-dc2b3b": "Cielo Estrellado (半音低い)",
  "watercrown-a79182": "Water Crown (低い)",
  "mel-aec141cf": "ハクナ・マタタ",
  "mel-0b8069ac": "サークル・オブ・ライフ",
  cx: "C.X.",
  rhythmandpolice: "Rhythm and Police",
  ikst00602: "JRE-IKST-006-02 (都会の街並み 北行)",
  ikst01802: "JRE-IKST-018-02",
};

// Announcements: William's final audio folder (2026-12-12), one for every station.
// Melodies: from the same folder (ekimero.com station recordings, or YouTube cuts where ekimero has none); `mel` plays riding ▶, `back` riding ◀.
// Announcements: "../audio/announcements/rinkai-line/NN - <en>.mp3", NN = position in riding order (01 新木場 … 08 大崎).
window.STATIONS = [
  { n: 1,    ja: "新木場",       en: "Shin-kiba",         code: "SKB",  lat: 35.6458, lon: 139.8270, mel: "cieloestrellado-dc2b3b", tr: ["JE", "Y"] },
  { n: 2,    ja: "東雲",        en: "Shinonome",         code: "",     lat: 35.6411, lon: 139.8044, mel: "cieloestrellado-dc2b3b", back: "watercrown-a79182", tr: [] },
  { n: 3,    ja: "国際展示場",     en: "Kokusai-tenjijo",   code: "",     lat: 35.6343, lon: 139.7905, mel: "mel-aec141cf", back: "mel-0b8069ac", tr: [] },
  { n: 4,    ja: "東京テレポート",   en: "Tokyo Teleport",    code: "",     lat: 35.6273, lon: 139.7792, mel: "cx", back: "rhythmandpolice", tr: [] },
  { n: 5,    ja: "天王洲アイル",    en: "Tennozu Isle",      code: "",     lat: 35.6220, lon: 139.7497, mel: "cieloestrellado-dc2b3b", back: "watercrown-a79182", tr: ["MO"] },
  { n: 6,    ja: "品川シーサイド",   en: "Shinagawa Seaside", code: "",     lat: 35.6087, lon: 139.7497, mel: "cieloestrellado-dc2b3b", back: "watercrown-a79182", tr: [] },
  { n: 7,    ja: "大井町",       en: "Oimachi",           code: "",     lat: 35.6065, lon: 139.7349, mel: "cieloestrellado-dc2b3b", back: "watercrown-a79182", tr: ["JK", "OMT"] },
  { n: 8,    ja: "大崎",        en: "Osaki",             code: "OSK",  lat: 35.6197, lon: 139.7286, mel: "ikst00602", back: "ikst01802", tr: ["JY", "JA", "JS"], thru: ["JA"] }
];
