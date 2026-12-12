// 京急本線 泉岳寺 (A07) → KK01 品川 → KK37 横浜, 下り order. Read by ../shared/app.js. Coordinates are approximate.
// The page stops at 横浜 by request: the main line beyond it (KK38 戸部 – KK64 浦賀) is not on the site.
// Station numbers and transfers follow rosen-zu.net (KK12–KK17 are the 空港線, KK21–KK26 the 大師線, so the main
// line skips them). 泉岳寺 is a Toei station (A07) where the main line starts; it keeps its A number.
window.LINE = {
  code: "KK", ja: "京急本線", key: "kk", loop: false, done: "全駅！",
  map: { type: "fit", even: 1, H: 900, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 58, hLabel: 80, hAngle: 45, hGap: 30 }
};

// Transfer lines only this page uses.
for (const [k, v] of Object.entries({
  KKA: { kind: "fill", code: "KK", color: "#00a3d9", ja: "京急空港線", en: "Keikyū Airport Line" },
  KKD: { kind: "fill", code: "KK", color: "#00a3d9", ja: "京急大師線", en: "Keikyū Daishi Line" }
})) if (!window.LINES[k]) window.LINES[k] = v;

// Display names for the melody files in ../audio/melodies/ (none on the site yet, see below).
window.MELODIES = {
  akaidensha: "赤い電車 (くるり)", jinseiiroiro: "人生いろいろ", kusakeiba: "草競馬", iiyudana: "いい湯だな",
  yumedeaetara: "夢で逢えたら", uewomuitekk: "上を向いて歩こう (京急川崎)", newyorknewyork: "ニューヨーク・ニューヨーク",
  bluelightyokohama: "ブルー・ライト・ヨコハマ"
};

// Keikyu's station melodies are 接近メロディ (they play as a train approaches), not departure melodies; the other
// stations play the standard Keikyu chime. Titles per Keikyu's release of 16 Nov 2020 (and the 2008 launch news):
// 品川 赤い電車, 青物横丁 人生いろいろ, 立会川 草競馬, 平和島 いい湯だな, 京急蒲田 夢で逢えたら, 京急川崎 上を向いて歩こう,
// 生麦 ニューヨーク・ニューヨーク (2012), 横浜 ブルー・ライト・ヨコハマ. No audio on the site yet, so every `mel` is
// null and every `ann` is false. Once William's files are in, set `mel` and drop `ann: false`.
// Announcements: "../audio/announcements/keikyu-line/NN - <en>.mp3", NN = position in riding order (01 泉岳寺, 02 品川 … 26 横浜).
window.STATIONS = [
  { n: 7,  ann: false, pre: "A", ja: "泉岳寺", en: "Sengakuji",          code: "",    lat: 35.6386, lon: 139.7401, mel: null, tr: ["A"], thru: ["A"] },
  { n: 1,  ann: false, ja: "品川",         en: "Shinagawa",          code: "SGW", lat: 35.6285, lon: 139.7387, mel: null, tr: ["SKT", "JY", "JK", "JT", "JO"] },
  { n: 2,  ann: false, ja: "北品川",       en: "Kita-shinagawa",     code: "",    lat: 35.6224, lon: 139.7392, mel: null, tr: [] },
  { n: 3,  ann: false, ja: "新馬場",       en: "Shimbamba",          code: "",    lat: 35.6176, lon: 139.7418, mel: null, tr: [] },
  { n: 4,  ann: false, ja: "青物横丁",     en: "Aomono-yokocho",     code: "",    lat: 35.6094, lon: 139.7429, mel: null, tr: [] },
  { n: 5,  ann: false, ja: "鮫洲",         en: "Samezu",             code: "",    lat: 35.6051, lon: 139.7426, mel: null, tr: [] },
  { n: 6,  ann: false, ja: "立会川",       en: "Tachiaigawa",        code: "",    lat: 35.5985, lon: 139.7389, mel: null, tr: [] },
  { n: 7,  ann: false, ja: "大森海岸",     en: "Omorikaigan",        code: "",    lat: 35.5878, lon: 139.7356, mel: null, tr: [] },
  { n: 8,  ann: false, ja: "平和島",       en: "Heiwajima",          code: "",    lat: 35.5788, lon: 139.7349, mel: null, tr: [] },
  { n: 9,  ann: false, ja: "大森町",       en: "Omorimachi",         code: "",    lat: 35.5723, lon: 139.7322, mel: null, tr: [] },
  { n: 10, ann: false, ja: "梅屋敷",       en: "Umeyashiki",         code: "",    lat: 35.5667, lon: 139.7284, mel: null, tr: [] },
  { n: 11, ann: false, ja: "京急蒲田",     en: "Keikyu-kamata",      code: "",    lat: 35.5608, lon: 139.7239, mel: null, tr: ["KKA"] },
  { n: 18, ann: false, ja: "雑色",         en: "Zoshiki",            code: "",    lat: 35.5498, lon: 139.7148, mel: null, tr: [] },
  { n: 19, ann: false, ja: "六郷土手",     en: "Rokugodote",         code: "",    lat: 35.5407, lon: 139.7077, mel: null, tr: [] },
  { n: 20, ann: false, ja: "京急川崎",     en: "Keikyu-kawasaki",    code: "",    lat: 35.5326, lon: 139.7008, mel: null, tr: ["KKD", "JK", "JT", "JN"] },
  { n: 27, ann: false, ja: "八丁畷",       en: "Hatchonawate",       code: "",    lat: 35.5238, lon: 139.6900, mel: null, tr: ["JN"] },
  { n: 28, ann: false, ja: "鶴見市場",     en: "Tsurumi-ichiba",     code: "",    lat: 35.5180, lon: 139.6845, mel: null, tr: [] },
  { n: 29, ann: false, ja: "京急鶴見",     en: "Keikyu-tsurumi",     code: "",    lat: 35.5076, lon: 139.6779, mel: null, tr: ["JK", "JI"] },
  { n: 30, ann: false, ja: "花月総持寺",   en: "Kagetsu-sojiji",     code: "",    lat: 35.5017, lon: 139.6729, mel: null, tr: [] },
  { n: 31, ann: false, ja: "生麦",         en: "Namamugi",           code: "",    lat: 35.4946, lon: 139.6681, mel: null, tr: [] },
  { n: 32, ann: false, ja: "京急新子安",   en: "Keikyu-shinkoyasu",  code: "",    lat: 35.4867, lon: 139.6543, mel: null, tr: ["JK"] },
  { n: 33, ann: false, ja: "子安",         en: "Koyasu",             code: "",    lat: 35.4831, lon: 139.6450, mel: null, tr: [] },
  { n: 34, ann: false, ja: "神奈川新町",   en: "Kanagawa-shimmachi", code: "",    lat: 35.4808, lon: 139.6386, mel: null, tr: [] },
  { n: 35, ann: false, ja: "京急東神奈川", en: "Keikyu-higashi-kanagawa", code: "", lat: 35.4776, lon: 139.6331, mel: null, tr: ["JK", "JH"] },
  { n: 36, ann: false, ja: "神奈川",       en: "Kanagawa",           code: "",    lat: 35.4715, lon: 139.6274, mel: null, tr: [] },
  { n: 37, ann: false, ja: "横浜",         en: "Yokohama",           code: "YHM", lat: 35.4658, lon: 139.6223, mel: null, tr: ["JK", "JT", "JO", "JS", "JH", "TY", "MM", "SO", "YB"] }
];
window.LINE.annNo = (s) => window.STATIONS.indexOf(s) + 1;
