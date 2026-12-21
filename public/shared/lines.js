// Shared transfer-line dictionary used by every line page (keys go in each station's `tr`).
// Transfer lines. kind: "jr" (white square, coloured border), "ring" (subway circle),
// "fill" (private railway, coloured square), "sk" (Shinkansen).
window.LINES = {
  SK: { kind: "sk",   code: "",   color: "#1b5fae", ja: "新幹線",             en: "Shinkansen" },  // generic, unused: stations list the per-line SKT SKH … keys below (see the end of this file)
  JC: { kind: "jr",   code: "JC", color: "#f15a22", ja: "中央線",             en: "Chūō Line", page: "../chuo-line/" },
  JB: { kind: "jr",   code: "JB", color: "#ffd400", ja: "中央・総武線",       en: "Chūō-Sōbu Line", page: "../chuo-sobu-line/" },
  JK: { kind: "jr",   code: "JK", color: "#00b2e5", ja: "京浜東北線",         en: "Keihin-Tōhoku Line", page: "../keihin-tohoku-line/" },
  JT: { kind: "jr",   code: "JT", color: "#f68b1e", ja: "東海道線",           en: "Tōkaidō Line" },
  JO: { kind: "jr",   code: "JO", color: "#0067c0", ja: "横須賀・総武快速線", en: "Yokosuka / Sōbu Rapid Line", page: "../yokosuka-sobu-line/" },
  JE: { kind: "jr",   code: "JE", color: "#c9242f", ja: "京葉線",             en: "Keiyō Line", page: "../keiyo-line/" },
  JU: { kind: "jr",   code: "JU", color: "#f68b1e", ja: "宇都宮線",           en: "Utsunomiya Line" },
  JTK: { kind: "jr",  code: "JU", color: "#f68b1e", ja: "高崎線",             en: "Takasaki Line" },
  JJ: { kind: "jr",   code: "JJ", color: "#00b261", ja: "常磐線",             en: "Jōban Line" },
  JA: { kind: "jr",   code: "JA", color: "#00ac9a", ja: "埼京線",             en: "Saikyō Line" },
  JS: { kind: "jr",   code: "JS", color: "#e21f26", ja: "湘南新宿ライン",     en: "Shōnan-Shinjuku Line" },
  G:  { kind: "ring", code: "G",  color: "#ff9500", ja: "銀座線",             en: "Ginza Line", page: "../ginza-line/" },
  M:  { kind: "ring", code: "M",  color: "#f62e36", ja: "丸ノ内線",           en: "Marunouchi Line", page: "../marunouchi-line/" },
  H:  { kind: "ring", code: "H",  color: "#b5b5ac", ja: "日比谷線",           en: "Hibiya Line", page: "../hibiya-line/" },
  T:  { kind: "ring", code: "T",  color: "#009bbf", ja: "東西線",             en: "Tōzai Line", page: "../tozai-line/" },
  C:  { kind: "ring", code: "C",  color: "#00bb85", ja: "千代田線",           en: "Chiyoda Line", page: "../chiyoda-line/" },
  Y:  { kind: "ring", code: "Y",  color: "#c1a470", ja: "有楽町線",           en: "Yūrakuchō Line", page: "../yurakucho-line/" },
  Z:  { kind: "ring", code: "Z",  color: "#8f76d6", ja: "半蔵門線",           en: "Hanzōmon Line", page: "../hanzomon-line/" },
  N:  { kind: "ring", code: "N",  color: "#00ac9b", ja: "南北線",             en: "Namboku Line", page: "../namboku-line/" },
  F:  { kind: "ring", code: "F",  color: "#9c5e31", ja: "副都心線",           en: "Fukutoshin Line", page: "../fukutoshin-line/" },
  A:  { kind: "ring", code: "A",  color: "#ec6e65", ja: "都営浅草線",         en: "Toei Asakusa Line", page: "../asakusa-line/" },
  I:  { kind: "ring", code: "I",  color: "#0079c2", ja: "都営三田線",         en: "Toei Mita Line", page: "../mita-line/" },
  S:  { kind: "ring", code: "S",  color: "#6cbb5a", ja: "都営新宿線",         en: "Toei Shinjuku Line", page: "../toei-shinjuku-line/" },
  E:  { kind: "ring", code: "E",  color: "#b6007a", ja: "都営大江戸線",       en: "Toei Ōedo Line", page: "../oedo-line/" },
  SA: { kind: "ring", code: "SA", color: "#e85298", ja: "都電荒川線",         en: "Toden Arakawa Line" },
  NT: { kind: "fill", code: "NT", color: "#d6337e", ja: "日暮里・舎人ライナー", en: "Nippori-Toneri Liner" },
  TY: { kind: "fill", code: "TY", color: "#da0442", ja: "東急東横線",         en: "Tōkyū Tōyoko Line" },
  DT: { kind: "fill", code: "DT", color: "#20a288", ja: "東急田園都市線",     en: "Tōkyū Den-en-toshi Line" },
  MG: { kind: "fill", code: "MG", color: "#009cd2", ja: "東急目黒線",         en: "Tōkyū Meguro Line" },
  IK: { kind: "fill", code: "IK", color: "#ee86a7", ja: "東急池上線",         en: "Tōkyū Ikegami Line" },
  IN: { kind: "fill", code: "IN", color: "#1d2a8a", ja: "京王井の頭線",       en: "Keiō Inokashira Line" },
  KO: { kind: "fill", code: "KO", color: "#dd0077", ja: "京王線",             en: "Keiō Line" },
  OH: { kind: "fill", code: "OH", color: "#2288cc", ja: "小田急線",           en: "Odakyū Line" },
  TJ: { kind: "fill", code: "TJ", color: "#004098", ja: "東武東上線",         en: "Tōbu Tōjō Line" },
  SI: { kind: "fill", code: "SI", color: "#ef810f", ja: "西武池袋線",         en: "Seibu Ikebukuro Line" },
  SS: { kind: "fill", code: "SS", color: "#00a6bf", ja: "西武新宿線",         en: "Seibu Shinjuku Line" },
  KK: { kind: "fill", code: "KK", color: "#00a3d9", ja: "京急線",             en: "Keikyū Line" },
  KS: { kind: "fill", code: "KS", color: "#005aaa", ja: "京成線",             en: "Keisei Line" },
  TX: { kind: "fill", code: "TX", color: "#2e3192", ja: "つくばエクスプレス", en: "Tsukuba Express" },
  R:  { kind: "fill", code: "R",  color: "#00418e", ja: "りんかい線",         en: "Rinkai Line" },
  U:  { kind: "fill", code: "U",  color: "#1662b8", ja: "ゆりかもめ",         en: "Yurikamome" },
  MO: { kind: "fill", code: "MO", color: "#003686", ja: "東京モノレール",     en: "Tokyo Monorail" }
};

// Lines added for the 中央線快速 page (and any page that transfers to them).
Object.assign(window.LINES, {
  JY:  { kind: "jr",   code: "JY", color: "#80c241", ja: "山手線",         en: "Yamanote Line", page: "../yamanote-line/" },
  JM:  { kind: "jr",   code: "JM", color: "#eb5f27", ja: "武蔵野線",       en: "Musashino Line" },
  JN:  { kind: "jr",   code: "JN", color: "#ffd400", ja: "南武線",         en: "Nambu Line" },
  JH:  { kind: "jr",   code: "JH", color: "#7fc342", ja: "横浜線",         en: "Yokohama Line" },
  HC:  { kind: "jr",   code: "",   color: "#a8a39d", ja: "八高線",         en: "Hachikō Line" },
  OM:  { kind: "jr",   code: "JC", color: "#f15a22", ja: "青梅線",         en: "Ōme Line" },
  TT:  { kind: "fill", code: "TT", color: "#e9701c", ja: "多摩モノレール", en: "Tama Monorail" },
  SW:  { kind: "fill", code: "SW", color: "#2c78bf", ja: "西武多摩川線",   en: "Seibu Tamagawa Line" },
  SKO: { kind: "fill", code: "SK", color: "#2c78bf", ja: "西武国分寺線",   en: "Seibu Kokubunji Line" },
  ST:  { kind: "fill", code: "ST", color: "#2c78bf", ja: "西武多摩湖線",   en: "Seibu Tamako Line" }
});

// Lines added for the 中央・総武線各駅停車 page.
Object.assign(window.LINES, {
  TS: { kind: "fill", code: "TS", color: "#0f6cc3", ja: "東武亀戸線",           en: "Tōbu Kameido Line" },
  TD: { kind: "fill", code: "TD", color: "#0099cc", ja: "東武アーバンパークライン", en: "Tōbu Urban Park Line" },
  TR: { kind: "fill", code: "TR", color: "#00a65c", ja: "東葉高速線",           en: "Tōyō Rapid Railway" },
  UC: { kind: "jr",   code: "",   color: "#a8a39d", ja: "内房・外房・成田線",    en: "Uchibō / Sotobō / Narita Lines" },
  CM: { kind: "fill", code: "CM", color: "#1662b8", ja: "千葉都市モノレール",   en: "Chiba Urban Monorail" }
});

// Lines added for the 東海道線 page.
window.LINES.JT.page = "../tokaido-line/";
Object.assign(window.LINES, {
  MM:  { kind: "fill", code: "MM", color: "#09357f", ja: "みなとみらい線",     en: "Minatomirai Line" },
  SO:  { kind: "fill", code: "SO", color: "#0a3d8f", ja: "相鉄線",             en: "Sōtetsu Line" },
  YB:  { kind: "ring", code: "B",  color: "#0070c0", ja: "横浜市営地下鉄ブルーライン", en: "Yokohama Subway Blue Line" },
  SMR: { kind: "fill", code: "",   color: "#e5171f", ja: "湘南モノレール",     en: "Shōnan Monorail" },
  OE:  { kind: "fill", code: "OE", color: "#2288cc", ja: "小田急江ノ島線",     en: "Odakyū Enoshima Line" },
  EN:  { kind: "fill", code: "EN", color: "#009a3e", ja: "江ノ島電鉄",         en: "Enoshima Electric Railway" },
  SG:  { kind: "jr",   code: "",   color: "#009793", ja: "相模線",             en: "Sagami Line" },
  CB:  { kind: "jr",   code: "CB", color: "#f08300", ja: "御殿場線",           en: "Gotemba Line" },
  HT:  { kind: "fill", code: "OH", color: "#c8102e", ja: "箱根登山鉄道",       en: "Hakone Tozan Railway" },
  ID:  { kind: "fill", code: "ID", color: "#0068b7", ja: "伊豆箱根大雄山線",   en: "Izuhakone Daiyūzan Line" },
  IT:  { kind: "jr",   code: "",   color: "#009fe8", ja: "伊東線",             en: "Itō Line" },
  CA:  { kind: "jr",   code: "CA", color: "#f08300", ja: "東海道線 (JR東海)",  en: "Tōkaidō Line (JR Central)" }
});

// Lines added for the 京葉線 page.
Object.assign(window.LINES, {
  DRL: { kind: "fill", code: "", color: "#00a0e9", ja: "ディズニーリゾートライン", en: "Disney Resort Line" }
});

// Lines added for the 京浜東北線 page. Added only where missing, so another page's block
// (e.g. the 東海道線 one, which also defines MM / SO / YB / SMR) can define the same keys.
for (const [k, v] of Object.entries({
  JI:  { kind: "jr",   code: "JI", color: "#ffd400", ja: "鶴見線",               en: "Tsurumi Line" },
  YB:  { kind: "ring", code: "B",  color: "#0070c0", ja: "横浜市営地下鉄ブルーライン", en: "Yokohama Subway Blue Line" },
  MM:  { kind: "fill", code: "MM", color: "#09357f", ja: "みなとみらい線",       en: "Minatomirai Line" },
  SO:  { kind: "fill", code: "SO", color: "#1b4d9b", ja: "相鉄線",               en: "Sōtetsu Line" },
  SMR: { kind: "fill", code: "SMR", color: "#e95504", ja: "湘南モノレール",      en: "Shōnan Monorail" },
  TM:  { kind: "fill", code: "TM", color: "#ae0378", ja: "東急多摩川線",         en: "Tōkyū Tamagawa Line" },
  OMT: { kind: "fill", code: "OM", color: "#f18c43", ja: "東急大井町線",         en: "Tōkyū Ōimachi Line" },
  TD:  { kind: "fill", code: "TD", color: "#1ca9e2", ja: "東武アーバンパークライン", en: "Tōbu Urban Park Line" },
  NS:  { kind: "fill", code: "NS", color: "#00a29a", ja: "ニューシャトル",       en: "New Shuttle" },
  KSL: { kind: "fill", code: "SL", color: "#00a4c9", ja: "金沢シーサイドライン", en: "Kanazawa Seaside Line" }
})) if (!window.LINES[k]) window.LINES[k] = v;

// Lines added for the 東北新幹線 page. The six Shinkansen pages share these SK* keys (agreed between them);
// added only where missing, so each page's block can define the same ones.
for (const [k, v] of Object.entries({
  SKT: { kind: "sk",   code: "",   color: "#1b5fae", ja: "東海道新幹線",       en: "Tōkaidō Shinkansen", page: "../tokaido-shinkansen/" },
  SKH: { kind: "sk",   code: "",   color: "#00a95f", ja: "東北新幹線",         en: "Tōhoku Shinkansen", page: "../tohoku-shinkansen/" },
  SKY: { kind: "sk",   code: "",   color: "#f39700", ja: "山形新幹線",         en: "Yamagata Shinkansen" },
  SKA: { kind: "sk",   code: "",   color: "#e4007f", ja: "秋田新幹線",         en: "Akita Shinkansen" },
  SKJ: { kind: "sk",   code: "",   color: "#f26f9f", ja: "上越新幹線",         en: "Jōetsu Shinkansen" },
  SKR: { kind: "sk",   code: "",   color: "#b4975a", ja: "北陸新幹線",         en: "Hokuriku Shinkansen" },
  MTL: { kind: "jr",   code: "",   color: "#a8a39d", ja: "水戸線",             en: "Mito Line" },
  RML: { kind: "jr",   code: "",   color: "#a8a39d", ja: "両毛線",             en: "Ryōmō Line" },
  NKL: { kind: "jr",   code: "",   color: "#a8a39d", ja: "日光線",             en: "Nikkō Line" },
  ULR: { kind: "fill", code: "",   color: "#ffd400", ja: "宇都宮ライトレール", en: "Utsunomiya Light Rail" },
  THL: { kind: "jr",   code: "",   color: "#a8a39d", ja: "東北本線",           en: "Tōhoku Main Line" },
  BWL: { kind: "jr",   code: "",   color: "#a8a39d", ja: "磐越西線",           en: "Ban'etsu West Line" },
  BEL: { kind: "jr",   code: "",   color: "#a8a39d", ja: "磐越東線",           en: "Ban'etsu East Line" },
  SUL: { kind: "jr",   code: "",   color: "#a8a39d", ja: "水郡線",             en: "Suigun Line" },
  OUL: { kind: "jr",   code: "",   color: "#a8a39d", ja: "奥羽本線",           en: "Ōu Main Line" },
  AB:  { kind: "fill", code: "AB", color: "#00a0e9", ja: "阿武隈急行",         en: "Abukuma Express" },
  FKE: { kind: "fill", code: "",   color: "#e60012", ja: "福島交通飯坂線",     en: "Fukushima Kōtsū Iizaka Line" },
  SSL: { kind: "jr",   code: "",   color: "#00a0e9", ja: "仙石線",             en: "Senseki Line" },
  SZL: { kind: "jr",   code: "",   color: "#a8a39d", ja: "仙山線",             en: "Senzan Line" },
  SAA: { kind: "fill", code: "",   color: "#0068b7", ja: "仙台空港アクセス線", en: "Sendai Airport Line" },
  SDN: { kind: "ring", code: "N",  color: "#009944", ja: "仙台市地下鉄南北線", en: "Sendai Subway Namboku Line" },
  SDT: { kind: "ring", code: "T",  color: "#00a0e9", ja: "仙台市地下鉄東西線", en: "Sendai Subway Tōzai Line" },
  RTL: { kind: "jr",   code: "",   color: "#a8a39d", ja: "陸羽東線",           en: "Rikuu East Line" },
  OFL: { kind: "jr",   code: "",   color: "#a8a39d", ja: "大船渡線",           en: "Ōfunato Line" },
  KTL: { kind: "jr",   code: "",   color: "#a8a39d", ja: "北上線",             en: "Kitakami Line" },
  KML: { kind: "jr",   code: "",   color: "#a8a39d", ja: "釜石線",             en: "Kamaishi Line" },
  YDL: { kind: "jr",   code: "",   color: "#a8a39d", ja: "山田線",             en: "Yamada Line" },
  IGR: { kind: "fill", code: "",   color: "#3fb0e0", ja: "IGRいわて銀河鉄道",  en: "IGR Iwate Galaxy Railway" },
  HNL: { kind: "jr",   code: "",   color: "#a8a39d", ja: "八戸線",             en: "Hachinohe Line" },
  AOI: { kind: "fill", code: "",   color: "#0075c2", ja: "青い森鉄道",         en: "Aoimori Railway" },
  TGL: { kind: "jr",   code: "",   color: "#a8a39d", ja: "津軽線 (津軽二股)",  en: "Tsugaru Line (Tsugaru-Futamata)" },
  DIR: { kind: "fill", code: "",   color: "#00a7a7", ja: "道南いさりび鉄道",   en: "South Hokkaidō Railway" },
  HKL: { kind: "jr",   code: "H",  color: "#a8a39d", ja: "函館本線",           en: "Hakodate Main Line" }
})) if (!window.LINES[k]) window.LINES[k] = v;

// Lines added for the 山形新幹線 page (its other transfers are in the 東北新幹線 block above).
for (const [k, v] of Object.entries({
  YSK: { kind: "jr",   code: "",   color: "#a8a39d", ja: "米坂線",               en: "Yonesaka Line" },
  FNL: { kind: "fill", code: "",   color: "#e95d8b", ja: "山形鉄道フラワー長井線", en: "Yamagata Railway Flower Nagai Line" },
  ATR: { kind: "jr",   code: "",   color: "#a8a39d", ja: "左沢線",               en: "Aterazawa Line" },
  RUW: { kind: "jr",   code: "",   color: "#a8a39d", ja: "陸羽西線",             en: "Rikuu West Line" }
})) if (!window.LINES[k]) window.LINES[k] = v;

// Lines added for the 北陸新幹線 page. The six Shinkansen pages share these keys (agreed between them);
// each page adds them only where missing, so it doesn't matter which page's block lands first.
// 秩父鉄道, 上越線 (JOL), 信越本線 and 上信電鉄 (JSD) come from the 上越新幹線 block below.
for (const [k, v] of Object.entries({
  SKT: { kind: "sk",   code: "",   color: "#1b5fae", ja: "東海道新幹線",       en: "Tōkaidō Shinkansen", page: "../tokaido-shinkansen/" },
  SKH: { kind: "sk",   code: "",   color: "#00a95f", ja: "東北新幹線",         en: "Tōhoku Shinkansen", page: "../tohoku-shinkansen/" },
  SKY: { kind: "sk",   code: "",   color: "#f39700", ja: "山形新幹線",         en: "Yamagata Shinkansen" },
  SKA: { kind: "sk",   code: "",   color: "#e4007f", ja: "秋田新幹線",         en: "Akita Shinkansen" },
  SKJ: { kind: "sk",   code: "",   color: "#f26f9f", ja: "上越新幹線",         en: "Jōetsu Shinkansen" },
  SKR: { kind: "sk",   code: "",   color: "#b4975a", ja: "北陸新幹線",         en: "Hokuriku Shinkansen" },
  SNR: { kind: "fill", code: "",   color: "#d6003a", ja: "しなの鉄道",         en: "Shinano Railway" },
  KUM: { kind: "jr",   code: "",   color: "#4fa64c", ja: "小海線",             en: "Koumi Line" },
  UDB: { kind: "fill", code: "BE", color: "#1e50a2", ja: "上田電鉄別所線",     en: "Ueda Electric Railway Bessho Line" },
  SNO: { kind: "jr",   code: "",   color: "#00a7db", ja: "篠ノ井線",           en: "Shinonoi Line" },
  IIY: { kind: "jr",   code: "",   color: "#f39800", ja: "飯山線",             en: "Iiyama Line" },
  NGD: { kind: "fill", code: "N",  color: "#e60012", ja: "長野電鉄",           en: "Nagano Electric Railway" },
  ETR: { kind: "fill", code: "",   color: "#e4007f", ja: "えちごトキめき鉄道", en: "Echigo TOKImeki Railway" },
  OIT: { kind: "jr",   code: "",   color: "#00a7db", ja: "大糸線",             en: "Ōito Line" },
  TCR: { kind: "fill", code: "",   color: "#e60012", ja: "富山地方鉄道",       en: "Toyama Chihō Railway" },
  AIR: { kind: "fill", code: "",   color: "#00a497", ja: "あいの風とやま鉄道", en: "Ainokaze Toyama Railway" },
  TKH: { kind: "jr",   code: "",   color: "#a0522d", ja: "高山本線",           en: "Takayama Main Line" },
  TCT: { kind: "fill", code: "",   color: "#e95295", ja: "富山地鉄 市内電車",  en: "Toyama City Tram" },
  JHN: { kind: "jr",   code: "",   color: "#5a8d3d", ja: "城端線",             en: "Jōhana Line" },
  IRI: { kind: "fill", code: "",   color: "#1e88c7", ja: "IRいしかわ鉄道",     en: "IR Ishikawa Railway" },
  NNO: { kind: "jr",   code: "",   color: "#c0392b", ja: "七尾線",             en: "Nanao Line" },
  HKA: { kind: "fill", code: "",   color: "#f08300", ja: "北陸鉄道浅野川線",   en: "Hokutetsu Asanogawa Line" },
  HPL: { kind: "fill", code: "",   color: "#f4a6c0", ja: "ハピラインふくい",   en: "Hapi-Line Fukui" },
  KTB: { kind: "jr",   code: "",   color: "#2e8b57", ja: "越美北線",           en: "Etsumi-Hoku Line" },
  ECR: { kind: "fill", code: "",   color: "#e4007f", ja: "えちぜん鉄道",       en: "Echizen Railway" },
  FKR: { kind: "fill", code: "F",  color: "#008e4b", ja: "福井鉄道",           en: "Fukui Railway" },
  BWK: { kind: "jr",   code: "A",  color: "#0072bc", ja: "北陸本線 (琵琶湖線方面)", en: "Hokuriku Line (to Maibara)" },
  OBM: { kind: "jr",   code: "",   color: "#2ca9e1", ja: "小浜線",             en: "Obama Line" }
})) if (!window.LINES[k]) window.LINES[k] = v;

// Pages added for the lines from 山手線 to 横浜: 東急東横線 + みなとみらい線 (one through page), 京急本線, and 江ノ電.
window.LINES.TY.page = "../toyoko-line/";
window.LINES.MM.page = "../toyoko-line/";
window.LINES.KK.page = "../keikyu-line/";
window.LINES.KS.page = "../keisei-line/"; // 京成本線 + 押上線; the 千葉線 stations use KSCB (no page yet)
window.LINES.KSCB = window.LINES.KSCB || { kind: "fill", code: "KS", color: "#005aaa", ja: "京成千葉線", en: "Keisei Chiba Line" };

// ── Opening another line's page at the same station ──
// A transfer link carries the station's name and position (…/chuo-line/#at=東京&lat=…&lon=…), and the
// page it opens looks the station up with findStation(): same name first (ignoring 〈…〉 / （…） notes and
// ヶ / ケ spellings), then a station joined to it under another name (STATION_GROUPS), then the nearest
// station within 10 km, for links to a page that stops short of the station (上野東京ライン's link from 東京 to the
// 常磐線 page, which starts at 上野; 武蔵野線 trains run on to 南船橋, past the end of its page at 西船橋).
// Returns the index into `stations`, or -1.
window.STATION_GROUPS = [
  ["御徒町", "上野広小路", "仲御徒町", "上野御徒町"],
  ["有楽町", "日比谷"],
  ["銀座", "銀座一丁目"],
  ["浜松町", "大門"],
  ["田町", "三田"],
  ["原宿", "明治神宮前"],
  ["新宿", "新宿西口"],
  ["新橋", "汐留"],
  ["東京", "大手町"],
  ["秋葉原", "岩本町"],
  ["御茶ノ水", "新御茶ノ水", "淡路町", "小川町"],
  ["新日本橋", "三越前"],
  ["馬喰町", "馬喰横山", "東日本橋"],
  ["大久保", "新大久保"],
  ["千駄ケ谷", "国立競技場"],
  ["国会議事堂前", "溜池山王"],
  ["赤坂見附", "永田町"],
  ["虎ノ門", "虎ノ門ヒルズ"],
  ["後楽園", "春日"],
  ["蒲田", "京急蒲田"],
  ["川崎", "京急川崎"],
  ["鶴見", "京急鶴見"],
  ["新子安", "京急新子安"],
  ["東神奈川", "京急東神奈川"],
  ["上野", "京成上野"],
  ["本八幡", "京成八幡"],
  ["船橋", "京成船橋"],
  ["津田沼", "京成津田沼"]
];
window.findStation = (stations, name, lat, lon) => {
  const norm = (s) => String(s || "").replace(/[〈（(].*?[〉）)]/g, "").replace(/[ヶヵ]/g, "ケ").replace(/\s/g, "");
  const km = (s) => isFinite(lat) && isFinite(lon)
    ? Math.hypot((s.lat - lat) * 111, (s.lon - lon) * 111 * Math.cos(lat * Math.PI / 180)) : 0;
  const nearest = (idx) => idx.reduce((b, i) => (b < 0 || km(stations[i]) < km(stations[b]) ? i : b), -1);
  const all = stations.map((s, i) => i), n = norm(name);
  const same = all.filter((i) => norm(stations[i].ja) === n);
  if (same.length) return nearest(same);
  const group = window.STATION_GROUPS.find((g) => g.includes(n));
  const joined = group ? all.filter((i) => group.includes(norm(stations[i].ja))) : [];
  if (joined.length) return nearest(joined);
  const near = nearest(all);
  return near >= 0 && isFinite(lat) && isFinite(lon) && km(stations[near]) <= 10 ? near : -1;
};

// Lines added for the 上越新幹線 page. The Shinkansen keys are shared by all six Shinkansen pages
// (SKT 東海道, SKS 山陽, SKH 東北, SKHK 北海道, SKY 山形, SKA 秋田, SKJ 上越, SKR 北陸); added only where missing.
// Also used by the 東海道 / 山陽新幹線 pages (SKK and the Chūbu / Kansai / Chūgoku / Kyūshū lines, a first draft).
for (const [k, v] of Object.entries({
  SKT: { kind: "sk",   code: "",   color: "#1b5fae", ja: "東海道新幹線",       en: "Tōkaidō Shinkansen", page: "../tokaido-shinkansen/" },
  SKH: { kind: "sk",   code: "",   color: "#00a95f", ja: "東北新幹線",         en: "Tōhoku Shinkansen", page: "../tohoku-shinkansen/" },
  SKY: { kind: "sk",   code: "",   color: "#f39700", ja: "山形新幹線",         en: "Yamagata Shinkansen" },
  SKA: { kind: "sk",   code: "",   color: "#e4007f", ja: "秋田新幹線",         en: "Akita Shinkansen" },
  SKJ: { kind: "sk",   code: "",   color: "#f26f9f", ja: "上越新幹線",         en: "Jōetsu Shinkansen" },
  SKR: { kind: "sk",   code: "",   color: "#b4975a", ja: "北陸新幹線",         en: "Hokuriku Shinkansen" },
  SKK: { kind: "sk",   code: "",   color: "#e60012", ja: "九州新幹線",         en: "Kyūshū Shinkansen" },
  IZ:  { kind: "fill", code: "IS", color: "#0068b7", ja: "伊豆箱根駿豆線",     en: "Izuhakone Sunzu Line" },
  SZR: { kind: "fill", code: "SZ", color: "#f39800", ja: "静岡鉄道 (新静岡)",  en: "Shizuoka Railway" },
  TNH: { kind: "fill", code: "",   color: "#ec6d00", ja: "天竜浜名湖鉄道",     en: "Tenryū Hamanako Railroad" },
  ENT: { kind: "fill", code: "",   color: "#e60012", ja: "遠州鉄道 (新浜松)",  en: "Enshū Railway" },
  IDA: { kind: "jr",   code: "CD", color: "#f08300", ja: "飯田線",             en: "Iida Line" },
  CFC: { kind: "jr",   code: "CF", color: "#f08300", ja: "中央本線 (JR東海)",  en: "Chūō Main Line (JR Central)" },
  KSC: { kind: "jr",   code: "CJ", color: "#f08300", ja: "関西本線",           en: "Kansai Main Line" },
  MEI: { kind: "fill", code: "",   color: "#e2001b", ja: "名鉄線",             en: "Meitetsu Line" },
  TTB: { kind: "fill", code: "",   color: "#e95504", ja: "豊橋鉄道",           en: "Toyohashi Railroad" },
  KIN: { kind: "fill", code: "",   color: "#d7003a", ja: "近鉄線",             en: "Kintetsu Line" },
  NHG: { kind: "ring", code: "H",  color: "#f6aa00", ja: "名古屋市営地下鉄東山線", en: "Nagoya Subway Higashiyama Line" },
  NSD: { kind: "ring", code: "S",  color: "#e5171f", ja: "名古屋市営地下鉄桜通線", en: "Nagoya Subway Sakura-dōri Line" },
  AON: { kind: "fill", code: "AN", color: "#0067b0", ja: "あおなみ線",         en: "Aonami Line" },
  OMI: { kind: "fill", code: "OR", color: "#0091d8", ja: "近江鉄道",           en: "Ōmi Railway" },
  JWA: { kind: "jr",   code: "A",  color: "#0072bc", ja: "JR京都・神戸線 / 琵琶湖線", en: "JR Kyōto / Kōbe / Biwako Line" },
  JWB: { kind: "jr",   code: "B",  color: "#00b2e5", ja: "湖西線",             en: "Kosei Line" },
  JWD: { kind: "jr",   code: "D",  color: "#b57a2c", ja: "奈良線",             en: "Nara Line" },
  JWE: { kind: "jr",   code: "E",  color: "#7d2d8a", ja: "嵯峨野線",           en: "Sagano Line" },
  JWF: { kind: "jr",   code: "F",  color: "#2d4d9c", ja: "おおさか東線",       en: "Osaka Higashi Line" },
  KMK: { kind: "ring", code: "K",  color: "#3aa36b", ja: "京都市営地下鉄烏丸線", en: "Kyoto Subway Karasuma Line" },
  OMM: { kind: "ring", code: "M",  color: "#e5171f", ja: "大阪メトロ御堂筋線", en: "Osaka Metro Midōsuji Line" },
  KBS: { kind: "ring", code: "S",  color: "#00a85f", ja: "神戸市営地下鉄西神・山手線", en: "Kobe Subway Seishin-Yamate Line" },
  BTN: { kind: "jr",   code: "J",  color: "#a8a39d", ja: "播但線",             en: "Bantan Line" },
  KSN: { kind: "jr",   code: "K",  color: "#a8a39d", ja: "姫新線",             en: "Kishin Line" },
  SYE: { kind: "fill", code: "SY", color: "#e60012", ja: "山陽電鉄 (山陽姫路)", en: "San'yō Electric Railway" },
  SYO: { kind: "jr",   code: "",   color: "#0072bc", ja: "山陽本線",           en: "San'yō Main Line" },
  AKO: { kind: "jr",   code: "",   color: "#a8a39d", ja: "赤穂線",             en: "Akō Line" },
  SET: { kind: "jr",   code: "M",  color: "#0f82c8", ja: "瀬戸大橋線",         en: "Seto-Ōhashi Line" },
  HKB: { kind: "jr",   code: "V",  color: "#a8a39d", ja: "伯備線",             en: "Hakubi Line" },
  TYM: { kind: "jr",   code: "T",  color: "#a8a39d", ja: "津山線",             en: "Tsuyama Line" },
  KIB: { kind: "jr",   code: "U",  color: "#a8a39d", ja: "桃太郎線 (吉備線)",  en: "Momotarō Line" },
  OKD: { kind: "fill", code: "",   color: "#e60012", ja: "岡山電気軌道",       en: "Okayama Electric Tramway" },
  FKU: { kind: "jr",   code: "Z",  color: "#a8a39d", ja: "福塩線",             en: "Fukuen Line" },
  KUR: { kind: "jr",   code: "Y",  color: "#a8a39d", ja: "呉線",               en: "Kure Line" },
  GEB: { kind: "jr",   code: "P",  color: "#a8a39d", ja: "芸備線",             en: "Geibi Line" },
  HDN: { kind: "fill", code: "",   color: "#00a040", ja: "広島電鉄",           en: "Hiroden" },
  NSK: { kind: "fill", code: "",   color: "#0068b7", ja: "錦川鉄道 (清流新岩国)", en: "Nishikigawa Railway" },
  YMG: { kind: "jr",   code: "",   color: "#a8a39d", ja: "山口線",             en: "Yamaguchi Line" },
  UBE: { kind: "jr",   code: "",   color: "#a8a39d", ja: "宇部線",             en: "Ube Line" },
  MIN: { kind: "jr",   code: "",   color: "#a8a39d", ja: "美祢線",             en: "Mine Line" },
  KGS: { kind: "jr",   code: "",   color: "#e60012", ja: "鹿児島本線",         en: "Kagoshima Main Line" },
  NPO: { kind: "jr",   code: "",   color: "#e60012", ja: "日豊本線",           en: "Nippō Main Line" },
  HTH: { kind: "jr",   code: "",   color: "#a8a39d", ja: "日田彦山線",         en: "Hitahikosan Line" },
  KTM: { kind: "fill", code: "",   color: "#00a0e9", ja: "北九州モノレール",   en: "Kitakyūshū Monorail" },
  FKY: { kind: "jr",   code: "",   color: "#a8a39d", ja: "福北ゆたか線",       en: "Fukuhoku Yutaka Line" },
  FKK: { kind: "ring", code: "K",  color: "#f37021", ja: "福岡市地下鉄空港線", en: "Fukuoka Subway Airport Line" },
  FKN: { kind: "ring", code: "N",  color: "#00a29a", ja: "福岡市地下鉄七隈線", en: "Fukuoka Subway Nanakuma Line" },
  JOL: { kind: "jr",   code: "",   color: "#0f8fd8", ja: "上越線",             en: "Jōetsu Line" },
  SNE: { kind: "jr",   code: "",   color: "#2f9a48", ja: "信越本線",           en: "Shin'etsu Main Line" },
  RYM: { kind: "jr",   code: "",   color: "#f8a10d", ja: "両毛線",             en: "Ryōmō Line" },
  JSD: { kind: "fill", code: "",   color: "#d7282f", ja: "上信電鉄",           en: "Jōshin Electric Railway" },
  CHC: { kind: "fill", code: "",   color: "#00a497", ja: "秩父鉄道",           en: "Chichibu Railway" },
  HHK: { kind: "fill", code: "",   color: "#1d2088", ja: "北越急行ほくほく線", en: "Hokuetsu Express Hokuhoku Line" },
  YHK: { kind: "jr",   code: "",   color: "#e5007f", ja: "弥彦線",             en: "Yahiko Line" },
  HSN: { kind: "jr",   code: "",   color: "#d2287a", ja: "白新線",             en: "Hakushin Line" },
  ESG: { kind: "jr",   code: "",   color: "#0082c6", ja: "越後線",             en: "Echigo Line" }
})) if (!window.LINES[k]) window.LINES[k] = v;

// Lines added for the 秋田新幹線 page. Added only where missing, like the 京浜東北線 block, so the other
// Shinkansen pages can define the same SK* keys (agreed scheme: SKT SKH SKY SKA SKJ SKR).
for (const [k, v] of Object.entries({
  SKT: { kind: "sk",   code: "",  color: "#1b5fae", ja: "東海道新幹線",       en: "Tōkaidō Shinkansen", page: "../tokaido-shinkansen/" },
  SKH: { kind: "sk",   code: "",  color: "#00a95f", ja: "東北新幹線",         en: "Tōhoku Shinkansen", page: "../tohoku-shinkansen/" },
  SKY: { kind: "sk",   code: "",  color: "#f39700", ja: "山形新幹線",         en: "Yamagata Shinkansen" },
  SKA: { kind: "sk",   code: "",  color: "#e4007f", ja: "秋田新幹線",         en: "Akita Shinkansen" },
  SKJ: { kind: "sk",   code: "",  color: "#f26f9f", ja: "上越新幹線",         en: "Jōetsu Shinkansen" },
  SKR: { kind: "sk",   code: "",  color: "#b4975a", ja: "北陸新幹線",         en: "Hokuriku Shinkansen" },
  JTH: { kind: "jr",   code: "",  color: "#3eb370", ja: "東北本線",           en: "Tōhoku Main Line" },
  JSS: { kind: "jr",   code: "",  color: "#00a7db", ja: "仙石線",             en: "Senseki Line" },
  JSZ: { kind: "jr",   code: "",  color: "#72b84f", ja: "仙山線",             en: "Senzan Line" },
  SAL: { kind: "fill", code: "",  color: "#1a4c9f", ja: "仙台空港アクセス線", en: "Sendai Airport Line" },
  SDN: { kind: "ring", code: "N", color: "#00a54f", ja: "仙台市地下鉄南北線", en: "Sendai Subway Namboku Line" },
  SDT: { kind: "ring", code: "T", color: "#00a0de", ja: "仙台市地下鉄東西線", en: "Sendai Subway Tōzai Line" },
  JTZ: { kind: "jr",   code: "",  color: "#a8a39d", ja: "田沢湖線",           en: "Tazawako Line" },
  JYM: { kind: "jr",   code: "",  color: "#a8a39d", ja: "山田線",             en: "Yamada Line" },
  IGR: { kind: "fill", code: "",  color: "#ef8200", ja: "IGRいわて銀河鉄道",  en: "IGR Iwate Galaxy Railway" },
  AN:  { kind: "fill", code: "",  color: "#d7000f", ja: "秋田内陸縦貫鉄道",   en: "Akita Nairiku Line" },
  JOU: { kind: "jr",   code: "",  color: "#a8a39d", ja: "奥羽本線",           en: "Ōu Main Line" },
  JUE: { kind: "jr",   code: "",  color: "#a8a39d", ja: "羽越本線",           en: "Uetsu Main Line" },
  JOG: { kind: "jr",   code: "",  color: "#a8a39d", ja: "男鹿線",             en: "Oga Line" }
})) if (!window.LINES[k]) window.LINES[k] = v;

// Lines added for the 九州新幹線 and 西九州新幹線 pages. SKK was defined (without a page) by the 東海道・山陽 block;
// it now links to the 九州新幹線 page. SKN is the 西九州新幹線. Added only where missing, like the other blocks.
for (const [k, v] of Object.entries({
  SKK: { kind: "sk",   code: "",  color: "#e60012", ja: "九州新幹線",         en: "Kyūshū Shinkansen" },
  SKN: { kind: "sk",   code: "",  color: "#e8380d", ja: "西九州新幹線",       en: "Nishi-Kyūshū Shinkansen" },
  NAG: { kind: "jr",   code: "",  color: "#a8a39d", ja: "長崎本線",           en: "Nagasaki Main Line" },
  KYD: { kind: "jr",   code: "",  color: "#a8a39d", ja: "久大本線",           en: "Kyūdai Main Line" },
  HHI: { kind: "jr",   code: "",  color: "#a8a39d", ja: "豊肥本線",           en: "Hōhi Main Line" },
  MSU: { kind: "jr",   code: "",  color: "#a8a39d", ja: "三角線",             en: "Misumi Line" },
  KCT: { kind: "fill", code: "",  color: "#00a051", ja: "熊本市電",           en: "Kumamoto City Tram" },
  HSO: { kind: "fill", code: "",  color: "#f08300", ja: "肥薩おれんじ鉄道",   en: "Hisatsu Orange Railway" },
  IBS: { kind: "jr",   code: "",  color: "#a8a39d", ja: "指宿枕崎線",         en: "Ibusuki Makurazaki Line" },
  KGT: { kind: "fill", code: "",  color: "#009944", ja: "鹿児島市電",         en: "Kagoshima City Tram" },
  SSB: { kind: "jr",   code: "",  color: "#a8a39d", ja: "佐世保線 (リレーかもめ)", en: "Sasebo Line (Relay Kamome)" },
  OMR: { kind: "jr",   code: "",  color: "#a8a39d", ja: "大村線",             en: "Ōmura Line" },
  SBR: { kind: "fill", code: "",  color: "#e60012", ja: "島原鉄道",           en: "Shimabara Railway" },
  NDK: { kind: "fill", code: "",  color: "#00a0e9", ja: "長崎電気軌道",       en: "Nagasaki Electric Tramway" }
})) if (!window.LINES[k]) window.LINES[k] = v;


// Pages for the 京都市営地下鉄: 烏丸線 (KMK, defined by the 東海道新幹線 block above) and 東西線 (KTZ, a
// different line from the 東京メトロ東西線 "T"). 烏丸御池 joins them; the 烏丸線 京都 station links to the Shinkansen page.
window.LINES.KMK.page = "../kyoto-karasuma-line/";
window.LINES.KTZ = window.LINES.KTZ || { kind: "ring", code: "T", color: "#ee5a24", ja: "京都市営地下鉄東西線", en: "Kyoto Subway Tōzai Line", page: "../kyoto-tozai-line/" };

// Pages for the 神戸市営地下鉄: 北神線 + 西神・山手線 (one through page, KBS: defined by the 東海道新幹線 block
// above, whose 新神戸 chip now links to it) and 海岸線 (KBK). 三宮 / 三宮・花時計前 and 新長田 join them.
window.LINES.KBS.page = "../kobe-seishin-yamate-line/";
window.LINES.KBK = window.LINES.KBK || { kind: "ring", code: "K", color: "#1e78c8", ja: "神戸市営地下鉄海岸線", en: "Kobe Subway Kaigan Line", page: "../kobe-kaigan-line/" };
window.STATION_GROUPS.push(
  ["三宮", "三宮・花時計前", "三ノ宮", "神戸三宮"],
  ["湊川公園", "湊川"],
  ["長田", "高速長田"],
  ["旧居留地・大丸前", "元町"],
  ["ハーバーランド", "神戸", "高速神戸"]
);

// Pages for the 横浜市営地下鉄: ブルーライン (YB, defined by the 東海道線 block above) and グリーンライン (YG, first
// defined by the 東横線 page; defined here too so every page's chip links). センター南 / センター北 join them.
window.LINES.YB.page = "../yokohama-blue-line/";
window.LINES.YG = window.LINES.YG || { kind: "ring", code: "G", color: "#00a352", ja: "横浜市営地下鉄グリーンライン", en: "Yokohama Subway Green Line" };
window.LINES.YG.page = "../yokohama-green-line/";

// Pages for the 仙台市地下鉄: 南北線 (SDN) and 東西線 (SDT), both defined by the 東北新幹線 block above
// (different lines from the 東京メトロ南北線 "N" / 東西線 "T"). 仙台 joins them and links to the 東北新幹線 page.
window.LINES.SDN.page = "../sendai-namboku-line/";
window.LINES.SDT.page = "../sendai-tozai-line/";

// Pages for the 福岡市地下鉄: 空港線 (FKK) and 七隈線 (FKN), both defined by the 東海道新幹線 block above, and
// 箱崎線 (FKH, a branch on the 空港線 page from 中洲川端, where its trains run through). 博多 joins 空港線, 七隈線 and the 山陽 / 九州新幹線, and
// 空港線 天神 ↔ 七隈線 天神南 is an official walking transfer under a different name.
window.LINES.FKK.page = "../fukuoka-kuko-line/";
window.LINES.FKN.page = "../fukuoka-nanakuma-line/";
window.LINES.FKH = window.LINES.FKH || { kind: "ring", code: "H", color: "#1d63b8", ja: "福岡市地下鉄箱崎線", en: "Fukuoka Subway Hakozaki Line" };
window.LINES.FKH.page = "../fukuoka-kuko-line/";
window.STATION_GROUPS.push(["天神", "天神南"]);

// Pages for the 名古屋市営地下鉄 (six lines). NHG 東山線 and NSD 桜通線 were defined by the 東海道新幹線 block
// above; NMJ 名城線 (loop), NMK 名港線, NTM 鶴舞線 and NKI 上飯田線 are new, with the private lines they meet.
// The 名古屋 stations of 東山線 / 桜通線 link to the Shinkansen page and back. Added only where missing.
for (const [k, v] of Object.entries({
  NMJ: { kind: "ring", code: "M",  color: "#8b5fa8", ja: "名古屋市営地下鉄名城線", en: "Nagoya Subway Meijō Line" },
  NMK: { kind: "ring", code: "E",  color: "#8b5fa8", ja: "名古屋市営地下鉄名港線", en: "Nagoya Subway Meikō Line" },
  NTM: { kind: "ring", code: "T",  color: "#00a0de", ja: "名古屋市営地下鉄鶴舞線", en: "Nagoya Subway Tsurumai Line" },
  NKI: { kind: "ring", code: "K",  color: "#e85298", ja: "名古屋市営地下鉄上飯田線", en: "Nagoya Subway Kamiiida Line" },
  MIY: { kind: "fill", code: "IY", color: "#e2001b", ja: "名鉄犬山線",         en: "Meitetsu Inuyama Line" },
  MTY: { kind: "fill", code: "TT", color: "#e2001b", ja: "名鉄豊田線",         en: "Meitetsu Toyota Line" },
  MKM: { kind: "fill", code: "KM", color: "#e2001b", ja: "名鉄小牧線",         en: "Meitetsu Komaki Line" },
  MST: { kind: "fill", code: "ST", color: "#e2001b", ja: "名鉄瀬戸線 (栄町 / 大曽根)", en: "Meitetsu Seto Line" },
  YTL: { kind: "fill", code: "",   color: "#e60012", ja: "ゆとりーとライン",   en: "Yutorito Line (guideway bus)" },
  LNM: { kind: "fill", code: "L",  color: "#0068b7", ja: "リニモ (東部丘陵線)", en: "Linimo" }
})) if (!window.LINES[k]) window.LINES[k] = v;
Object.assign(window.LINES.NHG, { page: "../nagoya-higashiyama-line/" });
Object.assign(window.LINES.NSD, { page: "../nagoya-sakura-dori-line/" });
window.LINES.NMJ.page = "../nagoya-meijo-line/";
window.LINES.NMK.page = "../nagoya-meijo-line/"; // 名港線 and 上飯田線: branches on the 名城線 page
window.LINES.NTM.page = "../nagoya-tsurumai-line/";
window.LINES.NKI.page = "../nagoya-meijo-line/";

// Pages for the 大阪メトロ (Osaka Metro): the eight subway lines and the ニュートラム 南港ポートタウン線.
// OMM (御堂筋線) was defined by the 東海道新幹線 block above and now links to its page, so 新大阪 joins the two.
// The other Kansai lines here are used by the Osaka Metro pages (added only where missing, like the other blocks).
window.LINES.OMM.page = "../osaka-midosuji-line/";
for (const [k, v] of Object.entries({
  OMTN: { kind: "ring", code: "T",  color: "#522886", ja: "大阪メトロ谷町線",       en: "Osaka Metro Tanimachi Line", page: "../osaka-tanimachi-line/" },
  OMYB: { kind: "ring", code: "Y",  color: "#0078ba", ja: "大阪メトロ四つ橋線",     en: "Osaka Metro Yotsubashi Line", page: "../osaka-yotsubashi-line/" },
  OMCH: { kind: "ring", code: "C",  color: "#019a66", ja: "大阪メトロ中央線",       en: "Osaka Metro Chūō Line", page: "../osaka-chuo-line/" },
  OMSN: { kind: "ring", code: "S",  color: "#e44d93", ja: "大阪メトロ千日前線",     en: "Osaka Metro Sennichimae Line", page: "../osaka-sennichimae-line/" },
  OMSK: { kind: "ring", code: "K",  color: "#814721", ja: "大阪メトロ堺筋線",       en: "Osaka Metro Sakaisuji Line", page: "../osaka-sakaisuji-line/" },
  OMNG: { kind: "ring", code: "N",  color: "#a9cc51", ja: "大阪メトロ長堀鶴見緑地線", en: "Osaka Metro Nagahori Tsurumi-ryokuchi Line", page: "../osaka-nagahori-tsurumi-ryokuchi-line/" },
  OMIM: { kind: "ring", code: "I",  color: "#ee7b1a", ja: "大阪メトロ今里筋線",     en: "Osaka Metro Imazatosuji Line", page: "../osaka-imazatosuji-line/" },
  OMPT: { kind: "ring", code: "P",  color: "#00a3e0", ja: "ニュートラム 南港ポートタウン線", en: "New Tram Nankō Port Town Line" },
  JWO:  { kind: "jr",   code: "O",  color: "#e8422e", ja: "大阪環状線",             en: "Osaka Loop Line" },
  JWH:  { kind: "jr",   code: "H",  color: "#e4007f", ja: "JR東西線・学研都市線",   en: "JR Tōzai / Gakkentoshi Line" },
  JWG:  { kind: "jr",   code: "G",  color: "#f9c000", ja: "JR宝塚線",               en: "JR Takarazuka Line" },
  JWQ:  { kind: "jr",   code: "Q",  color: "#009944", ja: "大和路線",               en: "Yamatoji Line" },
  JWR:  { kind: "jr",   code: "R",  color: "#f39800", ja: "阪和線",                 en: "Hanwa Line" },
  HKU:  { kind: "fill", code: "HK", color: "#8c1d2f", ja: "阪急線 (大阪梅田)",      en: "Hankyū Lines (Ōsaka-umeda)" },
  HKS:  { kind: "fill", code: "HK", color: "#8c1d2f", ja: "阪急千里線",             en: "Hankyū Senri Line" },
  HSM:  { kind: "fill", code: "HS", color: "#0068b7", ja: "阪神本線",               en: "Hanshin Main Line" },
  HNB:  { kind: "fill", code: "HS", color: "#0068b7", ja: "阪神なんば線",           en: "Hanshin Namba Line" },
  KHN:  { kind: "fill", code: "KH", color: "#0f3d8f", ja: "京阪中之島線 (渡辺橋)",  en: "Keihan Nakanoshima Line (Watanabebashi)" },
  NAN:  { kind: "fill", code: "NK", color: "#e9530e", ja: "南海線",                 en: "Nankai Line" },
  NANK:  { kind: "fill", code: "NK", color: "#e9530e", ja: "南海高野線・泉北線",     en: "Nankai Kōya / Semboku Line" },
  KIK:  { kind: "fill", code: "C",  color: "#7cc242", ja: "近鉄けいはんな線",       en: "Kintetsu Keihanna Line" },
  KTQ:  { kind: "fill", code: "M",  color: "#d7003a", ja: "北大阪急行",             en: "Kita-Osaka Kyūkō" },
  OSMO: { kind: "fill", code: "",   color: "#0081cc", ja: "大阪モノレール",         en: "Osaka Monorail" },
  HNK:  { kind: "fill", code: "HN", color: "#00a040", ja: "阪堺電車",               en: "Hankai Tramway" }
})) if (!window.LINES[k]) window.LINES[k] = v;
// The Kyoto pages define KHL (京阪本線) and HKK (阪急京都線) in their own line.js; the Osaka pages use them too.
for (const [k, v] of Object.entries({
  KHL: { kind: "fill", code: "KH", color: "#0f3d8f", ja: "京阪本線",   en: "Keihan Main Line" },
  HKK: { kind: "fill", code: "HK", color: "#8c1d2f", ja: "阪急京都線", en: "Hankyū Kyōto Line" }
})) if (!window.LINES[k]) window.LINES[k] = v;
// Osaka stations joined underground (or one station) under different names, for opening another line's page there.
window.STATION_GROUPS.push(
  ["梅田", "東梅田", "西梅田", "大阪", "大阪梅田", "北新地"],
  ["なんば", "難波", "大阪難波", "JR難波"],
  ["四ツ橋", "心斎橋"],
  ["動物園前", "新今宮"],
  ["天王寺", "大阪阿部野橋"],
  ["谷町九丁目", "大阪上本町"],
  ["日本橋", "近鉄日本橋"],
  ["南森町", "大阪天満宮"],
  ["扇町", "天満"],
  ["なかもず", "中百舌鳥"]
);

// Pages for the Kansai JR and private lines: JR大阪環状線 (JWO), JR京都線・神戸線 (JWA, A31 京都 – A85 姫路), 阪急神戸線
// (HKKB) and 京都線 (HKK), 京阪本線 (KHL), 近鉄奈良線 (KNR) and 南海本線 (NAN). JWO / JWA / NAN / KHL / HKK were defined by
// the blocks above (or by the Kobe / Kyoto subway pages, as HKKB was) and now link to their pages, so every chip for them
// across the site opens the new page. The other lines here are the ones these pages transfer to (added only where missing).
for (const [k, v] of Object.entries({
  JWO:  { kind: "jr",   code: "O",  color: "#e8422e", ja: "大阪環状線",             en: "Osaka Loop Line" },
  JWA:  { kind: "jr",   code: "A",  color: "#0072bc", ja: "JR京都・神戸線 / 琵琶湖線", en: "JR Kyōto / Kōbe / Biwako Line" },
  JWBW: { kind: "jr",   code: "A",  color: "#0072bc", ja: "琵琶湖線",               en: "Biwako Line" },
  JWG:  { kind: "jr",   code: "G",  color: "#f9c000", ja: "JR宝塚線",               en: "JR Takarazuka Line" },
  JWH:  { kind: "jr",   code: "H",  color: "#e4007f", ja: "JR東西線・学研都市線",   en: "JR Tōzai / Gakkentoshi Line" },
  JWP:  { kind: "jr",   code: "P",  color: "#e86aa0", ja: "JRゆめ咲線 (桜島線)",    en: "JR Yumesaki Line" },
  JWQ:  { kind: "jr",   code: "Q",  color: "#009944", ja: "大和路線",               en: "Yamatoji Line" },
  JWR:  { kind: "jr",   code: "R",  color: "#f39800", ja: "阪和線",                 en: "Hanwa Line" },
  JWK:  { kind: "jr",   code: "",   color: "#a8a39d", ja: "紀勢本線",               en: "Kisei Main Line" },
  KGW:  { kind: "jr",   code: "",   color: "#a8a39d", ja: "加古川線",               en: "Kakogawa Line" },
  WDM:  { kind: "jr",   code: "",   color: "#a8a39d", ja: "和田岬線",               en: "Wadamisaki Line" },
  HKKB: { kind: "fill", code: "HK", color: "#8c1d2f", ja: "阪急神戸線",             en: "Hankyū Kōbe Line" },
  HKK:  { kind: "fill", code: "HK", color: "#8c1d2f", ja: "阪急京都線",             en: "Hankyū Kyōto Line" },
  HKT:  { kind: "fill", code: "HK", color: "#8c1d2f", ja: "阪急宝塚線",             en: "Hankyū Takarazuka Line" },
  HKS:  { kind: "fill", code: "HK", color: "#8c1d2f", ja: "阪急千里線",             en: "Hankyū Senri Line" },
  HKI:  { kind: "fill", code: "HK", color: "#8c1d2f", ja: "阪急今津線・伊丹線",     en: "Hankyū Imazu / Itami Line" },
  HKH:  { kind: "fill", code: "HK", color: "#8c1d2f", ja: "阪急甲陽線",             en: "Hankyū Kōyō Line" },
  HKA:  { kind: "fill", code: "HK", color: "#8c1d2f", ja: "阪急嵐山線",             en: "Hankyū Arashiyama Line" },
  HSM:  { kind: "fill", code: "HS", color: "#0068b7", ja: "阪神本線",               en: "Hanshin Main Line" },
  HNB:  { kind: "fill", code: "HS", color: "#0068b7", ja: "阪神なんば線",           en: "Hanshin Namba Line" },
  KKO:  { kind: "fill", code: "",   color: "#7a7a7a", ja: "神戸高速線",             en: "Kōbe Kōsoku Line" },
  PL:   { kind: "fill", code: "P",  color: "#1e8fd4", ja: "ポートライナー",         en: "Port Liner" },
  RKL:  { kind: "fill", code: "R",  color: "#00a0de", ja: "六甲ライナー",           en: "Rokkō Liner" },
  SYM:  { kind: "fill", code: "SY", color: "#e60012", ja: "山陽電鉄本線",           en: "San'yō Electric Railway Main Line" },
  KHL:  { kind: "fill", code: "KH", color: "#0f3d8f", ja: "京阪本線",               en: "Keihan Main Line" },
  KHN:  { kind: "fill", code: "KH", color: "#0f3d8f", ja: "京阪中之島線",           en: "Keihan Nakanoshima Line" },
  KHU:  { kind: "fill", code: "KH", color: "#0f3d8f", ja: "京阪宇治線",             en: "Keihan Uji Line" },
  KHO:  { kind: "fill", code: "KH", color: "#0f3d8f", ja: "京阪交野線",             en: "Keihan Katano Line" },
  EIZ:  { kind: "fill", code: "E",  color: "#d6006f", ja: "叡山電車",               en: "Eizan Electric Railway" },
  RDN:  { kind: "fill", code: "A",  color: "#7b2d6b", ja: "嵐電 嵐山本線",          en: "Randen Arashiyama Line" },
  KNR:  { kind: "fill", code: "A",  color: "#d7003a", ja: "近鉄奈良線",             en: "Kintetsu Nara Line" },
  KNB:  { kind: "fill", code: "A",  color: "#d7003a", ja: "近鉄難波線",             en: "Kintetsu Namba Line" },
  KIO:  { kind: "fill", code: "D",  color: "#d7003a", ja: "近鉄大阪線",             en: "Kintetsu Osaka Line" },
  KKY:  { kind: "fill", code: "B",  color: "#d7003a", ja: "近鉄京都線・橿原線",     en: "Kintetsu Kyōto / Kashihara Line" },
  KIG:  { kind: "fill", code: "G",  color: "#d7003a", ja: "近鉄生駒線",             en: "Kintetsu Ikoma Line" },
  KIM:  { kind: "fill", code: "F",  color: "#d7003a", ja: "近鉄南大阪線 (大阪阿部野橋)", en: "Kintetsu Minami-Osaka Line" },
  NAN:  { kind: "fill", code: "NK", color: "#e9530e", ja: "南海線",                 en: "Nankai Line" },
  NKA:  { kind: "fill", code: "NK", color: "#e9530e", ja: "南海空港線",             en: "Nankai Airport Line" },
  NKT:  { kind: "fill", code: "NK", color: "#e9530e", ja: "南海高師浜線",           en: "Nankai Takashinohama Line" },
  NKD:  { kind: "fill", code: "NK", color: "#e9530e", ja: "南海多奈川線",           en: "Nankai Tanagawa Line" },
  NKK:  { kind: "fill", code: "NK", color: "#e9530e", ja: "南海加太線",             en: "Nankai Kada Line" },
  NKW:  { kind: "fill", code: "NK", color: "#e9530e", ja: "南海和歌山港線",         en: "Nankai Wakayamakō Line" },
  NKS:  { kind: "fill", code: "NK", color: "#e9530e", ja: "南海汐見橋線",           en: "Nankai Shiomibashi Line" },
  MZM:  { kind: "fill", code: "",   color: "#0068b7", ja: "水間鉄道",               en: "Mizuma Railway" }
})) if (!window.LINES[k]) window.LINES[k] = v;
window.LINES.JWO.page = "../jr-osaka-loop-line/";
// The A line page runs 京都–姫路; 山科 and 米原 (琵琶湖線, east of 京都) use JWBW, which has no page yet.
window.LINES.HKKB.page = "../hankyu-kobe-line/";
window.LINES.KNR.page = "../kintetsu-nara-line/";
window.LINES.NAN.ja = "南海本線";
window.LINES.NAN.en = "Nankai Main Line";
// The 阪急 stations at 大阪梅田 are one station for the 神戸線, 宝塚線 and 京都線 (HKU on the Osaka Metro pages): its chip
// opens the 神戸線 page, which links on to the 京都線.
window.LINES.HKU.page = "../hankyu-kobe-line/";
window.STATION_GROUPS.push(
  ["野田", "玉川"],
  ["南方", "西中島南方"],
  ["烏丸", "四条"],
  ["京都河原町", "祇園四条"],
  ["三条", "三条京阪"],
  ["関目", "関目成育"],
  ["守口市", "守口"],
  ["岸里玉出", "岸里"]
);
// Pages for the Tokyo-area lines 小田急小田原線 (OH), 京王線 + 高尾線 (KO), 西武池袋線 + 秩父線 (SI), 東武東上線 (TJ),
// 東急田園都市線 (DT), JR 埼京線 (JA) and 箱根登山鉄道 (HT). Their keys were defined above without a page; the lines
// they meet that had no key yet are added only where missing (STM / SY are first defined by the 大江戸線 / 副都心線 pages).
window.LINES.OH.page = "../odakyu-odawara-line/";
window.LINES.KO.page = "../keio-line/";
window.LINES.SI.page = "../seibu-ikebukuro-line/";
window.LINES.TJ.page = "../tobu-tojo-line/";
window.LINES.DT.page = "../den-en-toshi-line/";
window.LINES.JA.page = "../saikyo-line/";
for (const [k, v] of Object.entries({
  OT:  { kind: "fill", code: "OT", color: "#2288cc", ja: "小田急多摩線",         en: "Odakyū Tama Line" },
  TSG: { kind: "fill", code: "SG", color: "#fcc800", ja: "東急世田谷線",         en: "Tōkyū Setagaya Line" },
  KD:  { kind: "fill", code: "KD", color: "#0168b7", ja: "東急こどもの国線",     en: "Tōkyū Kodomonokuni Line" },
  KOS: { kind: "fill", code: "KO", color: "#dd0077", ja: "京王相模原線",         en: "Keiō Sagamihara Line" },
  KOK: { kind: "fill", code: "KO", color: "#dd0077", ja: "京王競馬場線",         en: "Keiō Keibajō Line" },
  KOD: { kind: "fill", code: "KO", color: "#dd0077", ja: "京王動物園線",         en: "Keiō Dōbutsuen Line" },
  KOT: { kind: "fill", code: "KO", color: "#dd0077", ja: "京王高尾線",           en: "Keiō Takao Line" },
  STM: { kind: "fill", code: "SI", color: "#ef810f", ja: "西武豊島線",           en: "Seibu Toshima Line" },
  SY:  { kind: "fill", code: "SI", color: "#ef810f", ja: "西武有楽町線",         en: "Seibu Yūrakuchō Line" },
  SIS: { kind: "fill", code: "SI", color: "#ef810f", ja: "西武狭山線",           en: "Seibu Sayama Line" },
  TJO: { kind: "fill", code: "TJ", color: "#004098", ja: "東武越生線",           en: "Tōbu Ogose Line" },
  KWG: { kind: "jr",   code: "",   color: "#00ac9a", ja: "川越線",               en: "Kawagoe Line" },
  HTC: { kind: "fill", code: "OH", color: "#c8102e", ja: "箱根登山ケーブルカー", en: "Hakone Tozan Cable Car" },
  CHC: { kind: "fill", code: "",   color: "#00a497", ja: "秩父鉄道",             en: "Chichibu Railway" }
})) if (!window.LINES[k]) window.LINES[k] = v;
// Stations joined to these lines under another name (official transfers, mostly a short walk).
window.STATION_GROUPS.push(
  ["板橋", "新板橋"],
  ["成増", "地下鉄成増"],
  ["下赤塚", "地下鉄赤塚"],
  ["朝霞台", "北朝霞"],
  ["秋津", "新秋津"],
  ["八王子", "京王八王子"]
);

// Pages for the 札幌市営地下鉄 (Sapporo Municipal Subway): 南北線 SPN, 東西線 SPT and 東豊線 SPH (different lines from
// the Tokyo / Sendai / Kyoto 南北線 and 東西線), with the 市電 and the JR Hokkaidō lines at 札幌 / 新札幌.
// さっぽろ joins 南北線 / 東豊線 and JR 札幌, 大通 all three lines and the 市電 西4丁目. Added only where missing.
for (const [k, v] of Object.entries({
  SPN: { kind: "ring", code: "N", color: "#00a650", ja: "札幌市営地下鉄南北線", en: "Sapporo Subway Namboku Line", page: "../sapporo-namboku-line/" },
  SPT: { kind: "ring", code: "T", color: "#f39800", ja: "札幌市営地下鉄東西線", en: "Sapporo Subway Tōzai Line", page: "../sapporo-tozai-line/" },
  SPH: { kind: "ring", code: "H", color: "#0091d7", ja: "札幌市営地下鉄東豊線", en: "Sapporo Subway Tōhō Line", page: "../sapporo-toho-line/" },
  SPS: { kind: "fill", code: "SC", color: "#3c9a3c", ja: "札幌市電",             en: "Sapporo Streetcar" },
  CTL: { kind: "jr",   code: "H", color: "#a8a39d", ja: "千歳線",               en: "Chitose Line" },
  GKT: { kind: "jr",   code: "G", color: "#a8a39d", ja: "学園都市線 (札沼線)",  en: "Gakuentoshi Line (Sasshō Line)" }
})) if (!window.LINES[k]) window.LINES[k] = v;
window.STATION_GROUPS.push(
  ["さっぽろ", "札幌"],
  ["新さっぽろ", "新札幌"],
  ["大通", "西4丁目"],
  ["すすきの", "豊水すすきの"],
  ["西11丁目", "中央区役所前"]
);

// Pages for the JR九州 鹿児島本線: 門司港–博多–熊本–八代 (KGS, defined by the 東海道新幹線 block above, so the
// 小倉 / 博多 / 九州新幹線 chips now link to it) and the southern section 川内–鹿児島 (KGSS; 八代–川内 is the
// 肥薩おれんじ鉄道). The 九州新幹線 page's 川内 and 鹿児島中央 use KGSS.
window.LINES.KGSS = window.LINES.KGSS || { kind: "jr", code: "", color: "#e60012", ja: "鹿児島本線 (川内–鹿児島)", en: "Kagoshima Main Line (Sendai–Kagoshima)" };

// Pages for more Tokyo-area lines: JR 常磐線 (JJ 快速 + JL 各駅停車, one page 品川–上野–取手–仙台), 宇都宮線・高崎線 (JU), 武蔵野線 (JM),
// 南武線 (JN), 横浜線 (JH), 相鉄線 (SO 本線 + SOI いずみ野線 + 新横浜線), つくばエクスプレス (TX), ゆりかもめ (U), りんかい線 (R),
// 東京モノレール (MO), 都電荒川線 (SA), 京王井の頭線 (IN), 東急目黒線 + 新横浜線 (MG, TSH) and 東急大井町線 (OMT).
// Most keys were defined above without a page; the ones that were only in some pages' line.js are added here where missing.
for (const [k, v] of Object.entries({
  JL:   { kind: "jr",   code: "JL", color: "#868f98", ja: "常磐線各駅停車",         en: "Jōban Line (Local)" },
  TSK:  { kind: "fill", code: "TS", color: "#0f6cc3", ja: "東武スカイツリーライン", en: "Tōbu Skytree Line" },
  TN:   { kind: "fill", code: "TN", color: "#0f6cc3", ja: "東武日光線",             en: "Tōbu Nikkō Line" },
  SR:   { kind: "fill", code: "SR", color: "#0b6cb4", ja: "埼玉高速鉄道線",         en: "Saitama Rapid Railway" },
  KSKM: { kind: "fill", code: "KS", color: "#005aaa", ja: "京成金町線",             en: "Keisei Kanamachi Line" },
  KSMT: { kind: "fill", code: "KS", color: "#ee86a7", ja: "京成松戸線",             en: "Keisei Matsudo Line" },
  KSHS: { kind: "fill", code: "HS", color: "#00a5df", ja: "北総線",                 en: "Hokusō Line" },
  KSSA: { kind: "fill", code: "KS", color: "#ff8800", ja: "成田スカイアクセス線",   en: "Narita Sky Access Line" },
  JNR:  { kind: "jr",   code: "",   color: "#a8a39d", ja: "成田線",                 en: "Narita Line" },
  KTD:  { kind: "fill", code: "",   color: "#0068b7", ja: "関東鉄道常総線",         en: "Kantō Railway Jōsō Line" },
  RT:   { kind: "fill", code: "",   color: "#f39800", ja: "流鉄流山線",             en: "Ryūtetsu Nagareyama Line" },
  KRG:  { kind: "fill", code: "",   color: "#0068b7", ja: "関東鉄道竜ヶ崎線",       en: "Kantō Railway Ryūgasaki Line" },  // 常磐線 north of 取手
  KRT:  { kind: "fill", code: "",   color: "#1e88c7", ja: "鹿島臨海鉄道大洗鹿島線", en: "Kashima Rinkai Ōarai-Kashima Line" },
  HTM:  { kind: "fill", code: "",   color: "#e95504", ja: "ひたちなか海浜鉄道湊線", en: "Hitachinaka Seaside Railway Minato Line" },
  TSH:  { kind: "fill", code: "SH", color: "#00a0e9", ja: "東急新横浜線",           en: "Tōkyū Shin-Yokohama Line" },
  SOI:  { kind: "fill", code: "SO", color: "#0a3d8f", ja: "相鉄いずみ野線",         en: "Sōtetsu Izumino Line" },
  YG:   { kind: "ring", code: "G",  color: "#00a352", ja: "横浜市営地下鉄グリーンライン", en: "Yokohama Subway Green Line" }
})) if (!window.LINES[k]) window.LINES[k] = v;
for (const [k, page] of Object.entries({
  JJ: "joban-line", JL: "joban-line", JU: "utsunomiya-line", JTK: "takasaki-line", JM: "musashino-line",
  TX: "tsukuba-express", U: "yurikamome", R: "rinkai-line",
  MO: "tokyo-monorail", IN: "inokashira-line", MG: "meguro-line", OMT: "oimachi-line"
})) window.LINES[k].page = `../${page}/`;
// Stations joined to these lines under another name (official transfers, mostly a short walk).
window.STATION_GROUPS.find((g) => g.includes("浜松町")).push("モノレール浜松町");
window.STATION_GROUPS.push(
  ["溝の口", "武蔵溝ノ口"],
  ["稲田堤", "京王稲田堤"],
  ["南越谷", "新越谷"],
  ["新八柱", "八柱"],
  ["綱島", "新綱島"],
  ["三ノ輪", "三ノ輪橋"],
  ["町屋", "町屋駅前"],
  ["王子", "王子駅前"],
  ["西巣鴨", "新庚申塚"],
  ["大塚", "大塚駅前"],
  ["東池袋", "東池袋四丁目"],
  ["雑司が谷", "都電雑司ケ谷"]
);

// Pages for regional lines outside Tokyo / Kansai: 名鉄名古屋本線 (MNH), 近鉄名古屋線 (KNG), JR東海 中央本線 名古屋–中津川
// (CFC, defined by the 東海道新幹線 block), JR北海道 函館本線 小樽–旭川 (HKDL; HKL stays the whole line, used at
// 新函館北斗), JR西日本 山陽本線 岡山–広島 (SYW; SYO stays the rest of the line), 広島電鉄 2号線 (HDN), 札幌市電 (SPS, a
// loop) and ゆいレール (YUI). 名古屋 / 金山 / 豊橋 / 広島 chips on the Nagoya subway and Shinkansen pages now use these keys.
// The other lines are the ones these pages transfer to. Added only where missing, like the other blocks.
for (const [k, v] of Object.entries({
  MNH:  { kind: "fill", code: "NH", color: "#e2001b", ja: "名鉄名古屋本線",       en: "Meitetsu Nagoya Main Line" },
  KNG:  { kind: "fill", code: "E",  color: "#d7003a", ja: "近鉄名古屋線",         en: "Kintetsu Nagoya Line" },
  HKDL: { kind: "jr",   code: "A",  color: "#3fa535", ja: "函館本線 (小樽–旭川)", en: "Hakodate Main Line (Otaru–Asahikawa)" },
  SYW:  { kind: "jr",   code: "W",  color: "#0072bc", ja: "山陽本線 (岡山–広島)", en: "San'yō Main Line (Okayama–Hiroshima)" },
  YUI:  { kind: "fill", code: "",   color: "#00a0a0", ja: "ゆいレール",           en: "Yui Rail (Okinawa Monorail)" },
  MTK:  { kind: "fill", code: "TK", color: "#e2001b", ja: "名鉄豊川線",           en: "Meitetsu Toyokawa Line" },
  MNS:  { kind: "fill", code: "GN", color: "#e2001b", ja: "名鉄西尾線",           en: "Meitetsu Nishio Line" },
  MMK:  { kind: "fill", code: "MU", color: "#e2001b", ja: "名鉄三河線",           en: "Meitetsu Mikawa Line" },
  MTN:  { kind: "fill", code: "TA", color: "#e2001b", ja: "名鉄常滑線・空港線",   en: "Meitetsu Tokoname / Airport Line" },
  MTS:  { kind: "fill", code: "TB", color: "#e2001b", ja: "名鉄津島線",           en: "Meitetsu Tsushima Line" },
  MBS:  { kind: "fill", code: "BS", color: "#e2001b", ja: "名鉄尾西線",           en: "Meitetsu Bisai Line" },
  MTH:  { kind: "fill", code: "TH", color: "#e2001b", ja: "名鉄竹鼻線",           en: "Meitetsu Takehana Line" },
  MKG:  { kind: "fill", code: "KG", color: "#e2001b", ja: "名鉄各務原線",         en: "Meitetsu Kakamigahara Line" },
  TKY:  { kind: "jr",   code: "CG", color: "#f08300", ja: "高山本線",             en: "Takayama Line" },
  AKT:  { kind: "fill", code: "",   color: "#00873c", ja: "愛知環状鉄道",         en: "Aichi Loop Railway" },
  JHK:  { kind: "fill", code: "",   color: "#0099cc", ja: "城北線 (東海交通事業)", en: "Jōhoku Line" },
  TAI:  { kind: "jr",   code: "CI", color: "#f08300", ja: "太多線",               en: "Taita Line" },
  AKR:  { kind: "fill", code: "",   color: "#c8102e", ja: "明知鉄道",             en: "Akechi Railway" },
  YRO:  { kind: "fill", code: "",   color: "#00a497", ja: "養老鉄道",             en: "Yōrō Railway" },
  SGH:  { kind: "fill", code: "",   color: "#f39800", ja: "三岐鉄道北勢線 (西桑名)", en: "Sangi Railway Hokusei Line" },
  SGS:  { kind: "fill", code: "",   color: "#f39800", ja: "三岐鉄道三岐線",       en: "Sangi Railway Sangi Line" },
  KYN:  { kind: "fill", code: "K",  color: "#d7003a", ja: "近鉄湯の山線",         en: "Kintetsu Yunoyama Line" },
  YAS:  { kind: "fill", code: "",   color: "#4bb2e6", ja: "四日市あすなろう鉄道", en: "Yokkaichi Asunarou Railway" },
  KSZ:  { kind: "fill", code: "L",  color: "#d7003a", ja: "近鉄鈴鹿線",           en: "Kintetsu Suzuka Line" },
  KSE:  { kind: "jr",   code: "",   color: "#f08300", ja: "紀勢本線",             en: "Kisei Main Line" },
  ISR:  { kind: "fill", code: "",   color: "#0068b7", ja: "伊勢鉄道",             en: "Ise Railway" },
  KYM:  { kind: "fill", code: "M",  color: "#d7003a", ja: "近鉄山田線",           en: "Kintetsu Yamada Line" },
  MRN:  { kind: "jr",   code: "",   color: "#a8a39d", ja: "室蘭本線",             en: "Muroran Main Line" },
  NMR:  { kind: "jr",   code: "",   color: "#a8a39d", ja: "根室本線",             en: "Nemuro Main Line" },
  SOY:  { kind: "jr",   code: "W",  color: "#a8a39d", ja: "宗谷本線",             en: "Sōya Main Line" },
  SEK:  { kind: "jr",   code: "",   color: "#a8a39d", ja: "石北本線",             en: "Sekihoku Main Line" },
  FRN:  { kind: "jr",   code: "",   color: "#a8a39d", ja: "富良野線",             en: "Furano Line" },
  MZS:  { kind: "fill", code: "",   color: "#00a0e9", ja: "水島臨海鉄道",         en: "Mizushima Rinkai Railway" },
  KAB:  { kind: "jr",   code: "B",  color: "#a8a39d", ja: "可部線",               en: "Kabe Line" },
  ASR:  { kind: "fill", code: "",   color: "#d9006c", ja: "アストラムライン (県庁前)", en: "Astram Line" },
  HDU:  { kind: "fill", code: "U",  color: "#00a040", ja: "広電 宇品線",          en: "Hiroden Ujina Line" },
  HDW:  { kind: "fill", code: "W",  color: "#00a040", ja: "広電 白島線",          en: "Hiroden Hakushima Line" },
  HDY:  { kind: "fill", code: "Y",  color: "#00a040", ja: "広電 横川線",          en: "Hiroden Yokogawa Line" },
  HDE:  { kind: "fill", code: "E",  color: "#00a040", ja: "広電 江波線",          en: "Hiroden Eba Line" },
  MJF:  { kind: "fill", code: "",   color: "#1b5fae", ja: "宮島航路 (フェリー)",   en: "Miyajima ferry" }
})) if (!window.LINES[k]) window.LINES[k] = v;
window.STATION_GROUPS.push(
  ["名古屋", "名鉄名古屋", "近鉄名古屋"],
  ["八田", "近鉄八田"],
  ["岐阜", "名鉄岐阜"],
  ["尾張一宮", "名鉄一宮"],
  ["広島", "広島駅"],
  ["西15丁目", "西18丁目"],
  ["静修学園前", "幌平橋"],
  ["山鼻9条", "中島公園"]
);

// Pages for scenic / tourist lines around Kansai: JR 紀勢本線 きのくに線 和歌山–新宮 (JWK, the くろしお coast), JR 嵯峨野線 +
// 山陰本線 京都–城崎温泉 (JWE), 京都丹後鉄道 (KTR, 天橋立), 嵐電 (RDN 嵐山本線 + RDK 北野線), 叡山電車 (EIZ), 嵯峨野観光鉄道
// (SGK, the トロッコ), 阪急嵐山線 (HKAR) and 南海高野線 (NANK). HKA was already 北陸鉄道浅野川線 (金沢), so the 阪急嵐山線
// chip at 桂 on the 阪急京都線 page now uses HKAR. The other lines are the ones these pages transfer to (added only where missing).
for (const [k, v] of Object.entries({
  JWK:  { kind: "jr",   code: "",   color: "#a8a39d", ja: "紀勢本線",               en: "Kisei Main Line" },
  KTR:  { kind: "fill", code: "",   color: "#1d5fa8", ja: "京都丹後鉄道",           en: "Kyoto Tango Railway" },
  RDK:  { kind: "fill", code: "B",  color: "#7b2d6b", ja: "嵐電 北野線",            en: "Randen Kitano Line" },
  SGK:  { kind: "fill", code: "",   color: "#b8452c", ja: "嵯峨野観光鉄道 (トロッコ)", en: "Sagano Scenic Railway" },
  HKAR: { kind: "fill", code: "HK", color: "#8c1d2f", ja: "阪急嵐山線",             en: "Hankyū Arashiyama Line" },
  WKN:  { kind: "jr",   code: "",   color: "#a8a39d", ja: "和歌山線",               en: "Wakayama Line" },
  WKD:  { kind: "fill", code: "",   color: "#e60012", ja: "和歌山電鐵貴志川線",     en: "Wakayama Electric Railway Kishigawa Line" },
  KSY:  { kind: "fill", code: "",   color: "#f39800", ja: "紀州鉄道",               en: "Kishū Railway" },
  FKC:  { kind: "jr",   code: "",   color: "#f9c000", ja: "福知山線",               en: "Fukuchiyama Line" },
  MZR:  { kind: "jr",   code: "",   color: "#a8a39d", ja: "舞鶴線",                 en: "Maizuru Line" },
  EZC:  { kind: "fill", code: "",   color: "#d6006f", ja: "叡山ケーブル",           en: "Eizan Cable" },
  KRC:  { kind: "fill", code: "",   color: "#a8a39d", ja: "鞍馬山ケーブル",         en: "Mt. Kurama Cable" },
  SBK:  { kind: "fill", code: "SB", color: "#0068b7", ja: "泉北線",                 en: "Semboku Line" },
  KNN:  { kind: "fill", code: "O",  color: "#d7003a", ja: "近鉄長野線",             en: "Kintetsu Nagano Line" },
  KYC:  { kind: "fill", code: "NK", color: "#00995a", ja: "南海高野山ケーブル",     en: "Nankai Kōyasan Cable" }
})) if (!window.LINES[k]) window.LINES[k] = v;
// Their pages were taken down, so these chips stay grey and unlinked.
window.LINES.JWK.ja = "紀勢本線 (きのくに線)";
window.LINES.JWK.en = "Kisei Main Line (Kinokuni Line)";
window.LINES.JWE.ja = "嵯峨野線・山陰本線";
window.LINES.JWE.en = "Sagano Line / San'in Main Line";
window.LINES.RDN.ja = "嵐電";
window.LINES.RDN.en = "Randen (Keifuku)";
// Stations joined to these lines under another name (official transfers, mostly a short walk).
window.STATION_GROUPS.push(
  ["嵯峨嵐山", "トロッコ嵯峨", "嵐電嵯峨"],
  ["馬堀", "トロッコ亀岡"],
  ["四条大宮", "大宮"],
  ["嵐電天神川", "太秦天神川"],
  ["和歌山", "和歌山市"]
);

// Pages for the remaining Tokyo-area lines: JR 青梅線・五日市線 (OM, ITK), 八高線 (HC), 川越線 (KWG), 鶴見線 (JI), 相模線 (SG),
// 日暮里・舎人ライナー (NT), 東急池上線 (IK) / 多摩川線 (TM) / 世田谷線 (TSG) / こどもの国線 (KD), 小田急江ノ島線 (OE) / 多摩線 (OT),
// 京王相模原線 (KOS), 西武新宿線・拝島線 (SS, SSH) / 国分寺線 (SKO) / 多摩湖線 (ST) / 多摩川線 (SW), 東武スカイツリーライン + 亀戸線 +
// 大師線 (TSK, TBS, TS, TDS) / アーバンパークライン (TD) / 越生線 (TJO), 京成千葉線・千原線 (KSCB, KSCH) / 金町線 (KSKM) / 松戸線 (KSMT),
// 北総線・成田スカイアクセス線 (KSHS, KSSA), 京急空港線 / 大師線 / 逗子線 / 久里浜線 (KKA, KKD, KKZ, KKK), 多摩モノレール (TT),
// 埼玉高速鉄道線 (SR), 東葉高速線 (TR), 金沢シーサイドライン (KSL) and ニューシャトル (NS). Keys that were only defined in some
// pages' line.js are added here where missing, so every page gets the link.
for (const [k, v] of Object.entries({
  ITK:  { kind: "jr", code: "JC", color: "#f15a22", ja: "五日市線", en: "Itsukaichi Line" },
  TDS:  { kind: "fill", code: "TS", color: "#0f6cc3", ja: "東武大師線", en: "Tōbu Daishi Line" },
  TBS:  { kind: "fill", code: "TS", color: "#0f6cc3", ja: "東武スカイツリーライン", en: "Tōbu Skytree Line" },
  SSH:  { kind: "fill", code: "SS", color: "#00a6bf", ja: "西武拝島線", en: "Seibu Haijima Line" },
  SSE:  { kind: "fill", code: "SK", color: "#2c78bf", ja: "西武西武園線", en: "Seibu Seibuen Line" },
  SYG:  { kind: "fill", code: "SY", color: "#2c78bf", ja: "西武山口線 (レオライナー)", en: "Seibu Yamaguchi Line (Leo Liner)" },
  KSCH: { kind: "fill", code: "KS", color: "#005aaa", ja: "京成千原線", en: "Keisei Chihara Line" },
  KKA:  { kind: "fill", code: "KK", color: "#00a3d9", ja: "京急空港線", en: "Keikyū Airport Line" },
  KKD:  { kind: "fill", code: "KK", color: "#00a3d9", ja: "京急大師線", en: "Keikyū Daishi Line" },
  KKZ:  { kind: "fill", code: "KK", color: "#00a3d9", ja: "京急逗子線", en: "Keikyū Zushi Line" },
  KKK:  { kind: "fill", code: "KK", color: "#00a3d9", ja: "京急久里浜線", en: "Keikyū Kurihama Line" },
  KSOS: { kind: "fill", code: "KS", color: "#005aaa", ja: "京成押上線", en: "Keisei Oshiage Line" },
  YM:   { kind: "fill", code: "", color: "#e5007f", ja: "山万ユーカリが丘線", en: "Yamaman Yūkarigaoka Line" },
  SBY:  { kind: "fill", code: "SR", color: "#2ca9e1", ja: "芝山鉄道", en: "Shibayama Railway" }
})) if (!window.LINES[k]) window.LINES[k] = v;
for (const [k, page] of Object.entries({
  OE: "odakyu-odawara-line",
  KKA: "keikyu-line"
})) window.LINES[k].page = `../${page}/`;
// Stations joined to these lines under another name (official transfers, mostly a short walk).
window.STATION_GROUPS.find((g) => g.includes("新宿")).push("西武新宿");
window.STATION_GROUPS.find((g) => g.includes("津田沼")).push("新津田沼");
window.STATION_GROUPS.push(
  ["立川", "立川北", "立川南"],
  ["多摩センター", "京王多摩センター", "小田急多摩センター"],
  ["京王永山", "小田急永山"],
  ["羽田空港第1・第2ターミナル", "羽田空港第1ターミナル", "羽田空港第2ターミナル"],
  ["逗子", "逗子・葉山"],
  ["久里浜", "京急久里浜"],
  ["千葉", "京成千葉"],
  ["曳舟", "京成曳舟"],
  ["片瀬江ノ島", "江ノ島", "湘南江の島"],
  ["赤羽", "赤羽岩淵"]
);

// 湘南新宿ライン page (JS24 大宮 – JS09 大船 – 小田原 + 逗子). Pages for 青梅・五日市線, 川越線, 鶴見線, 相模線, 箱根登山鉄道,
// ニューシャトル, 東急池上線 / 多摩川線 / 世田谷線 / こどもの国線 and 西武国分寺線 / 多摩湖線 / 多摩川線 were taken off the site,
// so their keys (OM ITK KWG JI SG HT NS IK TM TSG KD SKO ST SW) have no page: their chips show grey and do not link.
window.LINES.JS.page = "../shonan-shinjuku-line/";
// Also taken off the site (fewer than 3 stations with a transfer): 京急大師線 / 久里浜線 / 逗子線, 京成金町線, 東武越生線,
// 金沢シーサイドライン, 埼玉高速鉄道線, 東葉高速線, ニュートラム, ゆいレール, 嵯峨野トロッコ and 阪急嵐山線.
// Their keys (KKD KKK KKZ KSKM TJO KSL SR TR OMPT YUI SGK HKAR) have no page.
// Also taken off the site (no 山手線 link, less relevant): 京王相模原線, 小田急多摩線, 京成千葉線・千原線, 京成松戸線, 北総線,
// 東武アーバンパークライン, 八高線, 多摩モノレール and 鹿児島本線 川内–鹿児島. Keys KOS OT KSCB KSCH KSMT KSHS KSSA TD HC TT KGSS.
// Also taken off the site (10 or more stations in a row with no transfer, no 山手線 link except 西武新宿線 by request):
// 西武新宿線・拝島線, 東武スカイツリーライン, 相鉄線, JR京都線・神戸線, 阪急京都線, 名鉄名古屋本線, 函館本線, 札幌市電, 山陽本線 (岡山–広島)
// and 鹿児島本線. Keys SS SSH TSK TBS TS TDS SO SOI JWA HKK MNH HKDL SPS SYW KGS have no page.
// Also taken off the site later by request: 紀勢本線 きのくに線 and 京都丹後鉄道. Keys JWK KTR have no page.
// Also taken off the site later by request: 近鉄名古屋線 and JR東海 中央本線 (名古屋–中津川). Keys KNG CFC have no page.
// Also taken off the site later by request: 広島電鉄 2号線, 京阪本線, 南海本線 and 南海高野線. Keys HDN KHL NAN NANK have no page.

// Shinkansen: one page per line, 東海道 (SKT), 山陽 (SKS), 東北 (SKH) and 北海道 (SKHK); trains run through 東海道 ↔ 山陽
// at 新大阪 and 東北 ↔ 北海道 at 新青森 (dotted `thru` lines there). 山形, 秋田, 上越, 北陸, 九州 and 西九州 were taken off
// the site by request: their keys (SKY SKA SKJ SKR SKK SKN) have no page, and app.js leaves them off transfer panels.
window.LINES.SKS = { kind: "sk", code: "", color: "#1b5fae", ja: "山陽新幹線",   en: "San'yō Shinkansen" };
window.LINES.SKHK = { kind: "sk", code: "", color: "#00a95f", ja: "北海道新幹線", en: "Hokkaidō Shinkansen" };
window.LINES.SKT.page = "../tokaido-shinkansen/";
window.LINES.SKS.page = "../sanyo-shinkansen/";
window.LINES.SKH.page = "../tohoku-shinkansen/";
for (const k of ["SKY", "SKA", "SKJ", "SKR", "SKK", "SKN"]) if (window.LINES[k]) delete window.LINES[k].page;

// Through-running (直通) past a line's end: a station's `thru: [keys]` draws a dotted line past that end of the
// map, in each key's colour, labelled with the line the trains carry on onto (linked when it has a page).
// Keys only used there:
Object.assign(window.LINES, {
  CHE: { kind: "jr", code: "",   color: "#f15a22", ja: "中央本線",   en: "Chūō Main Line" },
  NGS: { kind: "jr", code: "JK", color: "#00b2e5", ja: "根岸線",     en: "Negishi Line" }
});

// Pages added back (or new) for lines William has announcement recordings for: 阪急京都線 / 宝塚線, 東急池上線 and
// ゆいレール. 東急多摩川線 (TM), こどもの国線 (KD), 新横浜線 (TSH) and 北海道新幹線 (SKHK) were archived off the site
// by request (2026-12-21, kept in archive/pages/): their keys have no page.
for (const [k, page] of Object.entries({
  HKK: "hankyu-kyoto-line", HKT: "hankyu-takarazuka-line", IK: "ikegami-line", YUI: "yui-rail"
})) window.LINES[k].page = `../${page}/`;
// 浅草線 戸越 and 東急池上線 戸越銀座 are an official transfer (a short walk).
window.STATION_GROUPS.push(["戸越", "戸越銀座"]);
// 京成押上線 is drawn on the 京成線 page (the branch from 青砥), so 浅草線's through-running tag at 押上 links there.
window.LINES.KSOS.page = "../keisei-line/";

// Melodies an operator uses on all its lines (system E, network-wide): a line with `op: "<key>"` in its LINE plays
// these at every station that doesn't name its own. Same fields as a station: mel / back (current, ▶ / ◀),
// old / oldBack (the generation before) and sound (see SOUNDS in core.js). Each line's own MELODIES names the files.
window.OPERATORS = Object.assign(window.OPERATORS || {}, {
  hankyu: { mel: "hkkb-11e332" }, // 阪急 (神戸・京都・宝塚線)
  keio: { mel: "in-4fa879", back: "in-e5ddc1" }, // 京王 (京王線・井の頭線)
  osakametro: { mel: "omi-3b436c", back: "omi-24f2f0" }, // Osaka Metro (御堂筋・谷町・四つ橋・千日前・堺筋・今里筋線)
  sapporo: { mel: "spn-0f5cbd", sound: "app" }, // 札幌市営地下鉄 (南北・東西・東豊線): 虹と雪のバラード, an approach melody
  yokohama: { mel: "yb-a457cd", back: "yb-598a61" }, // 横浜市営地下鉄 (ブルー・グリーンライン)
});
