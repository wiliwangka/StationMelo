// 都営新宿線 (S01 新宿 → S21 本八幡), 本八幡方面 (A線) order. Read by ../shared/app.js.
// Coordinates are approximate. Transfers follow Wikipedia's station table (walking transfers included).
window.LINE = {
  code: "S", ja: "都営新宿線", key: "toei-s", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.9, H: 760, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 40, hLabel: 80, hGap: 40 }
};

// Display names for the departure-melody files in ../audio/melodies/.
// Toei uses one tune per direction on the whole network (shared with the other Toei line pages).
window.MELODIES = {
  sunaonakokoro: "素直な心", toeimelody: "メロディー（都営）"
};

// Departure sounds: William's Toei melody index (Nov 2026), checked against ekimerowiki's 都営新宿線 page.
// Since August 2019 every station plays from the platform-door speakers: 本八幡方面 (A線) 「素直な心」,
// 新宿方面 (B線) 「メロディー（都営）」. This page rides 本八幡方面, so S01–S20 get 素直な心.
// 新宿 (S01, run by Keio): the index lists 素直な心; ekimerowiki says platforms 4/5 ring an electronic bell.
// 本八幡 (S21) is the terminal: trains only leave toward 新宿, so it plays メロディー（都営）.
// `mel` = file in ../audio/melodies/ (without .mp3), or null while we don't have the recording yet.
// The announcement file is "../audio/announcements/toei-shinjuku-line/NN - <en>.mp3": the approach to station NN from the one before,
// so 新宿 (the first stop) has none (`ann: false`).
window.STATIONS = [
  { n: 1,  ja: "新宿",       en: "Shinjuku", side: "t",   code: "", lat: 35.6884, lon: 139.6995, mel: "sunaonakokoro", ann: false, tr: ["JY", "JC", "JB", "JA", "JS", "KO", "OH", "M", "E"], thru: ["KO"] },
  { n: 2,  ja: "新宿三丁目", en: "Shinjuku-sanchome", side: "l", code: "", lat: 35.6906, lon: 139.7065, mel: "sunaonakokoro", tr: ["M", "F"] },
  { n: 3,  ja: "曙橋",       en: "Akebonobashi",      code: "", lat: 35.6922, lon: 139.7229, mel: "sunaonakokoro", tr: [] },
  { n: 4,  ja: "市ヶ谷",     en: "Ichigaya",          code: "", lat: 35.6920, lon: 139.7357, mel: "sunaonakokoro", tr: ["JB", "Y", "N"] },
  { n: 5,  ja: "九段下",     en: "Kudanshita",        code: "", lat: 35.6955, lon: 139.7514, mel: "sunaonakokoro", tr: ["T", "Z"] },
  { n: 6,  ja: "神保町",     en: "Jimbocho",          code: "", lat: 35.6959, lon: 139.7577, mel: "sunaonakokoro", tr: ["I", "Z"] },
  { n: 7,  ja: "小川町",     en: "Ogawamachi",        code: "", lat: 35.6950, lon: 139.7667, mel: "sunaonakokoro", tr: ["M", "C"] },
  { n: 8,  ja: "岩本町",     en: "Iwamotocho",        code: "", lat: 35.6955, lon: 139.7757, mel: "sunaonakokoro", tr: ["JY", "JK", "JB", "H", "TX"] },
  { n: 9,  ja: "馬喰横山",   en: "Bakuro-yokoyama",   code: "", lat: 35.6925, lon: 139.7826, mel: "sunaonakokoro", tr: ["A", "JO"] },
  { n: 10, ja: "浜町",       en: "Hamacho", side: "l", code: "", lat: 35.6886, lon: 139.7880, mel: "sunaonakokoro", tr: [] },
  { n: 11, ja: "森下",       en: "Morishita",         code: "", lat: 35.6881, lon: 139.7972, mel: "sunaonakokoro", tr: ["E"] },
  { n: 12, ja: "菊川",       en: "Kikukawa",          code: "", lat: 35.6886, lon: 139.8061, mel: "sunaonakokoro", tr: [] },
  { n: 13, ja: "住吉",       en: "Sumiyoshi",         code: "", lat: 35.6893, lon: 139.8154, mel: "sunaonakokoro", tr: ["Z"] },
  { n: 14, ja: "西大島",     en: "Nishi-ojima",       code: "", lat: 35.6890, lon: 139.8261, mel: "sunaonakokoro", tr: [] },
  { n: 15, ja: "大島",       en: "Ojima",             code: "", lat: 35.6899, lon: 139.8352, mel: "sunaonakokoro", tr: [] },
  { n: 16, ja: "東大島",     en: "Higashi-ojima",     code: "", lat: 35.6900, lon: 139.8460, mel: "sunaonakokoro", tr: [] },
  { n: 17, ja: "船堀",       en: "Funabori",          code: "", lat: 35.6836, lon: 139.8642, mel: "sunaonakokoro", tr: [] },
  { n: 18, ja: "一之江",     en: "Ichinoe",           code: "", lat: 35.6862, lon: 139.8830, mel: "sunaonakokoro", tr: [] },
  { n: 19, ja: "瑞江",       en: "Mizue", side: "l",code: "", lat: 35.6933, lon: 139.8976, mel: "sunaonakokoro", tr: [] },
  { n: 20, ja: "篠崎",       en: "Shinozaki",         code: "", lat: 35.7062, lon: 139.9035, mel: "sunaonakokoro", tr: [] },
  { n: 21, ja: "本八幡",     en: "Motoyawata",        code: "", lat: 35.7206, lon: 139.9271, mel: "toeimelody", tr: ["JB", "KS"] }
];
