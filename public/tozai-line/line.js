// 東京メトロ東西線, ridden 中野方面: T23 西船橋 → T01 中野 (the direction William recorded). Read by ../shared/app.js.
// Coordinates are approximate. Transfers follow Wikipedia's station table (walking-only links left out).
window.LINE = {
  code: "T", ja: "東西線", key: "tozai", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.85, H: 700, padT: 40, padB: 60, padX: 150, side: "r", hW: 520, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for the departure-melody files in ../audio/melodies/.
// Since 2015 Tozai plays 向谷実's two tunes, split into one phrase per station so that riding the whole line
// plays the full piece: "A Day in the Metro" toward 西船橋 (A線) and "Beyond the Metropolis" toward 中野 (B線).
// Each station's phrase is its own file: tozaiNNa (西船橋方面) / tozaiNNb (中野方面).
window.MELODIES = {
  "t-109ec8": "営団ブザー",
  eidanbuzzer: "営団ブザー",
  tamanegi: "大きな玉ねぎの下で",
  oedonihonbashif: "お江戸日本橋 Ver.F", oedonihonbashie: "お江戸日本橋 Ver.E"
};
for (const n of [2, 3, 4, 5, 6, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23]) {
  const k = String(n).padStart(2, "0");
  window.MELODIES[`tozai${k}a`] = `A Day in the Metro T${k}`;
  window.MELODIES[`tozai${k}b`] = `Beyond the Metropolis T${k}`;
}

// Display names for the other melody files cut from William's 東京メトロ 全発車メロディ集 recording (both directions).
Object.assign(window.MELODIES, {
  tozai02a: "A Day in the Metro", tozai03a: "A Day in the Metro", tozai04a: "A Day in the Metro",
  tozai05a: "A Day in the Metro", tozai06a: "A Day in the Metro", tozai08a: "A Day in the Metro",
  tozai09a: "A Day in the Metro", tozai11a: "A Day in the Metro", tozai12a: "A Day in the Metro",
  tozai13a: "A Day in the Metro", tozai14a: "A Day in the Metro", tozai15a: "A Day in the Metro",
  tozai16a: "A Day in the Metro", tozai17a: "A Day in the Metro", tozai18a: "A Day in the Metro",
  tozai19a: "A Day in the Metro", tozai20a: "A Day in the Metro", tozai22a: "A Day in the Metro",
  tozai02b: "Beyond the Metropolis", tozai03b: "Beyond the Metropolis", tozai04b: "Beyond the Metropolis",
  tozai05b: "Beyond the Metropolis", tozai06b: "Beyond the Metropolis", tozai08b: "Beyond the Metropolis",
  tozai09b: "Beyond the Metropolis", tozai11b: "Beyond the Metropolis", tozai12b: "Beyond the Metropolis",
  tozai13b: "Beyond the Metropolis", tozai14b: "Beyond the Metropolis", tozai15b: "Beyond the Metropolis",
  tozai16b: "Beyond the Metropolis", tozai17b: "Beyond the Metropolis", tozai18b: "Beyond the Metropolis",
  tozai19b: "Beyond the Metropolis", tozai20b: "Beyond the Metropolis", tozai22b: "Beyond the Metropolis",
  tamanegia: "大きな玉ねぎの下で", tozai10a: "お江戸日本橋", tozai10b: "お江戸日本橋", tozai21a: "A Day in the Metro",
  tozai21a2: "A Day in the Metro", tozai21b: "Beyond the Metropolis", tozai21b4: "Beyond the Metropolis",
  tozai23a: "A Day in the Metro", tozai23b: "Beyond the Metropolis", tozai23b7: "Beyond the Metropolis",
  tozai23b8: "Beyond the Metropolis"
});

// `mel` = 中野方面 (B線) phrase, played riding ▶; `back` = 西船橋方面 (A線) phrase, played riding ◀.
// 西船橋 / 妙典: the 6番線 / 3番線 file is used (other platforms' cuts are in ../audio/melodies/ as tozai23b7 etc.).
// 中野 is JR-run and keeps the 営団ブザー (not recorded yet, so no melody); 九段下 (大きな玉ねぎの下で) and 日本橋 (お江戸日本橋) have local tunes.
// Before 2015 every Tozai station used the 営団ブザー. Sources: hassya.net, 発車メロディーwiki, takumick.com.
// Announcement for a station = William's westbound (西船橋→中野) recording arriving there ("次は…");
// 西船橋 has none of its own (its departure announcement is at the start of 22 - Baraki-nakayama). The file is "../audio/announcements/tozai-line/NN - <en>.mp3".
window.STATIONS = [
  { n: 23, ja: "西船橋",     en: "Nishi-funabashi", code: "", lat: 35.7074, lon: 139.9590, mel: "tozai23b", back: "tozai23a", plats: [{ no: "6", dir: 1, mel: "tozai23b" }, { no: "7", dir: 1, mel: "tozai23b7" }, { no: "8", dir: 1, mel: "tozai23b8" }, { no: "5", dir: -1, mel: "tozai23a" }], tr: ["JB", "JM", "TR"], thru: ["TR", "JB"] },
  { n: 22, ja: "原木中山",   en: "Baraki-nakayama", code: "", lat: 35.7031, lon: 139.9393, mel: "tozai22b", back: "tozai22a", tr: [] },
  { n: 21, ja: "妙典",       en: "Myoden",          code: "", lat: 35.6907, lon: 139.9248, mel: "tozai21b", back: "tozai21a", plats: [{ no: "3", dir: 1, mel: "tozai21b" }, { no: "4", dir: 1, mel: "tozai21b4" }, { no: "1", dir: -1, mel: "tozai21a" }, { no: "2", dir: -1, mel: "tozai21a2" }], tr: [] },
  { n: 20, ja: "行徳",       en: "Gyotoku",         code: "", lat: 35.6826, lon: 139.9139, mel: "tozai20b", back: "tozai20a", tr: [] },
  { n: 19, ja: "南行徳",     en: "Minami-gyotoku",  code: "", lat: 35.6728, lon: 139.9025, mel: "tozai19b", back: "tozai19a", tr: [] },
  { n: 18, ja: "浦安",       en: "Urayasu",         code: "", lat: 35.6656, lon: 139.8932, mel: "tozai18b", back: "tozai18a", tr: [] },
  { n: 17, ja: "葛西",       en: "Kasai",           code: "", lat: 35.6636, lon: 139.8728, mel: "tozai17b", back: "tozai17a", tr: [] },
  { n: 16, ja: "西葛西",     en: "Nishi-kasai",     code: "", lat: 35.6646, lon: 139.8593, mel: "tozai16b", back: "tozai16a", tr: [] },
  { n: 15, ja: "南砂町",     en: "Minami-sunamachi", code: "", lat: 35.6683, lon: 139.8307, mel: "tozai15b", back: "tozai15a", tr: [] },
  { n: 14, ja: "東陽町",     en: "Toyocho",         code: "", lat: 35.6696, lon: 139.8173, mel: "tozai14b", back: "tozai14a", tr: [] },
  { n: 13, ja: "木場",       en: "Kiba",            code: "", lat: 35.6696, lon: 139.8063, mel: "tozai13b", back: "tozai13a", tr: [] },
  { n: 12, ja: "門前仲町",   en: "Monzen-nakacho",  code: "", lat: 35.6719, lon: 139.7958, mel: "tozai12b", back: "tozai12a", tr: ["E"] },
  { n: 11, ja: "茅場町",     en: "Kayabacho",       code: "", lat: 35.6797, lon: 139.7802, mel: "tozai11b", back: "tozai11a", tr: ["H"] },
  { n: 10, ja: "日本橋",     en: "Nihombashi",      code: "", lat: 35.6820, lon: 139.7740, mel: "tozai10b", back: "tozai10a", tr: ["G", "A"] },
  { n: 9,  ja: "大手町",     en: "Otemachi",        code: "", lat: 35.6857, lon: 139.7663, mel: "tozai09b", back: "tozai09a", tr: ["M", "C", "Z", "I"] },
  { n: 8,  ja: "竹橋",       en: "Takebashi",       code: "", lat: 35.6907, lon: 139.7568, mel: "tozai08b", back: "tozai08a", tr: [] },
  { n: 7,  ja: "九段下",     en: "Kudanshita", side: "l",  code: "", lat: 35.6955, lon: 139.7514, mel: "tamanegi", back: "tamanegia", tr: ["Z", "S"] },
  { n: 6,  ja: "飯田橋",     en: "Iidabashi",       code: "", lat: 35.7020, lon: 139.7458, mel: "tozai06b", back: "tozai06a", tr: ["JB", "Y", "N", "E"] },
  { n: 5,  ja: "神楽坂",     en: "Kagurazaka",      code: "", lat: 35.7040, lon: 139.7347, mel: "tozai05b", back: "tozai05a", tr: [] },
  { n: 4,  ja: "早稲田",     en: "Waseda",          code: "", lat: 35.7058, lon: 139.7214, mel: "tozai04b", back: "tozai04a", tr: [] },
  { n: 3,  ja: "高田馬場",   en: "Takadanobaba",    code: "", lat: 35.7128, lon: 139.7038, mel: "tozai03b", back: "tozai03a", tr: ["JY", "SS"] },
  { n: 2,  ja: "落合",       en: "Ochiai",          code: "", lat: 35.7109, lon: 139.6869, mel: "tozai02b", back: "tozai02a", tr: [] },
  { n: 1,  ja: "中野",       en: "Nakano",          code: "", lat: 35.7056, lon: 139.6657, mel: "t-109ec8", tr: ["JC", "JB"], thru: ["JB"] }
];
