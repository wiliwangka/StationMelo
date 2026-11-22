// 札幌市電 (一条線 + 山鼻西線 + 山鼻線 + 都心線, a loop since 2015) SC01 西4丁目 → SC24 狸小路, 内回り order
// (8.9 km, 24 stops). Read by ../shared/app.js. Coordinates from Wikidata (rounded). Stop names without the sponsor
// names in （…）. `side` moves the desktop labels that would overlap at the corners. Transfers follow the 札幌市交通局 乗継指定駅 table (大通 / すすきの / 西11丁目 / 西18丁目 / 中島公園 / 幌平橋).
window.LINE = {
  code: "SC", ja: "札幌市電", key: "sps", loop: true, done: "一周！",
  map: { type: "geo", K: 19000, lon0: 141.3351, lat1: 43.0589, padL: 160, padT: 70, W: 600, H: 690 }
};

// Display names for melody files in ../shared/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = station number (01 西4丁目 … 24 狸小路).
window.STATIONS = [
  { n: 1,  ann: false, ja: "西4丁目",           en: "Nishi-4-chome",                     code: "", lat: 43.0589, lon: 141.3520, side: "t", mel: null, tr: ["SPN", "SPT", "SPH"] },
  { n: 2,  ann: false, ja: "西8丁目",           en: "Nishi-8-chome",                     code: "", lat: 43.0582, lon: 141.3466, mel: null, tr: [] },
  { n: 3,  ann: false, ja: "中央区役所前",       en: "Chuo-kuyakusho-mae",                code: "", lat: 43.0575, lon: 141.3409, mel: null, tr: ["SPT"] },
  { n: 4,  ann: false, ja: "西15丁目",         en: "Nishi-15-chome",                    code: "", lat: 43.0564, lon: 141.3352, mel: null, tr: ["SPT"] },
  { n: 5,  ann: false, ja: "西線6条",           en: "Nishisen-6-jo",                     code: "", lat: 43.0515, lon: 141.3351, mel: null, tr: [] },
  { n: 6,  ann: false, ja: "西線9条旭山公園通", en: "Nishisen-9-jo-Asahiyama-koen-dori", code: "", lat: 43.0477, lon: 141.3355, mel: null, tr: [] },
  { n: 7,  ann: false, ja: "西線11条",         en: "Nishisen-11-jo",                    code: "", lat: 43.0444, lon: 141.3359, mel: null, tr: [] },
  { n: 8,  ann: false, ja: "西線14条",         en: "Nishisen-14-jo",                    code: "", lat: 43.0406, lon: 141.3364, mel: null, tr: [] },
  { n: 9,  ann: false, ja: "西線16条",         en: "Nishisen-16-jo",                    code: "", lat: 43.0372, lon: 141.3369, mel: null, tr: [] },
  { n: 10, ann: false, ja: "ロープウェイ入口",   en: "Ropeway-iriguchi",                  code: "", lat: 43.0339, lon: 141.3373, mel: null, tr: [] },
  { n: 11, ann: false, ja: "電車事業所前",       en: "Densha-jigyosho-mae",               code: "", lat: 43.0306, lon: 141.3377, side: "l", mel: null, tr: [] },
  { n: 12, ann: false, ja: "中央図書館前",       en: "Chuo-toshokan-mae",                 code: "", lat: 43.0304, lon: 141.3401, side: "b", mel: null, tr: [] },
  { n: 13, ann: false, ja: "石山通",             en: "Ishiyama-dori",                     code: "", lat: 43.0307, lon: 141.3442, side: "t", mel: null, tr: [] },
  { n: 14, ann: false, ja: "東屯田通",           en: "Higashi-Tonden-dori",               code: "", lat: 43.0310, lon: 141.3486, side: "b", mel: null, tr: [] },
  { n: 15, ann: false, ja: "幌南小学校前",       en: "Konan-shogakko-mae",                code: "", lat: 43.0323, lon: 141.3519, side: "r", mel: null, tr: [] },
  { n: 16, ann: false, ja: "山鼻19条",         en: "Yamahana-19-jo",                    code: "", lat: 43.0351, lon: 141.3516, mel: null, tr: [] },
  { n: 17, ann: false, ja: "静修学園前",         en: "Seishu-gakuen-mae",                 code: "", lat: 43.0384, lon: 141.3512, mel: null, tr: ["SPN"] },
  { n: 18, ann: false, ja: "行啓通",             en: "Gyokei-dori",                       code: "", lat: 43.0416, lon: 141.3508, mel: null, tr: [] },
  { n: 19, ann: false, ja: "中島公園通",         en: "Nakajima-koen-dori",                code: "", lat: 43.0458, lon: 141.3502, mel: null, tr: [] },
  { n: 20, ann: false, ja: "山鼻9条",           en: "Yamahana-9-jo",                     code: "", lat: 43.0489, lon: 141.3498, mel: null, tr: ["SPN"] },
  { n: 21, ann: false, ja: "東本願寺前",         en: "Higashi-Honganji-mae",              code: "", lat: 43.0517, lon: 141.3495, mel: null, tr: [] },
  { n: 22, ann: false, ja: "資生館小学校前",     en: "Shiseikan-shogakko-mae",            code: "", lat: 43.0551, lon: 141.3491, side: "l", mel: null, tr: [] },
  { n: 23, ann: false, ja: "すすきの",           en: "Susukino",                          code: "", lat: 43.0556, lon: 141.3528, side: "r", mel: null, tr: ["SPN", "SPH"] },
  { n: 24, ann: false, ja: "狸小路",             en: "Tanuki-koji",                       code: "", lat: 43.0573, lon: 141.3529, side: "r", mel: null, tr: [] }
];
