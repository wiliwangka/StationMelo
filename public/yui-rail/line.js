// 沖縄都市モノレール ゆいレール 1 那覇空港 → 19 てだこ浦西 (north-east-bound order, 17.0 km, 19 stations). The stations
// are numbered without a letter, so LINE.code is "". Every station plays its own 沖縄民謡 arrival chime (案内チャイム);
// the tune names are in the audio checklist and go in MELODIES once the files are in.
// Read by ../shared/app.js. Coordinates from Wikidata (rounded). No railway transfers on Okinawa.
window.LINE = {
  code: "", ja: "ゆいレール", key: "yui", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.8, H: 760, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../audio/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "../audio/announcements/yui-rail/NN - <en>.mp3", NN = station number (01 那覇空港 … 19 てだこ浦西).
window.STATIONS = [
  { n: 1,  ann: false, ja: "那覇空港",   en: "Naha Airport",       code: "", lat: 26.2069, lon: 127.6522, mel: null, tr: [] },
  { n: 2,  ann: false, ja: "赤嶺",       en: "Akamine",            code: "", lat: 26.1932, lon: 127.6600, mel: null, tr: [] },
  { n: 3,  ann: false, ja: "小禄",       en: "Oroku",              code: "", lat: 26.1966, lon: 127.6670, mel: null, tr: [] },
  { n: 4,  ann: false, ja: "奥武山公園", en: "Onoyama-koen",       code: "", lat: 26.2008, lon: 127.6750, mel: null, tr: [] },
  { n: 5,  ann: false, ja: "壺川",       en: "Tsubogawa",          code: "", lat: 26.2058, lon: 127.6780, mel: null, tr: [] },
  { n: 6,  ann: false, ja: "旭橋",       en: "Asahibashi",         code: "", lat: 26.2119, lon: 127.6750, mel: null, tr: [] },
  { n: 7,  ann: false, ja: "県庁前",     en: "Kencho-mae",         code: "", lat: 26.2144, lon: 127.6790, mel: null, tr: [] },
  { n: 8,  ann: false, ja: "美栄橋",     en: "Miebashi",           code: "", lat: 26.2192, lon: 127.6840, mel: null, tr: [] },
  { n: 9,  ann: false, ja: "牧志",       en: "Makishi",            code: "", lat: 26.2172, lon: 127.6930, mel: null, tr: [] },
  { n: 10, ann: false, ja: "安里",       en: "Asato",              code: "", lat: 26.2167, lon: 127.6960, mel: null, tr: [] },
  { n: 11, ann: false, ja: "おもろまち", en: "Omoromachi",         code: "", lat: 26.2227, lon: 127.6985, mel: null, tr: [] },
  { n: 12, ann: false, ja: "古島",       en: "Furujima",           code: "", lat: 26.2309, lon: 127.7030, mel: null, tr: [] },
  { n: 13, ann: false, ja: "市立病院前", en: "Shiritsu-byoin-mae", code: "", lat: 26.2275, lon: 127.7100, mel: null, tr: [] },
  { n: 14, ann: false, ja: "儀保",       en: "Gibo",               code: "", lat: 26.2246, lon: 127.7190, mel: null, tr: [] },
  { n: 15, ann: false, ja: "首里",       en: "Shuri",              code: "", lat: 26.2192, lon: 127.7255, mel: null, tr: [] },
  { n: 16, ann: false, ja: "石嶺",       en: "Ishimine",           code: "", lat: 26.2269, lon: 127.7289, mel: null, tr: [] },
  { n: 17, ann: false, ja: "経塚",       en: "Kyozuka",            code: "", lat: 26.2366, lon: 127.7283, mel: null, tr: [] },
  { n: 18, ann: false, ja: "浦添前田",   en: "Urasoe-Maeda",       code: "", lat: 26.2439, lon: 127.7322, mel: null, tr: [] },
  { n: 19, ann: false, ja: "てだこ浦西", en: "Tedako-Uranishi",    code: "", lat: 26.2418, lon: 127.7421, mel: null, tr: [] }
];
