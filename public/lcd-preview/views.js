// In-train display prototypes (車内案内表示器). Preview only: nothing on the live site links here.
// Each view follows the general layout of a real display family, drawn from scratch (no operator artwork).
window.VIEWS = [
  { id: "jre",       line: "keiyo-line",          title: "JR East LCD (E233/E235)",        ja: "JR東日本 E235系タイプ",
    note: "Black header, red arrow bar with minute circles, grey passed section. Alternates every 6 s between vertical kanji and diagonal romaji, like the real screen. Tap the route to switch now." },
  { id: "metro",     line: "ginza-line",          title: "Tokyo Metro LCD (1000/17000)",   ja: "東京メトロ タイプ",
    note: "White screen, ring station badge, line-colour arrow with minute boxes, transfer icons above the bar and vertical kanji below." },
  { id: "jrwcurve",  line: "jr-osaka-loop-line",  title: "JR West curved route (323)",      ja: "JR西日本 323系タイプ",
    note: "The route bends across the screen; next stations step up the curve, the passed one fades grey below, transfer legend on the right." },
  { id: "shinkansen",line: "tokaido-shinkansen",  title: "Shinkansen (N700S style)",        ja: "新幹線 N700Sタイプ",
    note: "Train name and number, next stop with arrival clock time, your car, the stop list with times, and the scrolling LED ticker strip. Nozomi stopping pattern; times are an example timetable." },
  { id: "doorside",  line: "keihin-tohoku-line",  title: "Arrival / door-side page",        ja: "着駅案内（ドア・号車）",
    note: "The page modern JR and subway LCDs flip to just before a stop: which side the doors open, your car in the train, and the transfer lines. The site has no door-side data per station yet, so the side shown is a labelled sample." },
  { id: "led",       line: "den-en-toshi-line",   title: "Classic LED scroller",            ja: "LEDスクロール表示器",
    note: "The two-line dot-matrix board above the doors on older trains: train type and destination on top, a scrolling next-station message below." },
  { id: "lampmap",   line: "kintetsu-nara-line",  title: "Printed route map with lamps",    ja: "路線図式 LED案内",
    note: "A printed strip map of the whole line with a lamp at each station: passed lamps off, the next one blinking, the rest lit. Common on Kansai private railways." },
  { id: "pattern",   line: "odakyu-odawara-line", title: "Express stopping pattern",        ja: "停車駅案内（快速急行）",
    note: "Private-railway style for express trains: big dots with minutes for stops, small ticks and grey names for stations the train passes. Rapid Express (快速急行) pattern, approximate." },
  { id: "wholeline", line: "osaka-midosuji-line", title: "Whole-line overview",             ja: "全線路線図ページ",
    note: "The whole line in one strip with a train marker between stations, the overview page subway LCDs show between next-stop pages." },
  { id: "branch",    line: "keikyu-line",         title: "Branch route map (airport train)",ja: "分岐路線図（空港線直通）",
    note: "For branched lines: main line and branch both drawn, this train's route highlighted, the other way greyed. Limited Express to Haneda Airport, stops approximate." }
];
