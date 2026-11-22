// 東急世田谷線 SG01 三軒茶屋 → SG10 下高井戸 (a two-car light rail line).
// Read by ../shared/app.js. Coordinates and station numbers from the station_database open data (rounded).
window.LINE = {
  code: "SG", ja: "東急世田谷線", key: "sg", loop: false, done: "全駅！",
  annNo: (s) => window.STATIONS.indexOf(s) + 1,
  map: { type: "fit", even: 0.8, H: 600, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 16 }
};

// Display names for the melody files in ../shared/melodies/ (none on the site yet).
window.MELODIES = {};

// No audio on the site yet, so every `mel` is null and every `ann` is false. Melodies: no per-station source checked yet (please check).
// Once William's files are in, set `mel` to the file name (without .mp3) and drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = position in riding order (01 三軒茶屋 … 10 下高井戸).
window.STATIONS = [
  { n: 1,    ann: false, ja: "三軒茶屋", en: "Sangen-jaya", code: "", lat: 35.6437, lon: 139.6702, mel: null, tr: ["DT"] },
  { n: 2,    ann: false, ja: "西太子堂", en: "Nishi-taishido", code: "", lat: 35.6445, lon: 139.6664, mel: null, tr: [] },
  { n: 3,    ann: false, ja: "若林", en: "Wakabayashi", code: "", lat: 35.6459, lon: 139.6599, mel: null, tr: [] },
  { n: 4,    ann: false, ja: "松陰神社前", en: "Shoin-jinja-mae", code: "", lat: 35.6439, lon: 139.6552, mel: null, tr: [] },
  { n: 5,    ann: false, ja: "世田谷", en: "Setagaya", code: "", lat: 35.6436, lon: 139.6509, mel: null, tr: [] },
  { n: 6,    ann: false, ja: "上町", en: "Kamimachi", code: "", lat: 35.6437, lon: 139.6463, mel: null, tr: [] },
  { n: 7,    ann: false, ja: "宮の坂", en: "Miyanosaka", code: "", lat: 35.6475, lon: 139.6449, mel: null, tr: [] },
  { n: 8,    ann: false, ja: "山下", en: "Yamashita", code: "", lat: 35.6538, lon: 139.6465, mel: null, tr: [] },
  { n: 9,    ann: false, ja: "松原", en: "Matsubara", code: "", lat: 35.6600, lon: 139.6420, mel: null, tr: [] },
  { n: 10,   ann: false, ja: "下高井戸", en: "Shimo-takaido", code: "", lat: 35.6662, lon: 139.6414, mel: null, tr: ["KO"] }
];
