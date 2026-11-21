// 東京メトロ東西線 (T01 中野 → T23 西船橋), 西船橋方面 order. Read by ../shared/app.js.
// Coordinates are approximate. Transfers follow Wikipedia's station table (walking-only links left out).
window.LINE = {
  code: "T", ja: "東西線", key: "tozai", loop: false, done: "全駅！",
  // `mel` / `old` here are the two directions, not current / former: ▶ = 西船橋方面, ◀ = 中野方面 (as the NEXT / PREV buttons).
  melTags: ["▶ ", "◀ "],
  map: { type: "fit", even: 0.85, H: 700, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for the departure-melody files in ../shared/melodies/.
// Since 2015 Tozai plays 向谷実's two tunes, split into one phrase per station so that riding the whole line
// plays the full piece: "A Day in the Metro" toward 西船橋 (A線) and "Beyond the Metropolis" toward 中野 (B線).
// Each station's phrase is its own file: tozaiNNa (西船橋方面) / tozaiNNb (中野方面).
window.MELODIES = {
  eidanbuzzer: "営団ブザー",
  tamanegi: "大きな玉ねぎの下で",
  oedonihonbashif: "お江戸日本橋 Ver.F", oedonihonbashie: "お江戸日本橋 Ver.E"
};
for (const n of [2, 3, 4, 5, 6, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23]) {
  const k = String(n).padStart(2, "0");
  window.MELODIES[`tozai${k}a`] = `A Day in the Metro T${k}`;
  window.MELODIES[`tozai${k}b`] = `Beyond the Metropolis T${k}`;
}

// `mel` = 西船橋方面 (A線) platform; `old` = 中野方面 (B線) phrase, offered by the ⇄ 別メロ button.
// Both directions are equally unique per station, so the page defaults to the 西船橋方面 one.
// 中野 is JR-run and keeps the 営団ブザー; 九段下 (大きな玉ねぎの下で) and 日本橋 (お江戸日本橋) have local tunes.
// Before 2015 every Tozai station used the 営団ブザー. Sources: hassya.net, 発車メロディーwiki, takumick.com.
// Announcement for a station = William's eastbound (中野→西船橋) recording arriving there ("次は…");
// 01 - Nakano is the opening announcement at 中野. The file is "train announcement/NN - <en>.mp3".
window.STATIONS = [
  { n: 1,  ja: "中野",       en: "Nakano",          code: "", lat: 35.7056, lon: 139.6657, mel: "eidanbuzzer", tr: ["JC", "JB"] },
  { n: 2,  ja: "落合",       en: "Ochiai",          code: "", lat: 35.7109, lon: 139.6869, mel: "tozai02a", old: "tozai02b", tr: [] },
  { n: 3,  ja: "高田馬場",   en: "Takadanobaba",    code: "", lat: 35.7128, lon: 139.7038, mel: "tozai03a", old: "tozai03b", tr: ["JY", "SS"] },
  { n: 4,  ja: "早稲田",     en: "Waseda",          code: "", lat: 35.7058, lon: 139.7214, mel: "tozai04a", old: "tozai04b", tr: [] },
  { n: 5,  ja: "神楽坂",     en: "Kagurazaka",      code: "", lat: 35.7040, lon: 139.7347, mel: "tozai05a", old: "tozai05b", tr: [] },
  { n: 6,  ja: "飯田橋",     en: "Iidabashi",       code: "", lat: 35.7020, lon: 139.7458, mel: "tozai06a", old: "tozai06b", tr: ["JB", "Y", "N", "E"] },
  { n: 7,  ja: "九段下",     en: "Kudanshita", side: "l",  code: "", lat: 35.6955, lon: 139.7514, mel: "tamanegi", tr: ["Z", "S"] },
  { n: 8,  ja: "竹橋",       en: "Takebashi",       code: "", lat: 35.6907, lon: 139.7568, mel: "tozai08a", old: "tozai08b", tr: [] },
  { n: 9,  ja: "大手町",     en: "Otemachi",        code: "", lat: 35.6857, lon: 139.7663, mel: "tozai09a", old: "tozai09b", tr: ["M", "C", "Z", "I"] },
  { n: 10, ja: "日本橋",     en: "Nihombashi",      code: "", lat: 35.6820, lon: 139.7740, mel: "oedonihonbashif", old: "oedonihonbashie", tr: ["G", "A"] },
  { n: 11, ja: "茅場町",     en: "Kayabacho",       code: "", lat: 35.6797, lon: 139.7802, mel: "tozai11a", old: "tozai11b", tr: ["H"] },
  { n: 12, ja: "門前仲町",   en: "Monzen-nakacho",  code: "", lat: 35.6719, lon: 139.7958, mel: "tozai12a", old: "tozai12b", tr: ["E"] },
  { n: 13, ja: "木場",       en: "Kiba",            code: "", lat: 35.6696, lon: 139.8063, mel: "tozai13a", old: "tozai13b", tr: [] },
  { n: 14, ja: "東陽町",     en: "Toyocho",         code: "", lat: 35.6696, lon: 139.8173, mel: "tozai14a", old: "tozai14b", tr: [] },
  { n: 15, ja: "南砂町",     en: "Minami-sunamachi", code: "", lat: 35.6683, lon: 139.8307, mel: "tozai15a", old: "tozai15b", tr: [] },
  { n: 16, ja: "西葛西",     en: "Nishi-kasai",     code: "", lat: 35.6646, lon: 139.8593, mel: "tozai16a", old: "tozai16b", tr: [] },
  { n: 17, ja: "葛西",       en: "Kasai",           code: "", lat: 35.6636, lon: 139.8728, mel: "tozai17a", old: "tozai17b", tr: [] },
  { n: 18, ja: "浦安",       en: "Urayasu",         code: "", lat: 35.6656, lon: 139.8932, mel: "tozai18a", old: "tozai18b", tr: [] },
  { n: 19, ja: "南行徳",     en: "Minami-gyotoku",  code: "", lat: 35.6728, lon: 139.9025, mel: "tozai19a", old: "tozai19b", tr: [] },
  { n: 20, ja: "行徳",       en: "Gyotoku",         code: "", lat: 35.6826, lon: 139.9139, mel: "tozai20a", old: "tozai20b", tr: [] },
  { n: 21, ja: "妙典",       en: "Myoden",          code: "", lat: 35.6907, lon: 139.9248, mel: "tozai21a", old: "tozai21b", tr: [] },
  { n: 22, ja: "原木中山",   en: "Baraki-nakayama", code: "", lat: 35.7031, lon: 139.9393, mel: "tozai22a", old: "tozai22b", tr: [] },
  { n: 23, ja: "西船橋",     en: "Nishi-funabashi", code: "", lat: 35.7074, lon: 139.9590, mel: "tozai23a", old: "tozai23b", tr: ["JB", "JM", "TR"] }
];
