// 広島電鉄 2号線: 本線 M01 広島駅 → M18 広電西広島 + 宮島線 → M38 広電宮島口 (west-bound order, 21.3 km, 38 stops).
// Since 3 Aug 2025 trains leave the new 広島駅 (2F of the station building) over 駅前大橋 to 稲荷町; 猿猴橋町 closed and
// 的場町 is now on the 循環線 (L), and the 本線 was renumbered: 紙屋町東 M07 and 紙屋町西 M08 are separate stops.
// The 臨時駅 宮島ボートレース場 (race days only, no number) is left out. Read by ../shared/app.js.
// Coordinates from Wikidata (rounded). JR chips on the 宮島線 are the 山陽本線 stations a short walk away.
window.LINE = {
  code: "M", ja: "広島電鉄", key: "hdn", loop: false, done: "全駅！",
  map: { type: "fit", even: 0.85, H: 900, padT: 40, padB: 60, padX: 150, side: "r", hW: 560, hPadX: 50, hLabel: 80, hGap: 26 }
};

// Display names for melody files in ../shared/melodies/. None yet (no audio on the site for this line),
// so every `mel` is null.
window.MELODIES = {};

// No audio on the site yet, so every `ann` is false. Once William's files are in, drop `ann: false`.
// Announcements: "train announcement/NN - <en>.mp3", NN = station number (01 広島駅 … 38 広電宮島口).
window.STATIONS = [
  { n: 1,  ann: false, ja: "広島駅",           en: "Hiroshima Station",          code: "", lat: 34.3972, lon: 132.4752, mel: null, tr: ["SKT", "SYW", "SYO", "GEB", "KUR", "KAB"] },
  { n: 2,  ann: false, ja: "稲荷町",           en: "Inari-machi",                code: "", lat: 34.3928, lon: 132.4711, mel: null, tr: [] },
  { n: 3,  ann: false, ja: "銀山町",           en: "Kanayama-cho",               code: "", lat: 34.3930, lon: 132.4680, mel: null, tr: [] },
  { n: 4,  ann: false, ja: "胡町",             en: "Ebisu-cho",                  code: "", lat: 34.3934, lon: 132.4649, mel: null, tr: [] },
  { n: 5,  ann: false, ja: "八丁堀",           en: "Hatchobori",                 code: "", lat: 34.3942, lon: 132.4636, mel: null, tr: ["HDW"] },
  { n: 6,  ann: false, ja: "立町",             en: "Tate-machi",                 code: "", lat: 34.3948, lon: 132.4607, mel: null, tr: [] },
  { n: 7,  ann: false, ja: "紙屋町東",         en: "Kamiya-cho-higashi",         code: "", lat: 34.3950, lon: 132.4583, mel: null, tr: ["HDU", "ASR"] },
  { n: 8,  ann: false, ja: "紙屋町西",         en: "Kamiya-cho-nishi",           code: "", lat: 34.3953, lon: 132.4570, mel: null, tr: ["HDU", "ASR"] },
  { n: 9,  ann: false, ja: "原爆ドーム前",     en: "Genbaku Dome-mae",           code: "", lat: 34.3961, lon: 132.4541, mel: null, tr: [] },
  { n: 10, ann: false, ja: "本川町",           en: "Honkawa-cho",                code: "", lat: 34.3968, lon: 132.4507, mel: null, tr: [] },
  { n: 11, ann: false, ja: "十日市町",         en: "Tokaichi-machi",             code: "", lat: 34.3976, lon: 132.4473, mel: null, tr: ["HDY"] },
  { n: 12, ann: false, ja: "土橋",             en: "Dobashi",                    code: "", lat: 34.3944, lon: 132.4464, mel: null, tr: ["HDE"] },
  { n: 13, ann: false, ja: "小網町",           en: "Koami-cho",                  code: "", lat: 34.3944, lon: 132.4444, mel: null, tr: [] },
  { n: 14, ann: false, ja: "天満町",           en: "Temma-cho",                  code: "", lat: 34.3952, lon: 132.4408, mel: null, tr: [] },
  { n: 15, ann: false, ja: "観音町",           en: "Kanon-machi",                code: "", lat: 34.3956, lon: 132.4386, mel: null, tr: [] },
  { n: 16, ann: false, ja: "西観音町",         en: "Nishi-Kanon-machi",          code: "", lat: 34.3940, lon: 132.4371, mel: null, tr: [] },
  { n: 17, ann: false, ja: "福島町",           en: "Fukushima-cho",              code: "", lat: 34.3950, lon: 132.4340, mel: null, tr: [] },
  { n: 18, ann: false, ja: "広電西広島",       en: "Hiroden-nishi-hiroshima",    code: "", lat: 34.3969, lon: 132.4281, mel: null, tr: ["SYO"] },
  { n: 19, ann: false, ja: "東高須",           en: "Higashi-Takasu",             code: "", lat: 34.3918, lon: 132.4203, mel: null, tr: [] },
  { n: 20, ann: false, ja: "高須",             en: "Takasu",                     code: "", lat: 34.3897, lon: 132.4169, mel: null, tr: [] },
  { n: 21, ann: false, ja: "古江",             en: "Furue",                      code: "", lat: 34.3865, lon: 132.4114, mel: null, tr: [] },
  { n: 22, ann: false, ja: "草津",             en: "Kusatsu",                    code: "", lat: 34.3814, lon: 132.4036, mel: null, tr: [] },
  { n: 23, ann: false, ja: "草津南",           en: "Kusatsu-minami",             code: "", lat: 34.3782, lon: 132.3986, mel: null, tr: [] },
  { n: 24, ann: false, ja: "商工センター入口", en: "Shoko-center-iriguchi",      code: "", lat: 34.3756, lon: 132.3921, mel: null, tr: ["SYO"] },
  { n: 25, ann: false, ja: "井口",             en: "Inokuchi",                   code: "", lat: 34.3719, lon: 132.3861, mel: null, tr: [] },
  { n: 26, ann: false, ja: "修大協創中高前",   en: "Shudai-kyoso-chuko-mae",     code: "", lat: 34.3681, lon: 132.3748, mel: null, tr: [] },
  { n: 27, ann: false, ja: "広電五日市",       en: "Hiroden-itsukaichi",         code: "", lat: 34.3661, lon: 132.3680, mel: null, tr: ["SYO"] },
  { n: 28, ann: false, ja: "佐伯区役所前",     en: "Saeki-kuyakusho-mae",        code: "", lat: 34.3653, lon: 132.3619, mel: null, tr: [] },
  { n: 29, ann: false, ja: "楽々園",           en: "Rakurakuen",                 code: "", lat: 34.3641, lon: 132.3521, mel: null, tr: [] },
  { n: 30, ann: false, ja: "山陽女学園前",     en: "Sanyo-jogakuen-mae",         code: "", lat: 34.3620, lon: 132.3411, mel: null, tr: [] },
  { n: 31, ann: false, ja: "広電廿日市",       en: "Hiroden-hatsukaichi",        code: "", lat: 34.3565, lon: 132.3359, mel: null, tr: ["SYO"] },
  { n: 32, ann: false, ja: "廿日市市役所前",   en: "Hatsukaichi-shiyakusho-mae", code: "", lat: 34.3531, lon: 132.3297, mel: null, tr: [] },
  { n: 33, ann: false, ja: "宮内",             en: "Miyauchi",                   code: "", lat: 34.3475, lon: 132.3253, mel: null, tr: ["SYO"] },
  { n: 34, ann: false, ja: "JA広島病院前",   en: "JA Hiroshima-byoin-mae",     code: "", lat: 34.3439, lon: 132.3225, mel: null, tr: [] },
  { n: 35, ann: false, ja: "地御前",           en: "Jigozen",                    code: "", lat: 34.3408, lon: 132.3201, mel: null, tr: [] },
  { n: 36, ann: false, ja: "阿品東",           en: "Ajina-higashi",              code: "", lat: 34.3268, lon: 132.3185, mel: null, tr: [] },
  { n: 37, ann: false, ja: "広電阿品",         en: "Hiroden-ajina",              code: "", lat: 34.3219, lon: 132.3148, mel: null, tr: ["SYO"] },
  { n: 38, ann: false, ja: "広電宮島口",       en: "Hiroden-miyajimaguchi",      code: "", lat: 34.3117, lon: 132.3049, mel: null, tr: ["SYO", "MJF"] }
];
