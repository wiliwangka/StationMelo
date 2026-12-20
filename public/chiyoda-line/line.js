// 東京メトロ千代田線, ridden 代々木上原方面: C20 北綾瀬 → C19 綾瀬 → C01 代々木上原 (the direction William recorded). Read by ../shared/app.js.
// 北綾瀬 (C20) sits on the short 綾瀬–北綾瀬 branch; it is shown as the first stop, before 綾瀬.
// Coordinates are approximate. Transfers follow Tokyo Metro's station pages.
window.LINE = {
  code: "C", ja: "千代田線", key: "chiyoda", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.85, H: 1000, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 40, hLabel: 80, hGap: 30 }
};

// Transfer lines not in ../shared/lines.js yet (kept here so parallel line pages don't clash).
window.LINES.TSK = window.LINES.TSK || { kind: "fill", code: "TS", color: "#0f6cc3", ja: "東武スカイツリーライン", en: "Tōbu Skytree Line" };

// Display names for the departure-melody files in ../audio/melodies/.
window.MELODIES = {
  "c-d440ca": "スニーカー",
  "c-040c46": "ショウが始まるよ",
  "godzilla-305ec4": "ゴジラのテーマ B",
  "godzilla-e1c872": "ゴジラのテーマ C",
  eidanbuzzer: "営団ブザー", wakabanosanpomichi: "若葉の散歩道", cattleya: "カトレアの花束", mittsunonegai: "三つの願い",
  kiminonahakibo: "君の名は希望 サビVer.", kittomataaeru: "きっと、また会える", peppermint: "ペパーミント",
  odayakanagogo: "穏やかな午後を", sneaker: "スニーカー", mizunowaltz: "水のワルツ", anatatoisshonara: "あなたと一緒なら",
  subarashikideai: "すばらしき出会い", midorinoskip: "緑のスキップ", hottohitoiki: "ほっと一息",
  furukiotazunete: "古きをたずねて", kaerimichi: "帰り道", natsukodachi: "夏木立", amegaagattayo: "雨が上がったよ",
  chitosemidori: "千歳緑"
};
// Display names for the other melody files cut from William's 東京メトロ 全発車メロディ集 recording (both directions).
Object.assign(window.MELODIES, {
  tokiwagi: "常磐木", tsukiyonocarnival: "月夜のカーニバル", highheelparade: "ハイヒールパレード", kiminonahakiboi: "君の名は希望 イントロVer.",
  peridot: "ペリドット", kibowonosete: "希望を乗せて", memoir: "memoir", showgahajimaruyo: "ショウが始まるよ", hashiwowatareba: "橋を渡れば",
  hikarinocatenary: "光のカテナリー", mosaic: "モザイク", kokon: "古今", hanadayori: "花便り", retrourban: "Retro Urban",
  sodasui: "ソーダ水", kibunwaswing: "気分はスイング", senryoku: "閃緑", ichimatsumoyo: "市松模様", akane: "茜", prettytown: "プリティ・タウン"
});


// `mel` = melody on the 代々木上原方面 (A線) platform (綾瀬: 1番線 閃緑), from William's 全発車メロディ集 recording. Melodies replaced the 営団ブザー in 2018 (乃木坂 in 2016), so no
// station has an older melody to fall back to; 代々木上原 (Odakyū-run) and 北千住 still use the buzzer
// (not recorded yet, so no melody). The 綾瀬方面 (B線) files are in ../audio/melodies/ too.
// 代々木上原方面 (A線) platforms (now `mel`): 代々木公園 常磐木, 明治神宮前 月夜のカーニバル, 表参道 ハイヒールパレード,
// 乃木坂 君の名は希望 イントロVer., 赤坂 ペリドット, 国会議事堂前 希望を乗せて, 霞ケ関 memoir, 日比谷 ショウが始まるよ,
// 二重橋前 橋を渡れば, 大手町 光のカテナリー, 新御茶ノ水 モザイク, 湯島 古今, 根津 花便り, 千駄木 Retro Urban,
// 西日暮里 ソーダ水, 町屋 気分はスイング, 綾瀬 閃緑 / 市松模様 (0番 茜, 4番 プリティ・タウン). 北綾瀬 has only 千歳緑.
// Announcement for a station = William's 綾瀬→代々木上原 recording arriving there ("次は…"); 北綾瀬 and 綾瀬 have none
// (the ride starts at 綾瀬; its departure announcement is at the start of 18 - Kita-Senju).
// The file is "../audio/announcements/chiyoda-line/NN - <en>.mp3".
window.STATIONS = [
  { n: 20, ja: "北綾瀬",       en: "Kita-Ayase",           code: "",    lat: 35.7773, lon: 139.8317, mel: "chitosemidori", tr: [] },
  { n: 19, ja: "綾瀬",         en: "Ayase",                code: "",    lat: 35.7622, lon: 139.8250, mel: "senryoku", back: "akane", plats: [{ no: "1", dir: 1, mel: "senryoku" }, { no: "2", dir: 1, mel: "ichimatsumoyo" }, { no: "0", dir: -1, mel: "akane" }, { no: "3", dir: -1, mel: "amegaagattayo" }, { no: "4", dir: -1, mel: "prettytown" }], tr: ["JJ"] },
  { n: 18, ja: "北千住",       en: "Kita-Senju",           code: "",    lat: 35.7497, lon: 139.8053, mel: null, tr: ["JJ", "H", "TSK", "TX"] },
  { n: 17, ja: "町屋",         en: "Machiya",              code: "",    lat: 35.7425, lon: 139.7807, mel: "kibunwaswing", back: "natsukodachi", tr: ["KS", "SA"] },
  { n: 16, ja: "西日暮里",     en: "Nishi-Nippori",        code: "",    lat: 35.7320, lon: 139.7668, mel: "sodasui", back: "kaerimichi", tr: ["JY", "JK", "NT"] },
  { n: 15, ja: "千駄木",       en: "Sendagi",              code: "",    lat: 35.7253, lon: 139.7630, mel: "retrourban", back: "furukiotazunete", tr: [] },
  { n: 14, ja: "根津",         en: "Nezu",                 code: "",    lat: 35.7176, lon: 139.7660, mel: "hanadayori", back: "hottohitoiki", tr: [] },
  { n: 13, ja: "湯島",         en: "Yushima",              code: "",    lat: 35.7079, lon: 139.7708, mel: "kokon", back: "midorinoskip", tr: [] },
  { n: 12, ja: "新御茶ノ水",   en: "Shin-Ochanomizu",      code: "",    lat: 35.6967, lon: 139.7656, mel: "mosaic", back: "subarashikideai", tr: ["M", "S", "JC", "JB"] },
  { n: 11, ja: "大手町",       en: "Otemachi",             code: "",    lat: 35.6862, lon: 139.7638, mel: "hikarinocatenary", back: "anatatoisshonara", tr: ["M", "T", "Z", "I"] },
  { n: 10, ja: "二重橋前",     en: "Nijubashimae",         code: "",    lat: 35.6805, lon: 139.7616, mel: "hashiwowatareba", back: "mizunowaltz", tr: [] },
  { n: 9,  ja: "日比谷",       en: "Hibiya",               code: "",    lat: 35.6741, lon: 139.7597, mel: "godzilla-305ec4", back: "godzilla-e1c872", old: "c-040c46", oldBack: "c-d440ca", tr: ["H", "I", "Y", "JY", "JK"] },
  { n: 8,  ja: "霞ケ関",       en: "Kasumigaseki",         code: "",    lat: 35.6733, lon: 139.7509, mel: "memoir", back: "odayakanagogo", tr: ["M", "H"] },
  { n: 7,  ja: "国会議事堂前", en: "Kokkai-Gijidomae",     code: "",    lat: 35.6740, lon: 139.7450, mel: "kibowonosete", back: "peppermint", tr: ["M", "G", "N"] },
  { n: 6,  ja: "赤坂",         en: "Akasaka",              code: "",    lat: 35.6720, lon: 139.7365, mel: "peridot", back: "kittomataaeru", tr: [] },
  { n: 5,  ja: "乃木坂",       en: "Nogizaka",             code: "",    lat: 35.6664, lon: 139.7264, mel: "kiminonahakiboi", back: "kiminonahakibo", tr: [] },
  { n: 4,  ja: "表参道",       en: "Omote-Sando", side: "l",        code: "",    lat: 35.6652, lon: 139.7123, mel: "highheelparade", back: "mittsunonegai", tr: ["G", "Z"] },
  { n: 3,  ja: "明治神宮前",   en: "Meiji-Jingumae",       code: "",    lat: 35.6686, lon: 139.7056, mel: "tsukiyonocarnival", back: "cattleya", tr: ["F", "JY"] },
  { n: 2,  ja: "代々木公園",   en: "Yoyogi-Koen",          code: "",    lat: 35.6693, lon: 139.6900, mel: "tokiwagi", back: "wakabanosanpomichi", tr: [] },
  { n: 1,  ja: "代々木上原", en: "Yoyogi-Uehara",       code: "",    lat: 35.6690, lon: 139.6797, mel: null, tr: ["OH"], thru: ["OH"] }
];
