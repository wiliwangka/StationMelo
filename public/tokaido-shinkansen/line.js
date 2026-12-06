// 東海道新幹線 (JR東海, 東京 → 新大阪), 下り order. Read by ../shared/app.js. Trains run on from 新大阪 over the
// 山陽新幹線 (../sanyo-shinkansen/): 新大阪 draws it as a dotted line (`thru`).
// Shinkansen stations have no station numbers, so `n` is just the ride order. Coordinates are approximate.
// Transfers are a first draft: please check.
window.LINE = {
  code: "", ja: "東海道新幹線", key: "skt", loop: false, done: "全駅制覇！",
  // Announcements: "../audio/announcements/tokaido-shinkansen/NN - <en>.mp3", NN = n: the onboard arrival announcement for each station.
  map: { type: "fit", even: 0.92, H: 1000, padT: 40, padB: 60, padX: 150, hW: 600, hPadX: 40, hLabel: 80, hGap: 34 }
};

// Display names for the departure-melody files in ../audio/melodies/.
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
  { n: 1,  ja: "東京",     en: "Tokyo",           code: "TYO", lat: 35.6812, lon: 139.7671, side: "l", mel: B, tr: ["SKH", "SKJ", "SKR", "SKY", "SKA", "JY", "JK", "JC", "JT", "JE", "JO", "M", "JU", "JTK"] },
  { n: 2,  ja: "品川",     en: "Shinagawa",       code: "SGW", lat: 35.6285, lon: 139.7387, mel: B, tr: ["JY", "JK", "JT", "JO", "KK"] },
  { n: 3,  ja: "新横浜",   en: "Shin-Yokohama",   code: "SYH", lat: 35.5075, lon: 139.6176, mel: B, tr: ["JH", "YB", "SO", "TSH"] },
  { n: 4,  ja: "小田原",   en: "Odawara",         code: "ODW", lat: 35.2564, lon: 139.1551, mel: B, tr: ["JT", "OH", "HT", "ID"] },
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
  { n: 17, ja: "新大阪",   en: "Shin-Osaka",      code: "SOS", lat: 34.7334, lon: 135.5002, mel: B, tr: ["SKS", "JWA", "JWF", "OMM"], thru: ["SKS"] }
];
}
