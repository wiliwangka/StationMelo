// 東京メトロ半蔵門線 (Z01 渋谷 → Z14 押上), 押上方面 order. Read by ../shared/app.js.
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

// Display names for the departure-melody files in ../shared/melodies/.
window.MELODIES = {
  kunpu: "薫風", entrance: "エントランス", savarin: "サヴァラン", asahinoshower: "朝陽のシャワー",
  kyomodokokade: "今日もどこかで", reimei: "黎明", kotobukisanbaso: "寿式三番叟", tentsutsu: "てんつつ",
  senseofwonder: "センスオブワンダー", teototte: "手を取って", bookmark: "ブックマーク", yusuzumi: "夕涼み",
  mercury: "マーキュリー", metrodego: "メトロでGo!", oedonihonbashie: "お江戸日本橋 E", oedonihonbashif: "お江戸日本橋 F",
  kawanohe: "川の辺", shichikunomichi: "糸竹の道", cutglass: "カットグラス", mangekyo: "万華鏡",
  shinkokyu: "深呼吸", hanagasumi: "花霞", kosaitoshi: "光彩都市", samidare: "五月雨",
  shiden: "紫電", library: "ライブラリー", miageruzorani: "見上げる空に", startup: "スタートアップ"
};

// `mel` = file in ../shared/melodies/ (without .mp3), or null while we don't have the recording yet.
// What the stations play (researched Nov 2026, see the PR and the audio checklist CSV):
// - Until Sept 2018 the line used departure bells only. From 2018-09-08 (青山一丁目 first, the rest from 09-13)
//   every Tokyo Metro station got its own melodies by スイッチ (Tokyo Metro press release, railf.jp), two per
//   station, one per platform. No station has a former melody, so there is no ⇄ 別メロ on this page.
// - 半蔵門: 押上方面 「寿式三番叟」 (文楽), 渋谷方面 「てんつつ」 (歌舞伎 黒御簾音楽), supervised by 国立劇場.
// - 三越前: 「お江戸日本橋」 (E / F arrangements), like 銀座線 三越前・日本橋 and 東西線 日本橋.
// - Other names are from ekimero.com; which tune is on which platform is not confirmed, so `mel` will take the
//   first-listed one until we know the 押上方面 tune. 押上 lists four (紫電, ライブラリー, 見上げる空に, スタートアップ).
// - 渋谷 is managed by 東急 (shared with 田園都市線): no melody, the Tokyu departure bell.
// No recordings yet: every `mel` stays null until William's audio arrives. Planned file per station:
//   Z02 kunpu · Z03 savarin · Z04 kyomodokokade · Z05 kotobukisanbaso · Z06 senseofwonder · Z07 bookmark
//   Z08 mercury · Z09 oedonihonbashie · Z10 kawanohe · Z11 cutglass · Z12 shinkokyu · Z13 kosaitoshi · Z14 shiden
// The announcement file is "train announcement/NN - <en>.mp3": the approach to station NN from the one before
// (01 - Shibuya.mp3 is the departure announcement from 渋谷, if there is one).
window.STATIONS = [
  { n: 1,  ja: "渋谷",       en: "Shibuya",            code: "",    lat: 35.6590, lon: 139.7016, mel: null, tr: ["JY", "JA", "JS", "G", "F", "TY", "DT", "IN"] },
  { n: 2,  ja: "表参道",     en: "Omote-sando",        code: "",    lat: 35.6652, lon: 139.7123, mel: null, tr: ["G", "C"] },
  { n: 3,  ja: "青山一丁目", en: "Aoyama-itchome",     code: "",    lat: 35.6727, lon: 139.7240, mel: null, tr: ["G", "E"] },
  { n: 4,  ja: "永田町",     en: "Nagatacho",          code: "",    lat: 35.6786, lon: 139.7404, mel: null, tr: ["Y", "N", "G", "M"] },
  { n: 5,  ja: "半蔵門",     en: "Hanzomon",           code: "",    lat: 35.6857, lon: 139.7417, mel: null, tr: [] },
  { n: 6,  ja: "九段下",     en: "Kudanshita",         code: "",    lat: 35.6955, lon: 139.7514, mel: null, tr: ["T", "S"] },
  { n: 7,  ja: "神保町",     en: "Jimbocho",           code: "",    lat: 35.6959, lon: 139.7577, mel: null, tr: ["I", "S"] },
  { n: 8,  ja: "大手町",     en: "Otemachi",           code: "",    lat: 35.6862, lon: 139.7660, mel: null, tr: ["M", "T", "C", "I"] },
  { n: 9,  ja: "三越前",     en: "Mitsukoshimae",      code: "",    lat: 35.6853, lon: 139.7730, mel: null, tr: ["G", "JO"] },
  { n: 10, ja: "水天宮前",   en: "Suitengumae",        code: "",    lat: 35.6828, lon: 139.7856, mel: null, tr: [] },
  { n: 11, ja: "清澄白河",   en: "Kiyosumi-shirakawa", code: "",    lat: 35.6818, lon: 139.7990, mel: null, tr: ["E"] },
  { n: 12, ja: "住吉",       en: "Sumiyoshi",          code: "",    lat: 35.6894, lon: 139.8157, mel: null, tr: ["S"] },
  { n: 13, ja: "錦糸町",     en: "Kinshicho",          code: "",    lat: 35.6969, lon: 139.8139, mel: null, tr: ["JB", "JO"] },
  { n: 14, ja: "押上",       en: "Oshiage",            code: "",    lat: 35.7104, lon: 139.8133, mel: null, tr: ["A", "KS", "TSK"] }
];
