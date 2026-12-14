// 京急本線・空港線: 京急本線 泉岳寺 (A07) → KK01 品川 → KK37 横浜 (下り order), plus the 空港線 (KK12 糀谷 → KK17
// 羽田空港第1・第2ターミナル) as a branch from KK11 京急蒲田. Read by ../shared/app.js. Coordinates are approximate.
// The main line stops at 横浜 by request: KK38 戸部 – KK64 浦賀 are not on the site. The 空港線 had its own page
// (keikyu-airport-line, now redirected here). The branch stations come last; `from: 11` joins 糀谷 to 京急蒲田
// (index 11), so the map draws a "Y" and ◀ / ▶ at 京急蒲田 open the branch picker.
// Station numbers and transfers follow rosen-zu.net (KK12–KK17 are the 空港線, KK21–KK26 the 大師線, so the main
// line skips them; the 空港線 numbers are on its branch). 泉岳寺 is a Toei station (A07) where the main line starts; it keeps its A number.
window.LINE = {
  code: "KK", ja: "京急本線・空港線", key: "kk", loop: false, done: "全駅！",
  map: { type: "fit", even: 1, rot: 29, H: 1300, padT: 40, padB: 60, padX: 190, side: "l", hW: 560, hPadX: 58, hLabel: 80, hAngle: 45, hGap: 30 }
};

// Transfer lines only this page uses.
for (const [k, v] of Object.entries({
  KKD: { kind: "fill", code: "KK", color: "#00a3d9", ja: "京急大師線", en: "Keikyū Daishi Line" }
})) if (!window.LINES[k]) window.LINES[k] = v;

// Display names for the melody files in ../audio/melodies/ (no recordings yet, see below).
window.MELODIES = {
  akaidensha: "赤い電車 (くるり)", jinseiiroiro: "人生いろいろ", kusakeiba: "草競馬", iiyudana: "いい湯だな",
  yumedeaetara: "夢で逢えたら", uewomuitekk: "上を向いて歩こう (京急川崎)", newyorknewyork: "ニューヨーク・ニューヨーク",
  bluelightyokohama: "ブルー・ライト・ヨコハマ"
};

// Keikyu's station melodies are 接近メロディ (they play as a train approaches), not departure melodies; the other
// stations play the standard Keikyu chime. Titles per Keikyu's release of 16 Nov 2020 (and the 2008 launch news):
// 品川 赤い電車, 青物横丁 人生いろいろ, 立会川 草競馬, 平和島 いい湯だな, 京急蒲田 夢で逢えたら, 京急川崎 上を向いて歩こう,
// 生麦 ニューヨーク・ニューヨーク (2012), 横浜 ブルー・ライト・ヨコハマ. No melody recordings yet, so every `mel` is
// null. Announcements: William's final audio folder (2026-12-12), one for every station.
// Announcements: "../audio/announcements/keikyu-line/NN - <en>.mp3", NN = position in riding order (01 泉岳寺, 02 品川 … 26 横浜, then the 空港線 27 糀谷 … 32 羽田空港第1・第2ターミナル).
// Melodies (2026-12-13): William's departure-melody folder. `mel` is the tune heard riding ▶, `back` riding ◀ (where the two differ).
Object.assign(window.MELODIES, {
  "kk-225005": "六つのレントラー舞曲 (standard approach melody)",
  "kk-46c89f": "New York,New York V1 (接近メロディ)",
  "kk-5e61eb": "ブルーライト・ヨコハマ AメロVer. (接近メロディ)",
  "kk-70e67d": "パプリカ Ver.A (接近メロディ)"
});
window.STATIONS = [
  { n: 7,  pre: "A", ja: "泉岳寺", en: "Sengakuji",          code: "",    lat: 35.6386, lon: 139.7401, mel: null, tr: ["A"], thru: ["A"] },
  { n: 1,  ja: "品川",         en: "Shinagawa",          code: "SGW", lat: 35.6285, lon: 139.7387, mel: "akaidensha", tr: ["SKT", "JY", "JK", "JT", "JO"] },
  { n: 2,  ja: "北品川",       en: "Kita-shinagawa",     code: "",    lat: 35.6224, lon: 139.7392, mel: "kk-225005", tr: [] },
  { n: 3,  ja: "新馬場",       en: "Shimbamba",          code: "",    lat: 35.6176, lon: 139.7418, mel: "kk-225005", tr: [] },
  { n: 4,  ja: "青物横丁",     en: "Aomono-yokocho",     code: "",    lat: 35.6094, lon: 139.7429, mel: "jinseiiroiro", tr: [] },
  { n: 5,  ja: "鮫洲",         en: "Samezu",             code: "",    lat: 35.6051, lon: 139.7426, mel: "kk-225005", tr: [] },
  { n: 6,  ja: "立会川",       en: "Tachiaigawa",        code: "",    lat: 35.5985, lon: 139.7389, mel: "kusakeiba", tr: [] },
  { n: 7,  ja: "大森海岸",     en: "Omorikaigan",        code: "",    lat: 35.5878, lon: 139.7356, mel: "kk-225005", tr: [] },
  { n: 8,  ja: "平和島",       en: "Heiwajima",          code: "",    lat: 35.5788, lon: 139.7349, mel: "iiyudana", tr: [] },
  { n: 9,  ja: "大森町",       en: "Omorimachi",         code: "",    lat: 35.5723, lon: 139.7322, mel: "kk-225005", tr: [] },
  { n: 10, ja: "梅屋敷",       en: "Umeyashiki",         code: "",    lat: 35.5667, lon: 139.7284, mel: "kk-225005", tr: [] },
  { n: 11, ja: "京急蒲田",     en: "Keikyu-kamata",      code: "",    lat: 35.5608, lon: 139.7239, mel: "yumedeaetara", tr: [] },
  { n: 18, ja: "雑色",         en: "Zoshiki",            code: "",    lat: 35.5498, lon: 139.7148, mel: "kk-225005", tr: [] },
  { n: 19, ja: "六郷土手",     en: "Rokugodote",         code: "",    lat: 35.5407, lon: 139.7077, mel: "kk-225005", tr: [] },
  { n: 20, ja: "京急川崎",     en: "Keikyu-kawasaki",    code: "",    lat: 35.5326, lon: 139.7008, mel: "uewomuitekk", tr: ["KKD", "JK", "JT", "JN"] },
  { n: 27, ja: "八丁畷",       en: "Hatchonawate",       code: "",    lat: 35.5238, lon: 139.6900, mel: "kk-225005", tr: ["JN"] },
  { n: 28, ja: "鶴見市場",     en: "Tsurumi-ichiba",     code: "",    lat: 35.5180, lon: 139.6845, mel: "kk-225005", tr: [] },
  { n: 29, ja: "京急鶴見",     en: "Keikyu-tsurumi",     code: "",    lat: 35.5076, lon: 139.6779, mel: "kk-225005", tr: ["JK", "JI"] },
  { n: 30, ja: "花月総持寺",   en: "Kagetsu-sojiji",     code: "",    lat: 35.5017, lon: 139.6729, mel: "kk-225005", tr: [] },
  { n: 31, ja: "生麦",         en: "Namamugi",           code: "",    lat: 35.4946, lon: 139.6681, mel: "kk-46c89f", tr: [] },
  { n: 32, ja: "京急新子安",   en: "Keikyu-shinkoyasu",  code: "",    lat: 35.4867, lon: 139.6543, mel: "kk-225005", tr: ["JK"] },
  { n: 33, ja: "子安",         en: "Koyasu",             code: "",    lat: 35.4831, lon: 139.6450, mel: "kk-225005", tr: [] },
  { n: 34, ja: "神奈川新町",   en: "Kanagawa-shimmachi", code: "",    lat: 35.4808, lon: 139.6386, mel: "kk-225005", tr: [] },
  { n: 35, ja: "京急東神奈川", en: "Keikyu-higashi-kanagawa", code: "", lat: 35.4776, lon: 139.6331, mel: "kk-225005", tr: ["JK", "JH"] },
  { n: 36, ja: "神奈川",       en: "Kanagawa",           code: "",    lat: 35.4715, lon: 139.6274, mel: "kk-225005", tr: [] },
  { n: 37, ja: "横浜",         en: "Yokohama",           code: "YHM", lat: 35.4658, lon: 139.6223, mel: "kk-5e61eb", tr: ["JK", "JT", "JO", "JS", "JH", "TY", "MM", "SO", "YB"] },
  // 空港線, riding out from 京急蒲田
  { n: 12, side: "b", from: 11, leg: "空港線", ja: "糀谷",     en: "Kojiya",             code: "",    lat: 35.5545, lon: 139.7296, mel: "kk-225005", tr: [] },
  { n: 13, side: "t", ja: "大鳥居",       en: "Otorii",             code: "",    lat: 35.5525, lon: 139.7394, mel: "kk-225005", tr: [] },
  { n: 14, side: "b", ja: "穴守稲荷",     en: "Anamori-Inari",      code: "",    lat: 35.5503, lon: 139.7467, mel: "kk-225005", tr: [] },
  { n: 15, side: "t", ja: "天空橋",       en: "Tenkubashi",         code: "",    lat: 35.5489, lon: 139.7542, mel: "kk-225005", tr: ["MO"] },
  { n: 16, side: "r", ja: "羽田空港第3ターミナル", en: "Haneda Airport Terminal 3", code: "", lat: 35.5449, lon: 139.7672, mel: "kk-70e67d", tr: ["MO"] },
  { n: 17, side: "t", ja: "羽田空港第1・第2ターミナル", en: "Haneda Airport Terminal 1\u00b72", code: "", lat: 35.5498, lon: 139.7860, mel: "akaidensha", tr: ["MO"] }
];
window.LINE.annNo = (s) => window.STATIONS.indexOf(s) + 1;
