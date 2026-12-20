// 東京メトロ半蔵門線, ridden 渋谷方面: Z14 押上 → Z01 渋谷 (the direction William recorded). Read by ../shared/app.js.
// Coordinates are approximate. Transfers follow Tokyo Metro's station pages (out-of-station walks included:
// 永田町 ↔ 赤坂見附, 大手町 ↔ JR 東京 is left out, 三越前 ↔ JR 新日本橋).
window.LINE = {
  code: "Z", ja: "半蔵門線", key: "hanzomon", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.7, H: 800, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 52, hLabel: 80, hGap: 32 }
};

// Transfer lines first used on this page (kept here so the shared dictionary stays small).
Object.assign(window.LINES, {
  TSK: { kind: "fill", code: "TS", color: "#0f6cc3", ja: "東武スカイツリーライン", en: "Tōbu Skytree Line" }
});

// Display names for the departure-melody files in ../audio/melodies/.
window.MELODIES = {
  kunpu: "薫風", entrance: "エントランス", savarin: "サヴァラン", asahinoshower: "朝陽のシャワー",
  kyomodokokade: "今日もどこかで", reimei: "黎明", kotobukisanbaso: "寿式三番叟", tentsutsu: "てんつつ",
  senseofwonder: "センスオブワンダー", teototte: "手を取って", bookmark: "ブックマーク", yusuzumi: "夕涼み",
  mercury: "マーキュリー", metrodego: "メトロでGo!", oedonihonbashie: "お江戸日本橋 E", oedonihonbashif: "お江戸日本橋 F",
  kawanohe: "川の辺", shichikunomichi: "糸竹の道", cutglass: "カットグラス", mangekyo: "万華鏡",
  shinkokyu: "深呼吸", hanagasumi: "花霞", kosaitoshi: "光彩都市", samidare: "五月雨",
  shiden: "紫電", library: "ライブラリー", miageruzorani: "見上げる空に", startup: "スタートアップ"
};
// Display names for the other melody files cut from William's 東京メトロ 全発車メロディ集 recording (both directions).
Object.assign(window.MELODIES, {
  oedonihonbashif: "お江戸日本橋 Ver.F", oedonihonbashie: "お江戸日本橋 Ver.E"
});


// `mel` = file in ../audio/melodies/ (without .mp3), or null while we don't have the recording yet.
// What the stations play (researched Nov 2026, see the PR and the audio checklist CSV):
// - Until Sept 2018 the line used departure bells only. From 2018-09-08 (青山一丁目 first, the rest from 09-13)
//   every Tokyo Metro station got its own melodies by スイッチ (Tokyo Metro press release, railf.jp), two per
//   station, one per platform. No station has a former melody, so there is no ⇄ 別メロ on this page.
// - 半蔵門: 押上方面 「寿式三番叟」 (文楽), 渋谷方面 「てんつつ」 (歌舞伎 黒御簾音楽), supervised by 国立劇場.
// - 三越前: 「お江戸日本橋」 (E / F arrangements), like 銀座線 三越前・日本橋 and 東西線 日本橋.
// - William's 全発車メロディ集 recording confirms the platforms: 渋谷方面 (B線) 薫風, サヴァラン, 今日もどこかで, てんつつ,
//   センスオブワンダー, ブックマーク, マーキュリー, お江戸日本橋 E, 川の辺, カットグラス, 深呼吸, 光彩都市; 押上 1番線 紫電
//   (2番線 ライブラリー, 3番線 見上げる空に, 4番線 スタートアップ toward 押上). `mel` = the 渋谷方面 tune; the 押上方面 files are in
//   ../audio/melodies/ too.
// - 渋谷 is managed by 東急 (shared with 田園都市線): no melody, the Tokyu departure bell.
// The announcement file is "../audio/announcements/hanzomon-line/NN - <en>.mp3": William's 押上→渋谷 recording approaching station NN.
// 押上 has none of its own (its departure announcement is at the start of 13 - Kinshicho).
window.STATIONS = [
  { n: 14, ja: "押上",       en: "Oshiage",            code: "",    lat: 35.7104, lon: 139.8133, mel: "shiden", back: "startup", plats: [{ no: "1", dir: 1, mel: "shiden" }, { no: "2", dir: 1, mel: "library" }, { no: "3", dir: 1, mel: "miageruzorani" }, { no: "4", dir: -1, mel: "startup" }], tr: ["A", "KS", "TSK"], thru: ["TSK"] },
  { n: 13, ja: "錦糸町",     en: "Kinshicho",          code: "",    lat: 35.6969, lon: 139.8139, mel: "kosaitoshi", back: "samidare", tr: ["JB", "JO"] },
  { n: 12, ja: "住吉",       en: "Sumiyoshi",          code: "",    lat: 35.6894, lon: 139.8157, mel: "shinkokyu", back: "hanagasumi", tr: ["S"] },
  { n: 11, ja: "清澄白河",   en: "Kiyosumi-shirakawa", code: "",    lat: 35.6818, lon: 139.7990, mel: "cutglass", back: "mangekyo", tr: ["E"] },
  { n: 10, ja: "水天宮前",   en: "Suitengumae",        code: "",    lat: 35.6828, lon: 139.7856, mel: "kawanohe", back: "shichikunomichi", tr: [] },
  { n: 9,  ja: "三越前",     en: "Mitsukoshimae",      code: "",    lat: 35.6853, lon: 139.7730, mel: "oedonihonbashie", back: "oedonihonbashif", tr: ["G", "JO"] },
  { n: 8,  ja: "大手町",     en: "Otemachi",           code: "",    lat: 35.6862, lon: 139.7660, mel: "mercury", back: "metrodego", tr: ["M", "T", "C", "I"] },
  { n: 7,  ja: "神保町",     en: "Jimbocho",           code: "",    lat: 35.6959, lon: 139.7577, mel: "bookmark", back: "yusuzumi", tr: ["I", "S"] },
  { n: 6,  ja: "九段下",     en: "Kudanshita",         code: "",    lat: 35.6955, lon: 139.7514, mel: "senseofwonder", back: "teototte", tr: ["T", "S"] },
  { n: 5,  ja: "半蔵門",     en: "Hanzomon",           code: "",    lat: 35.6857, lon: 139.7417, mel: "tentsutsu", back: "kotobukisanbaso", tr: [] },
  { n: 4,  ja: "永田町",     en: "Nagatacho",          code: "",    lat: 35.6786, lon: 139.7404, mel: "kyomodokokade", back: "reimei", tr: ["Y", "N", "G", "M"] },
  { n: 3,  ja: "青山一丁目", en: "Aoyama-itchome",     code: "",    lat: 35.6727, lon: 139.7240, mel: "savarin", back: "asahinoshower", tr: ["G", "E"] },
  { n: 2,  ja: "表参道",     en: "Omote-sando",        code: "",    lat: 35.6652, lon: 139.7123, mel: "kunpu", back: "entrance", tr: ["G", "C"] },
  { n: 1,  ja: "渋谷",       en: "Shibuya",            code: "",    lat: 35.6590, lon: 139.7016, mel: null, tr: ["JY", "JA", "JS", "G", "F", "TY", "DT", "IN"], thru: ["DT"] }
];
