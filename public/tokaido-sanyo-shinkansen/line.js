// 東海道・山陽新幹線 (東京 → 博多, one through page), 下り order. Read by ../shared/app.js.
// 東京–新大阪 is the 東海道新幹線 (JR東海), 新大阪–博多 the 山陽新幹線 (JR西日本).
// Shinkansen stations have no station numbers, so `n` is just the ride order. Coordinates are approximate.
// Transfers are a first draft: please check.
window.LINE = {
  code: "", ja: "東海道・山陽新幹線", key: "skt", loop: false, done: "全駅制覇！",
  // Announcements: "train announcement/NN - <en>.mp3", NN = n: the onboard arrival announcement for each station.
  map: { type: "fit", even: 0.92, H: 1000, padT: 40, padB: 60, padX: 150, hW: 600, hPadX: 40, hLabel: 80, hGap: 34 }
};

// Display names for the departure-melody files in ../shared/melodies/.
window.MELODIES = {
  jrcbell: "JR東海 新幹線 発車ベル",
  hikarichime: "旧ひかりチャイム (接近)",
  ginga999a: "銀河鉄道999 Aメロ (下り)",
  ginga999sabi: "銀河鉄道999 サビ (上り)",
  ginga999b: "銀河鉄道999 Bメロ (博多13・14番)"
};

// What each station plays, following "use the more unique sound":
// - 東海道新幹線 (東京–新大阪): JR東海 uses the same departure bell everywhere and no melodies, so every station
//   has the bell (jrcbell).
// - 山陽新幹線: 銀河鉄道999 (ゴダイゴ) is the departure melody at 新神戸, 姫路, 岡山, 福山, 広島, 新山口, 小倉 and 博多
//   (2016 onwards; 姫路 2020, 福山 2021, 新山口 2020). 下り platforms play the A melody, 上り the chorus, so `back`
//   (riding ◀) plays the chorus. 博多 13・14番 alone plays the B melody, so 博多 uses that.
//   The other 山陽 stations depart with a plain bell, so they use their approach melody instead: the old Hikari
//   onboard chime (旧ひかりチャイム), played at every 山陽 station except 新大阪 since 2015.
// Sources: takumick.com/sanyoshinkansen-melody (2020) and 7-pref.com/gotochi_sanyo_shinkansen.htm.
{
const B = "jrcbell", H = "hikarichime", G = { mel: "ginga999a", back: "ginga999sabi" };
window.STATIONS = [
  { n: 1,  ja: "東京",     en: "Tokyo",           code: "TYO", lat: 35.6812, lon: 139.7671, side: "l", mel: B, tr: ["SKH", "SKJ", "SKR", "SKY", "SKA", "JY", "JK", "JC", "JT", "JE", "JO", "M", "JU", "JJ"] },
  { n: 2,  ja: "品川",     en: "Shinagawa",       code: "SGW", lat: 35.6285, lon: 139.7387, mel: B, tr: ["JY", "JK", "JT", "JO", "KK", "JJ"] },
  { n: 3,  ja: "新横浜",   en: "Shin-Yokohama",   code: "SYH", lat: 35.5075, lon: 139.6176, mel: B, tr: ["JH", "YB", "SO", "TSH"] },
  { n: 4,  ja: "小田原",   en: "Odawara",         code: "ODW", lat: 35.2564, lon: 139.1551, mel: B, tr: ["JT", "JS", "OH", "HT", "ID"] },
  { n: 5,  ja: "熱海",     en: "Atami",           code: "ATM", lat: 35.1037, lon: 139.0778, side: "l", mel: B, tr: ["JT", "IT", "CA"] },
  { n: 6,  ja: "三島",     en: "Mishima",         code: "MSM", lat: 35.1263, lon: 138.9110, mel: B, tr: ["CA", "IZ"] },
  { n: 7,  ja: "新富士",   en: "Shin-Fuji",       code: "",    lat: 35.1424, lon: 138.6634, mel: B, tr: [] },
  { n: 8,  ja: "静岡",     en: "Shizuoka",        code: "SZO", lat: 34.9719, lon: 138.3890, mel: B, tr: ["CA", "SZR"] },
  { n: 9,  ja: "掛川",     en: "Kakegawa",        code: "",    lat: 34.7690, lon: 138.0146, mel: B, tr: ["CA", "TNH"] },
  { n: 10, ja: "浜松",     en: "Hamamatsu",       code: "HMM", lat: 34.7038, lon: 137.7350, mel: B, tr: ["CA", "ENT"] },
  { n: 11, ja: "豊橋",     en: "Toyohashi",       code: "TYH", lat: 34.7629, lon: 137.3820, mel: B, tr: ["CA", "IDA", "MNH", "TTB"] },
  { n: 12, ja: "三河安城", en: "Mikawa-Anjo",     code: "",    lat: 34.9686, lon: 137.0605, mel: B, tr: ["CA"] },
  { n: 13, ja: "名古屋",   en: "Nagoya",          code: "NGY", lat: 35.1709, lon: 136.8815, side: "l", mel: B, tr: ["CA", "CFC", "KSC", "MNH", "KNG", "NHG", "NSD", "AON"] },
  { n: 14, ja: "岐阜羽島", en: "Gifu-Hashima",    code: "",    lat: 35.3159, lon: 136.6856, side: "l", mel: B, tr: ["MEI"] },
  { n: 15, ja: "米原",     en: "Maibara",         code: "MAB", lat: 35.3146, lon: 136.2900, mel: B, tr: ["CA", "JWBW", "OMI"] },
  { n: 16, ja: "京都",     en: "Kyoto",           code: "KYT", lat: 34.9858, lon: 135.7588, mel: B, tr: ["JWA", "JWB", "JWE", "JWD", "KIN", "KMK"] },
  { n: 17, ja: "新大阪",   en: "Shin-Osaka",      code: "SOS", lat: 34.7334, lon: 135.5002, mel: B, tr: ["JWA", "JWF", "OMM"] },
  { n: 18, ja: "新神戸",   en: "Shin-Kobe",       code: "SKB", lat: 34.7066, lon: 135.1955, ...G, tr: ["KBS"] },
  { n: 19, ja: "西明石",   en: "Nishi-Akashi",    code: "",    lat: 34.6669, lon: 134.9601, mel: H, tr: ["JWA"] },
  { n: 20, ja: "姫路",     en: "Himeji",          code: "HMJ", lat: 34.8268, lon: 134.6907, side: "l", ...G, tr: ["JWA", "BTN", "KSN", "SYE"] },
  { n: 21, ja: "相生",     en: "Aioi",            code: "",    lat: 34.8086, lon: 134.4695, mel: H, tr: ["SYO", "AKO"] },
  { n: 22, ja: "岡山",     en: "Okayama",         code: "OKY", lat: 34.6664, lon: 133.9180, ...G, tr: ["SYO", "SYW", "AKO", "SET", "HKB", "TYM", "KIB", "OKD"] },
  { n: 23, ja: "新倉敷",   en: "Shin-Kurashiki",  code: "",    lat: 34.5852, lon: 133.7166, mel: H, tr: ["SYW"] },
  { n: 24, ja: "福山",     en: "Fukuyama",        code: "FKY", lat: 34.4890, lon: 133.3622, ...G, tr: ["SYW", "FKU"] },
  { n: 25, ja: "新尾道",   en: "Shin-Onomichi",   code: "",    lat: 34.4370, lon: 133.1980, mel: H, tr: [] },
  { n: 26, ja: "三原",     en: "Mihara",          code: "",    lat: 34.3998, lon: 133.0784, mel: H, tr: ["SYW", "KUR"] },
  { n: 27, ja: "東広島",   en: "Higashi-Hiroshima", code: "",  lat: 34.4122, lon: 132.7608, mel: H, tr: [] },
  { n: 28, ja: "広島",     en: "Hiroshima",       code: "HSM", lat: 34.3977, lon: 132.4753, ...G, tr: ["SYO", "SYW", "GEB", "KUR", "HDN"] },
  { n: 29, ja: "新岩国",   en: "Shin-Iwakuni",    code: "",    lat: 34.1648, lon: 132.1562, mel: H, tr: ["NSK"] },
  { n: 30, ja: "徳山",     en: "Tokuyama",        code: "",    lat: 34.0514, lon: 131.8035, mel: H, tr: ["SYO"] },
  { n: 31, ja: "新山口",   en: "Shin-Yamaguchi",  code: "",    lat: 34.0937, lon: 131.3967, ...G, tr: ["SYO", "YMG", "UBE"] },
  { n: 32, ja: "厚狭",     en: "Asa",             code: "",    lat: 34.0533, lon: 131.1594, mel: H, tr: ["SYO", "MIN"] },
  { n: 33, ja: "新下関",   en: "Shin-Shimonoseki", code: "",   lat: 34.0094, lon: 130.9475, side: "l", mel: H, tr: ["SYO"] },
  { n: 34, ja: "小倉",     en: "Kokura",          code: "KKR", lat: 33.8866, lon: 130.8826, ...G, tr: ["KGS", "NPO", "HTH", "KTM"] },
  { n: 35, ja: "博多",     en: "Hakata",          code: "HKT", lat: 33.5897, lon: 130.4207, mel: "ginga999b", back: "ginga999sabi", tr: ["SKK", "KGS", "FKY", "FKK", "FKN"], thru: ["SKK"] }
];
}
