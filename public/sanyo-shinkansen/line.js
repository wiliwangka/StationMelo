// 山陽新幹線 (JR西日本, 新大阪 → 博多), 下り order. Read by ../shared/app.js. Trains run through from the 東海道新幹線
// (../tokaido-shinkansen/) at 新大阪, drawn as a dotted line there (`thru`). 新大阪 has no announcement (it is where
// the 山陽新幹線 starts), so the files are 02 新神戸 … 19 博多.
// Shinkansen stations have no station numbers, so `n` is just the ride order. Coordinates are approximate.
// Transfers are a first draft: please check.
window.LINE = {
  mel: "hikarichime", // standard melodies (▶ / ◀ / ⇄); stations list only their own
  code: "", ja: "山陽新幹線", key: "sks", loop: false, done: "全駅制覇！",
  // Announcements: "../audio/announcements/sanyo-shinkansen/NN - <en>.mp3", NN = n: the onboard arrival announcement for each station.
  map: { type: "fit", even: 0.92, H: 1000, padT: 40, padB: 60, padX: 150, hW: 600, hPadX: 40, hLabel: 80, hGap: 34 }
};

// Display names for the departure-melody files in ../audio/melodies/.
window.MELODIES = {
  hikarichime: "旧ひかりチャイム (接近)",
  ginga999a: "銀河鉄道999 Aメロ (下り)",
  ginga999sabi: "銀河鉄道999 サビ (上り)",
  ginga999b: "銀河鉄道999 Bメロ (博多13・14番)"
};

// What each station plays, following "use the more unique sound":
// - 東海道新幹線 (東京–新大阪): JR東海 uses the same departure bell everywhere and no melodies. Bells are not
//   played (William, 2026-12-21), so every station is メロディなし (`mel: false`), 新大阪 on the 山陽 page too.
// - 山陽新幹線: 銀河鉄道999 (ゴダイゴ) is the departure melody at 新神戸, 姫路, 岡山, 福山, 広島, 新山口, 小倉 and 博多
//   (2016 onwards; 姫路 2020, 福山 2021, 新山口 2020). 下り platforms play the A melody, 上り the chorus, so `back`
//   (riding ◀) plays the chorus. 博多 13・14番 alone plays the B melody, so 博多 uses that.
//   The other 山陽 stations depart with a plain bell, so they use their approach melody instead: the old Hikari
//   onboard chime (旧ひかりチャイム), played at every 山陽 station except 新大阪 since 2015.
// Sources: takumick.com/sanyoshinkansen-melody (2020) and 7-pref.com/gotochi_sanyo_shinkansen.htm.
{
const H = "hikarichime", G = { mel: "ginga999a", back: "ginga999sabi" };
window.STATIONS = [
  { n: 1,  ja: "新大阪",   en: "Shin-Osaka",      code: "SOS", lat: 34.7334, lon: 135.5002, mel: false, tr: ["SKT", "JWA", "JWF", "OMM"], thru: ["SKT"] },
  { n: 2,  ja: "新神戸",   en: "Shin-Kobe",       code: "SKB", lat: 34.7066, lon: 135.1955, ...G, tr: ["KBS"] },
  { n: 3,  ja: "西明石",   en: "Nishi-Akashi",    code: "",    lat: 34.6669, lon: 134.9601, tr: ["JWA"] },
  { n: 4,  ja: "姫路",     en: "Himeji",          code: "HMJ", lat: 34.8268, lon: 134.6907, side: "l", ...G, tr: ["JWA", "BTN", "KSN", "SYE"] },
  { n: 5,  ja: "相生",     en: "Aioi",            code: "",    lat: 34.8086, lon: 134.4695, tr: ["SYO", "AKO"] },
  { n: 6,  ja: "岡山",     en: "Okayama",         code: "OKY", lat: 34.6664, lon: 133.9180, ...G, tr: ["SYO", "SYW", "AKO", "SET", "HKB", "TYM", "KIB", "OKD"] },
  { n: 7,  ja: "新倉敷",   en: "Shin-Kurashiki",  code: "",    lat: 34.5852, lon: 133.7166, tr: ["SYW"] },
  { n: 8,  ja: "福山",     en: "Fukuyama",        code: "FKY", lat: 34.4890, lon: 133.3622, ...G, tr: ["SYW", "FKU"] },
  { n: 9,  ja: "新尾道",   en: "Shin-Onomichi",   code: "",    lat: 34.4370, lon: 133.1980, tr: [] },
  { n: 10, ja: "三原",     en: "Mihara",          code: "",    lat: 34.3998, lon: 133.0784, tr: ["SYW", "KUR"] },
  { n: 11, ja: "東広島",   en: "Higashi-Hiroshima", code: "",  lat: 34.4122, lon: 132.7608, tr: [] },
  { n: 12, ja: "広島",     en: "Hiroshima",       code: "HSM", lat: 34.3977, lon: 132.4753, ...G, tr: ["SYO", "SYW", "GEB", "KUR", "HDN"] },
  { n: 13, ja: "新岩国",   en: "Shin-Iwakuni",    code: "",    lat: 34.1648, lon: 132.1562, tr: ["NSK"] },
  { n: 14, ja: "徳山",     en: "Tokuyama",        code: "",    lat: 34.0514, lon: 131.8035, tr: ["SYO"] },
  { n: 15, ja: "新山口",   en: "Shin-Yamaguchi",  code: "",    lat: 34.0937, lon: 131.3967, ...G, tr: ["SYO", "YMG", "UBE"] },
  { n: 16, ja: "厚狭",     en: "Asa",             code: "",    lat: 34.0533, lon: 131.1594, tr: ["SYO", "MIN"] },
  { n: 17, ja: "新下関",   en: "Shin-Shimonoseki", code: "",   lat: 34.0094, lon: 130.9475, side: "l", tr: ["SYO"] },
  { n: 18, ja: "小倉",     en: "Kokura",          code: "KKR", lat: 33.8866, lon: 130.8826, ...G, tr: ["KGS", "NPO", "HTH", "KTM"] },
  { n: 19, ja: "博多",     en: "Hakata",          code: "HKT", lat: 33.5897, lon: 130.4207, mel: "ginga999b", back: "ginga999sabi", tr: ["SKK", "KGS", "FKY", "FKK", "FKN"], thru: ["SKK"] }
];
}
