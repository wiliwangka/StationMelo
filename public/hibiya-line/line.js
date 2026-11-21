// 東京メトロ日比谷線 (H01 中目黒 → H22 北千住), 北千住方面 order. Read by ../shared/app.js.
// Coordinates are approximate. Transfers follow Tokyo Metro's station pages.
window.LINE = {
  code: "H", ja: "日比谷線", key: "h", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.95, H: 900, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80 }
};

// Transfer lines only this page needs (kept here so the shared dictionary stays small).
Object.assign(window.LINES, {
  TSK: { kind: "fill", code: "TS", color: "#0f6cc3", ja: "東武スカイツリーライン", en: "Tōbu Skytree Line" }
});

// Display names for the departure-melody files in ../shared/melodies/. Tokyo Metro's own melodies (Switch),
// in use since 2020-02-07; 虎ノ門ヒルズ since it opened on 2020-06-06. 銀座 and 秋葉原 have local tunes.
window.MELODIES = {
  sparklingroad: "Sparkling Road", kibounochihe: "希望の地へ", patio: "patio", lovelymorning: "Lovely Morning",
  natsugumo: "夏雲", kyomoichinichi: "今日も一日", koenbiyori: "公園日和",
  ginzanokoid: "銀座の恋の物語 Ver.D", ginzanokoib: "銀座の恋の物語 Ver.B",
  nostalgia: "ノスタルジア", shiosai: "潮騒", kirameki: "煌めき", canopy: "キャノピー", otogizoshi: "御伽草子",
  mukogishi: "向こう岸", fortunecookied: "恋するフォーチュンクッキー Ver.D", fortunecookieb: "恋するフォーチュンクッキー Ver.B",
  yurerutamoto: "ゆれる袂", saaikuyo: "さあ、行くよ!", hanabira: "花びら", hoshimatsuri: "星まつり", prism: "プリズム"
};

// `mel` = 北千住方面 platform melody, `old` = the one it played before (銀座 Ver.B since 2016-04-08, 秋葉原 Ver.B since
// 2016-03-31, both replaced by Ver.D). Each station defaults to whichever is more unique on the line (William's rule).
// 中目黒 (Tōkyū-managed) and 北千住 (Tōbu-managed) still use the buzzer, so they have no melody.
// 中目黒方面 platforms: 恵比寿 アルテミス, 広尾 昼下がりのテラス, 六本木 セレンディピティ, 神谷町 昇って降りて, 虎ノ門ヒルズ 輝く都市,
// 霞ケ関 明日への序章, 日比谷 銀杏の下で, 銀座 銀座の恋の物語 Ver.C (旧 Ver.A), 東銀座 桃山, 築地 オールマイティー, 八丁堀 黄金虫のワルツ,
// 茅場町 スピネル, 人形町 そぞろ歩き, 小伝馬町 いつもの店で, 秋葉原 恋するフォーチュンクッキー Ver.C (旧 Ver.A), 仲御徒町 アッシュグレイ,
// 上野 Toy garden, 入谷 銀箭, 三ノ輪 タイムマシン, 南千住 桜の川堤. 日比谷 plays the Godzilla theme around Godzilla Day (Nov 3).
// Announcement for a station = William's 北千住方面 recording arriving there ("次は…"); 中目黒's is the opening one.
// The file is "train announcement/NN - <en>.mp3".
window.STATIONS = [
  { n: 1,  ja: "中目黒",       en: "Naka-meguro",      code: "",    lat: 35.6440, lon: 139.6990, mel: null, tr: ["TY"] },
  { n: 2,  ja: "恵比寿",       en: "Ebisu",            code: "",    lat: 35.6467, lon: 139.7101, mel: "sparklingroad", tr: ["JY", "JA", "JS"] },
  { n: 3,  ja: "広尾",         en: "Hiroo",            code: "",    lat: 35.6505, lon: 139.7222, mel: "kibounochihe", tr: [] },
  { n: 4,  ja: "六本木",       en: "Roppongi",         code: "",    lat: 35.6628, lon: 139.7314, mel: "patio", tr: ["E"] },
  { n: 5,  ja: "神谷町",       en: "Kamiyacho",        code: "",    lat: 35.6630, lon: 139.7450, mel: "lovelymorning", tr: [] },
  { n: 6,  ja: "虎ノ門ヒルズ", en: "Toranomon Hills",  code: "",    lat: 35.6669, lon: 139.7487, mel: "natsugumo", tr: ["G"] },
  { n: 7,  ja: "霞ケ関",       en: "Kasumigaseki",     code: "",    lat: 35.6735, lon: 139.7503, mel: "kyomoichinichi", tr: ["M", "C"] },
  { n: 8,  ja: "日比谷",       en: "Hibiya", side: "t", code: "",    lat: 35.6745, lon: 139.7600, mel: "koenbiyori", tr: ["C", "I", "Y", "JY", "JK"] },
  { n: 9,  ja: "銀座",         en: "Ginza", side: "b",  code: "",    lat: 35.6717, lon: 139.7640, mel: "ginzanokoid", old: "ginzanokoib", tr: ["G", "M", "Y"] },
  { n: 10, ja: "東銀座",       en: "Higashi-ginza", side: "t", code: "",    lat: 35.6694, lon: 139.7671, mel: "nostalgia", tr: ["A"] },
  { n: 11, ja: "築地",         en: "Tsukiji", side: "l", code: "",    lat: 35.6681, lon: 139.7722, mel: "shiosai", tr: [] },
  { n: 12, ja: "八丁堀",       en: "Hatchobori",       code: "",    lat: 35.6748, lon: 139.7778, mel: "kirameki", tr: ["JE"] },
  { n: 13, ja: "茅場町",       en: "Kayabacho",        code: "",    lat: 35.6798, lon: 139.7800, mel: "canopy", tr: ["T"] },
  { n: 14, ja: "人形町",       en: "Ningyocho", side: "l", code: "",    lat: 35.6864, lon: 139.7823, mel: "otogizoshi", tr: ["A"] },
  { n: 15, ja: "小伝馬町",     en: "Kodemmacho",       code: "",    lat: 35.6907, lon: 139.7782, mel: "mukogishi", tr: [] },
  { n: 16, ja: "秋葉原",       en: "Akihabara",        code: "",    lat: 35.6982, lon: 139.7748, mel: "fortunecookied", old: "fortunecookieb", tr: ["JY", "JK", "JB", "TX"] },
  { n: 17, ja: "仲御徒町",     en: "Naka-okachimachi", code: "",    lat: 35.7065, lon: 139.7766, mel: "yurerutamoto", tr: ["G", "E", "JY", "JK"] },
  { n: 18, ja: "上野",         en: "Ueno",             code: "",    lat: 35.7114, lon: 139.7774, mel: "saaikuyo", tr: ["SK", "JY", "JK", "JU", "JJ", "G", "KS"] },
  { n: 19, ja: "入谷",         en: "Iriya",            code: "",    lat: 35.7203, lon: 139.7843, mel: "hanabira", tr: [] },
  { n: 20, ja: "三ノ輪",       en: "Minowa",           code: "",    lat: 35.7294, lon: 139.7914, mel: "hoshimatsuri", tr: ["SA"] },
  { n: 21, ja: "南千住",       en: "Minami-senju",     code: "",    lat: 35.7330, lon: 139.7990, mel: "prism", tr: ["JJ", "TX"] },
  { n: 22, ja: "北千住",       en: "Kita-senju",       code: "",    lat: 35.7497, lon: 139.8048, mel: null, tr: ["JJ", "C", "TSK", "TX"] }
];
