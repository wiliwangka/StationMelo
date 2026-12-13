// 沖縄都市モノレール ゆいレール 1 那覇空港 → 19 てだこ浦西 (north-east-bound order, 17.0 km, 19 stations). The stations
// are numbered without a letter, so LINE.code is "". Every station plays its own 沖縄民謡 arrival chime (案内チャイム);
// the tune names are in the audio checklist and go in MELODIES once the files are in.
// Read by ../shared/app.js. Coordinates from Wikidata (rounded). No railway transfers on Okinawa.
window.LINE = {
  code: "", ja: "ゆいレール", key: "yui", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.8, H: 760, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../audio/melodies/.
window.MELODIES = {
  "mel-536a3100": "谷茶前",
  "mel-40472175": "花の風車 (到着チャイム)",
  "mel-e65e13e3": "小禄豊見城 (到着チャイム)",
  "mel-b9c8389e": "じんじん (到着チャイム)",
  "mel-5d445d90": "唐船ドーイ (到着チャイム)",
  "mel-adcc5b0a": "海ぬちんぼーら (到着チャイム)",
  "mel-52e3d25a": "てぃんさぐぬ花 (到着チャイム)",
  "mel-1a7530d9": "ちんぬくじゅうしぃ (到着チャイム)",
  "mel-32aba392": "いちゅび小節",
  "mel-06bf3907": "安里屋ユンタ (到着チャイム)",
  "mel-66e4906c": "だんじゅかりゆし (到着チャイム)",
  "mel-764dc8d9": "月ぬ美しゃ (到着チャイム)",
  "mel-4302a035": "クイチャー (到着チャイム)",
  "mel-55f14e33": "芭蕉布 (到着チャイム)",
  "mel-52a1dad6": "赤田首里殿内",
  "mel-14cd7ff0": "ちょんちょんキジムナー (到着チャイム)",
  "mel-93922816": "はべら節 (到着チャイム)",
  "mel-824ac2e1": "めでたい節 (到着チャイム)",
  "mel-24b1a50a": "ヒヤミカチ節",
};

// Announcements: William's final audio folder (2026-12-12); てだこ浦西 has none (`ann: false`).
// Announcements: "../audio/announcements/yui-rail/NN - <en>.mp3", NN = station number (01 那覇空港 … 19 てだこ浦西).
window.STATIONS = [
  { n: 1,  ja: "那覇空港",   en: "Naha Airport",       code: "", lat: 26.2069, lon: 127.6522, mel: "mel-536a3100", tr: [] },
  { n: 2,  ja: "赤嶺",       en: "Akamine",            code: "", lat: 26.1932, lon: 127.6600, mel: "mel-40472175", tr: [] },
  { n: 3,  ja: "小禄",       en: "Oroku",              code: "", lat: 26.1966, lon: 127.6670, mel: "mel-e65e13e3", tr: [] },
  { n: 4,  ja: "奥武山公園", en: "Onoyama-koen",       code: "", lat: 26.2008, lon: 127.6750, mel: "mel-b9c8389e", tr: [] },
  { n: 5,  ja: "壺川",       en: "Tsubogawa",          code: "", lat: 26.2058, lon: 127.6780, mel: "mel-5d445d90", tr: [] },
  { n: 6,  ja: "旭橋",       en: "Asahibashi",         code: "", lat: 26.2119, lon: 127.6750, mel: "mel-adcc5b0a", tr: [] },
  { n: 7,  ja: "県庁前",     en: "Kencho-mae",         code: "", lat: 26.2144, lon: 127.6790, mel: "mel-52e3d25a", tr: [] },
  { n: 8,  ja: "美栄橋",     en: "Miebashi",           code: "", lat: 26.2192, lon: 127.6840, mel: "mel-1a7530d9", tr: [] },
  { n: 9,  ja: "牧志",       en: "Makishi",            code: "", lat: 26.2172, lon: 127.6930, mel: "mel-32aba392", tr: [] },
  { n: 10, ja: "安里",       en: "Asato",              code: "", lat: 26.2167, lon: 127.6960, mel: "mel-06bf3907", tr: [] },
  { n: 11, ja: "おもろまち", en: "Omoromachi",         code: "", lat: 26.2227, lon: 127.6985, mel: "mel-66e4906c", tr: [] },
  { n: 12, ja: "古島",       en: "Furujima",           code: "", lat: 26.2309, lon: 127.7030, mel: "mel-764dc8d9", tr: [] },
  { n: 13, ja: "市立病院前", en: "Shiritsu-byoin-mae", code: "", lat: 26.2275, lon: 127.7100, mel: "mel-4302a035", tr: [] },
  { n: 14, ja: "儀保",       en: "Gibo",               code: "", lat: 26.2246, lon: 127.7190, mel: "mel-55f14e33", tr: [] },
  { n: 15, ja: "首里",       en: "Shuri",              code: "", lat: 26.2192, lon: 127.7255, mel: "mel-52a1dad6", tr: [] },
  { n: 16, ja: "石嶺",       en: "Ishimine",           code: "", lat: 26.2269, lon: 127.7289, mel: "mel-14cd7ff0", tr: [] },
  { n: 17, ja: "経塚",       en: "Kyozuka",            code: "", lat: 26.2366, lon: 127.7283, mel: "mel-93922816", tr: [] },
  { n: 18, ja: "浦添前田",   en: "Urasoe-Maeda",       code: "", lat: 26.2439, lon: 127.7322, mel: "mel-824ac2e1", tr: [] },
  { n: 19, ann: false, ja: "てだこ浦西", en: "Tedako-Uranishi",    code: "", lat: 26.2418, lon: 127.7421, mel: "mel-24b1a50a", tr: [] }
];
