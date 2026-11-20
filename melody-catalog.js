// Yamanote departure-melody catalog, per station and platform. Same data as melody-catalog.json.
// Load with <script src="melody-catalog.js"></script>; it sets window.MELODY_CATALOG.
window.MELODY_CATALOG = {
  "line": {
    "ja": "山手線",
    "en": "Yamanote Line",
    "code": "JY"
  },
  "updated": "2026-11-20",
  "about": "Departure melodies per Yamanote platform. inner = 内回り (counter-clockwise, same order as STATIONS: Tokyo → Kanda → Ueno …), outer = 外回り. `file` is the clip in 'train station audio/' without .mp3, or null when the folder has no recording.",
  "sources": [
    {
      "name": "山手線ファンサイト 駅紹介",
      "url": "https://k-fkd48.moo.jp/yamanote-funsite/station.html",
      "covers": "platform numbers, melodies, changes to 2021-12"
    },
    {
      "name": "sakusakumagazine 山手線ホームメロディ特集",
      "url": "https://i711.com/yamanote-line/",
      "covers": "melodies, dated 2023-12-13"
    },
    {
      "name": "violineko 山手線内回り 駅メロまとめ",
      "url": "https://ameblo.jp/violineko/entry-12608275443.html",
      "covers": "inner-loop melodies, c. 2020"
    },
    {
      "name": "violineko 山手線外回り 駅メロまとめ",
      "url": "https://ameblo.jp/violineko/entry-12608337607.html",
      "covers": "outer-loop melodies, c. 2020"
    },
    {
      "name": "takumick 山手線の駅ごとの発車メロディ一覧",
      "url": "https://takumick.com/yamanote-melody",
      "covers": "melodies, 2020-04"
    }
  ],
  "stations": [
    {
      "n": 1,
      "number": "JY01",
      "ja": "東京",
      "en": "Tokyo",
      "platforms": [
        {
          "platform": "4",
          "direction": "inner",
          "direction_ja": "内回り",
          "toward": {
            "ja": "神田",
            "en": "Kanda"
          },
          "melody": {
            "ja": "JR-SH3-3",
            "en": "JR-SH3-3"
          },
          "file": "sh3"
        },
        {
          "platform": "5",
          "direction": "outer",
          "direction_ja": "外回り",
          "toward": {
            "ja": "有楽町",
            "en": "Yurakucho"
          },
          "melody": {
            "ja": "JR-SH3-3",
            "en": "JR-SH3-3"
          },
          "file": "sh3"
        }
      ],
      "notes": "One source lists JR-SH3-1 instead of SH3-3. The local file sh3.mp3 does not state its sub-version.",
      "confidence": "medium"
    },
    {
      "n": 2,
      "number": "JY02",
      "ja": "神田",
      "en": "Kanda",
      "platforms": [
        {
          "platform": "3",
          "direction": "inner",
          "direction_ja": "内回り",
          "toward": {
            "ja": "秋葉原",
            "en": "Akihabara"
          },
          "melody": {
            "ja": "モンダミン（CMソング）",
            "en": "Mondahmin (CM jingle)"
          },
          "file": null
        },
        {
          "platform": "2",
          "direction": "outer",
          "direction_ja": "外回り",
          "toward": {
            "ja": "東京",
            "en": "Tokyo"
          },
          "melody": {
            "ja": "モンダミン（CMソング）",
            "en": "Mondahmin (CM jingle)"
          },
          "file": null
        }
      ],
      "notes": "Both directions switched to the Mondahmin mouthwash jingle on 2023-10-02. Before that both used せせらぎ (seseragi.mp3, which the site plays now).",
      "confidence": "medium"
    },
    {
      "n": 3,
      "number": "JY03",
      "ja": "秋葉原",
      "en": "Akihabara",
      "platforms": [
        {
          "platform": "2",
          "direction": "inner",
          "direction_ja": "内回り",
          "toward": {
            "ja": "御徒町",
            "en": "Okachimachi"
          },
          "melody": {
            "ja": "小川のせせらぎ",
            "en": "Ogawa no Seseragi"
          },
          "file": "ogawav1"
        },
        {
          "platform": "3",
          "direction": "outer",
          "direction_ja": "外回り",
          "toward": {
            "ja": "神田",
            "en": "Kanda"
          },
          "melody": {
            "ja": "スプリングボックス",
            "en": "Spring Box"
          },
          "file": "springbox"
        }
      ],
      "notes": "",
      "confidence": "high"
    },
    {
      "n": 4,
      "number": "JY04",
      "ja": "御徒町",
      "en": "Okachimachi",
      "platforms": [
        {
          "platform": "3",
          "direction": "inner",
          "direction_ja": "内回り",
          "toward": {
            "ja": "上野",
            "en": "Ueno"
          },
          "melody": {
            "ja": "春（トレモロ）",
            "en": "Haru (tremolo ver.)"
          },
          "file": "harutrem"
        },
        {
          "platform": "2",
          "direction": "outer",
          "direction_ja": "外回り",
          "toward": {
            "ja": "秋葉原",
            "en": "Akihabara"
          },
          "melody": {
            "ja": "せせらぎ",
            "en": "Seseragi"
          },
          "file": "seseragi"
        }
      ],
      "notes": "",
      "confidence": "high"
    },
    {
      "n": 5,
      "number": "JY05",
      "ja": "上野",
      "en": "Ueno",
      "platforms": [
        {
          "platform": "2",
          "direction": "inner",
          "direction_ja": "内回り",
          "toward": {
            "ja": "鶯谷",
            "en": "Uguisudani"
          },
          "melody": {
            "ja": "山手線発車ベルB",
            "en": "Yamanote departure bell B"
          },
          "file": "bellb"
        },
        {
          "platform": "3",
          "direction": "outer",
          "direction_ja": "外回り",
          "toward": {
            "ja": "御徒町",
            "en": "Okachimachi"
          },
          "melody": {
            "ja": "山手線発車ベルB",
            "en": "Yamanote departure bell B"
          },
          "file": "bellb"
        }
      ],
      "notes": "A bell, not a melody. Past temporary melodies: Turandot (2019-04 to 07), Die Meistersinger (2019-11 to 2020-09).",
      "confidence": "medium"
    },
    {
      "n": 6,
      "number": "JY06",
      "ja": "鶯谷",
      "en": "Uguisudani",
      "platforms": [
        {
          "platform": "2",
          "direction": "inner",
          "direction_ja": "内回り",
          "toward": {
            "ja": "日暮里",
            "en": "Nippori"
          },
          "melody": {
            "ja": "春（トレモロ）",
            "en": "Haru (tremolo ver.)"
          },
          "file": "harutrem"
        },
        {
          "platform": "3",
          "direction": "outer",
          "direction_ja": "外回り",
          "toward": {
            "ja": "上野",
            "en": "Ueno"
          },
          "melody": {
            "ja": "せせらぎ",
            "en": "Seseragi"
          },
          "file": "seseragi"
        }
      ],
      "notes": "",
      "confidence": "high"
    },
    {
      "n": 7,
      "number": "JY07",
      "ja": "日暮里",
      "en": "Nippori",
      "platforms": [
        {
          "platform": "11",
          "direction": "inner",
          "direction_ja": "内回り",
          "toward": {
            "ja": "西日暮里",
            "en": "Nishi-Nippori"
          },
          "melody": {
            "ja": "春（トレモロ）",
            "en": "Haru (tremolo ver.)"
          },
          "file": "harutrem"
        },
        {
          "platform": "10",
          "direction": "outer",
          "direction_ja": "外回り",
          "toward": {
            "ja": "鶯谷",
            "en": "Uguisudani"
          },
          "melody": {
            "ja": "せせらぎ",
            "en": "Seseragi"
          },
          "file": "seseragi"
        }
      ],
      "notes": "",
      "confidence": "high"
    },
    {
      "n": 8,
      "number": "JY08",
      "ja": "西日暮里",
      "en": "Nishi-Nippori",
      "platforms": [
        {
          "platform": "3",
          "direction": "inner",
          "direction_ja": "内回り",
          "toward": {
            "ja": "田端",
            "en": "Tabata"
          },
          "melody": {
            "ja": "春（トレモロ）",
            "en": "Haru (tremolo ver.)"
          },
          "file": "harutrem"
        },
        {
          "platform": "2",
          "direction": "outer",
          "direction_ja": "外回り",
          "toward": {
            "ja": "日暮里",
            "en": "Nippori"
          },
          "melody": {
            "ja": "せせらぎ",
            "en": "Seseragi"
          },
          "file": "seseragi"
        }
      ],
      "notes": "",
      "confidence": "high"
    },
    {
      "n": 9,
      "number": "JY09",
      "ja": "田端",
      "en": "Tabata",
      "platforms": [
        {
          "platform": "2",
          "direction": "inner",
          "direction_ja": "内回り",
          "toward": {
            "ja": "駒込",
            "en": "Komagome"
          },
          "melody": {
            "ja": "春（トレモロ）",
            "en": "Haru (tremolo ver.)"
          },
          "file": "harutrem"
        },
        {
          "platform": "3",
          "direction": "outer",
          "direction_ja": "外回り",
          "toward": {
            "ja": "西日暮里",
            "en": "Nishi-Nippori"
          },
          "melody": {
            "ja": "せせらぎ",
            "en": "Seseragi"
          },
          "file": "seseragi"
        }
      ],
      "notes": "Platform numbers conflict within one source (2 vs 3 for outer loop).",
      "confidence": "medium"
    },
    {
      "n": 10,
      "number": "JY10",
      "ja": "駒込",
      "en": "Komagome",
      "platforms": [
        {
          "platform": "2",
          "direction": "inner",
          "direction_ja": "内回り",
          "toward": {
            "ja": "巣鴨",
            "en": "Sugamo"
          },
          "melody": {
            "ja": "さくらさくら B",
            "en": "Sakura Sakura B"
          },
          "file": "sakurab"
        },
        {
          "platform": "1",
          "direction": "outer",
          "direction_ja": "外回り",
          "toward": {
            "ja": "田端",
            "en": "Tabata"
          },
          "melody": {
            "ja": "さくらさくら A",
            "en": "Sakura Sakura A"
          },
          "file": null
        }
      ],
      "notes": "Local melody (the station is known for Somei-Yoshino cherry trees). Used since 2005-03-19, year-round since 2007. Sources disagree on which letter plays in which direction.",
      "confidence": "medium"
    },
    {
      "n": 11,
      "number": "JY11",
      "ja": "巣鴨",
      "en": "Sugamo",
      "platforms": [
        {
          "platform": "2",
          "direction": "inner",
          "direction_ja": "内回り",
          "toward": {
            "ja": "大塚",
            "en": "Otsuka"
          },
          "melody": {
            "ja": "春",
            "en": "Haru"
          },
          "file": "haru"
        },
        {
          "platform": "1",
          "direction": "outer",
          "direction_ja": "外回り",
          "toward": {
            "ja": "駒込",
            "en": "Komagome"
          },
          "melody": {
            "ja": "せせらぎ",
            "en": "Seseragi"
          },
          "file": "seseragi"
        }
      ],
      "notes": "One source says the inner loop uses the tremolo version.",
      "confidence": "medium"
    },
    {
      "n": 12,
      "number": "JY12",
      "ja": "大塚",
      "en": "Otsuka",
      "platforms": [
        {
          "platform": "2",
          "direction": "inner",
          "direction_ja": "内回り",
          "toward": {
            "ja": "池袋",
            "en": "Ikebukuro"
          },
          "melody": {
            "ja": "春",
            "en": "Haru"
          },
          "file": "haru"
        },
        {
          "platform": "1",
          "direction": "outer",
          "direction_ja": "外回り",
          "toward": {
            "ja": "巣鴨",
            "en": "Sugamo"
          },
          "melody": {
            "ja": "せせらぎ",
            "en": "Seseragi"
          },
          "file": "seseragi"
        }
      ],
      "notes": "One source swaps inner and outer.",
      "confidence": "medium"
    },
    {
      "n": 13,
      "number": "JY13",
      "ja": "池袋",
      "en": "Ikebukuro",
      "platforms": [
        {
          "platform": "6",
          "direction": "inner",
          "direction_ja": "内回り",
          "toward": {
            "ja": "目白",
            "en": "Mejiro"
          },
          "melody": {
            "ja": "せせらぎ",
            "en": "Seseragi"
          },
          "file": "seseragi"
        },
        {
          "platform": "7",
          "direction": "outer",
          "direction_ja": "外回り",
          "toward": {
            "ja": "大塚",
            "en": "Otsuka"
          },
          "melody": {
            "ja": "スプリングボックス",
            "en": "Spring Box"
          },
          "file": "springbox"
        },
        {
          "platform": "5",
          "direction": "inner",
          "direction_ja": "内回り",
          "toward": {
            "ja": "目白",
            "en": "Mejiro"
          },
          "melody": {
            "ja": "メロディー",
            "en": "Melody"
          },
          "file": "melody",
          "first_trains_only": true
        }
      ],
      "notes": "Platform 5 (inner loop, first trains only) uses メロディー (melody.mp3). Platform 8 (outer, first trains only) is not documented. The site currently plays melody.mp3 for Ikebukuro.",
      "confidence": "medium"
    },
    {
      "n": 14,
      "number": "JY14",
      "ja": "目白",
      "en": "Mejiro",
      "platforms": [
        {
          "platform": "2",
          "direction": "inner",
          "direction_ja": "内回り",
          "toward": {
            "ja": "高田馬場",
            "en": "Takadanobaba"
          },
          "melody": {
            "ja": "春",
            "en": "Haru"
          },
          "file": "haru"
        },
        {
          "platform": "1",
          "direction": "outer",
          "direction_ja": "外回り",
          "toward": {
            "ja": "池袋",
            "en": "Ikebukuro"
          },
          "melody": {
            "ja": "せせらぎ",
            "en": "Seseragi"
          },
          "file": "seseragi"
        }
      ],
      "notes": "One source swaps inner and outer.",
      "confidence": "medium"
    },
    {
      "n": 15,
      "number": "JY15",
      "ja": "高田馬場",
      "en": "Takadanobaba",
      "platforms": [
        {
          "platform": "2",
          "direction": "inner",
          "direction_ja": "内回り",
          "toward": {
            "ja": "新大久保",
            "en": "Shin-Okubo"
          },
          "melody": {
            "ja": "鉄腕アトム B",
            "en": "Astro Boy B"
          },
          "file": "astrob"
        },
        {
          "platform": "1",
          "direction": "outer",
          "direction_ja": "外回り",
          "toward": {
            "ja": "目白",
            "en": "Mejiro"
          },
          "melody": {
            "ja": "鉄腕アトム A",
            "en": "Astro Boy A"
          },
          "file": null
        }
      ],
      "notes": "Local melody: Tezuka Productions is based here and Astro Boy's fictional birthplace is Takadanobaba. Used since 2003-03-01.",
      "confidence": "high"
    },
    {
      "n": 16,
      "number": "JY16",
      "ja": "新大久保",
      "en": "Shin-Okubo",
      "platforms": [
        {
          "platform": "2",
          "direction": "inner",
          "direction_ja": "内回り",
          "toward": {
            "ja": "新宿",
            "en": "Shinjuku"
          },
          "melody": {
            "ja": "電子ベル A",
            "en": "Electronic bell A"
          },
          "file": "bella"
        },
        {
          "platform": "1",
          "direction": "outer",
          "direction_ja": "外回り",
          "toward": {
            "ja": "高田馬場",
            "en": "Takadanobaba"
          },
          "melody": {
            "ja": "電子ベル A",
            "en": "Electronic bell A"
          },
          "file": "bella"
        }
      ],
      "notes": "A bell, not a melody. The site currently plays bellb.mp3 here; sources say bell A.",
      "confidence": "medium"
    },
    {
      "n": 17,
      "number": "JY17",
      "ja": "新宿",
      "en": "Shinjuku",
      "platforms": [
        {
          "platform": "14",
          "direction": "inner",
          "direction_ja": "内回り",
          "toward": {
            "ja": "代々木",
            "en": "Yoyogi"
          },
          "melody": {
            "ja": "新たな季節",
            "en": "Aratana Kisetsu"
          },
          "file": "aratana"
        },
        {
          "platform": "15",
          "direction": "outer",
          "direction_ja": "外回り",
          "toward": {
            "ja": "新大久保",
            "en": "Shin-Okubo"
          },
          "melody": {
            "ja": "Twilight",
            "en": "Twilight"
          },
          "file": null
        }
      ],
      "notes": "",
      "confidence": "high"
    },
    {
      "n": 18,
      "number": "JY18",
      "ja": "代々木",
      "en": "Yoyogi",
      "platforms": [
        {
          "platform": "2",
          "direction": "inner",
          "direction_ja": "内回り",
          "toward": {
            "ja": "原宿",
            "en": "Harajuku"
          },
          "melody": {
            "ja": "春",
            "en": "Haru"
          },
          "file": "haru"
        },
        {
          "platform": "1",
          "direction": "outer",
          "direction_ja": "外回り",
          "toward": {
            "ja": "新宿",
            "en": "Shinjuku"
          },
          "melody": {
            "ja": "せせらぎ",
            "en": "Seseragi"
          },
          "file": "seseragi"
        }
      ],
      "notes": "",
      "confidence": "high"
    },
    {
      "n": 19,
      "number": "JY19",
      "ja": "原宿",
      "en": "Harajuku",
      "platforms": [
        {
          "platform": "1",
          "direction": "inner",
          "direction_ja": "内回り",
          "toward": {
            "ja": "渋谷",
            "en": "Shibuya"
          },
          "melody": {
            "ja": "原宿 A",
            "en": "Harajuku A"
          },
          "file": "harajukua"
        },
        {
          "platform": "2",
          "direction": "outer",
          "direction_ja": "外回り",
          "toward": {
            "ja": "代々木",
            "en": "Yoyogi"
          },
          "melody": {
            "ja": "原宿 B",
            "en": "Harajuku B"
          },
          "file": null
        }
      ],
      "notes": "Original melody for the station. Temporary in 2011-03: miwa 「春になったら」.",
      "confidence": "high"
    },
    {
      "n": 20,
      "number": "JY20",
      "ja": "渋谷",
      "en": "Shibuya",
      "platforms": [
        {
          "platform": "2",
          "direction": "inner",
          "direction_ja": "内回り",
          "toward": {
            "ja": "恵比寿",
            "en": "Ebisu"
          },
          "melody": {
            "ja": "花のほころび V2",
            "en": "Hana no Hokorobi V2"
          },
          "file": "hananohorokobi"
        },
        {
          "platform": "1",
          "direction": "outer",
          "direction_ja": "外回り",
          "toward": {
            "ja": "原宿",
            "en": "Harajuku"
          },
          "melody": {
            "ja": "小川のせせらぎ V2",
            "en": "Ogawa no Seseragi V2"
          },
          "file": null
        }
      ],
      "notes": "Local file version (V1/V2) unconfirmed. Temporary in 2011-06: Coca-Cola 5-tone jingle.",
      "confidence": "medium"
    },
    {
      "n": 21,
      "number": "JY21",
      "ja": "恵比寿",
      "en": "Ebisu",
      "platforms": [
        {
          "platform": "2",
          "direction": "inner",
          "direction_ja": "内回り",
          "toward": {
            "ja": "目黒",
            "en": "Meguro"
          },
          "melody": {
            "ja": "第三の男 F",
            "en": "The Third Man F"
          },
          "file": "thirdman"
        },
        {
          "platform": "1",
          "direction": "outer",
          "direction_ja": "外回り",
          "toward": {
            "ja": "渋谷",
            "en": "Shibuya"
          },
          "melody": {
            "ja": "第三の男 E",
            "en": "The Third Man E"
          },
          "file": "thirdman"
        }
      ],
      "notes": "Local melody: the theme from the film The Third Man, used in Yebisu Beer ads. Used since 2004-10-21, year-round since 2005-06-06. thirdman.mp3 does not say which version it is.",
      "confidence": "high"
    },
    {
      "n": 22,
      "number": "JY22",
      "ja": "目黒",
      "en": "Meguro",
      "platforms": [
        {
          "platform": "1",
          "direction": "inner",
          "direction_ja": "内回り",
          "toward": {
            "ja": "五反田",
            "en": "Gotanda"
          },
          "melody": {
            "ja": "Water Crown",
            "en": "Water Crown"
          },
          "file": "watercrown"
        },
        {
          "platform": "2",
          "direction": "outer",
          "direction_ja": "外回り",
          "toward": {
            "ja": "恵比寿",
            "en": "Ebisu"
          },
          "melody": {
            "ja": "Dance On",
            "en": "Dance On"
          },
          "file": null
        }
      ],
      "notes": "",
      "confidence": "high"
    },
    {
      "n": 23,
      "number": "JY23",
      "ja": "五反田",
      "en": "Gotanda",
      "platforms": [
        {
          "platform": "1",
          "direction": "inner",
          "direction_ja": "内回り",
          "toward": {
            "ja": "大崎",
            "en": "Osaki"
          },
          "melody": {
            "ja": "JR-SH2-3",
            "en": "JR-SH2-3"
          },
          "file": "sh23"
        },
        {
          "platform": "2",
          "direction": "outer",
          "direction_ja": "外回り",
          "toward": {
            "ja": "目黒",
            "en": "Meguro"
          },
          "melody": {
            "ja": "Cielo Estrellado",
            "en": "Cielo Estrellado"
          },
          "file": null
        }
      ],
      "notes": "One source lists JR-SH2-1 for the inner loop.",
      "confidence": "medium"
    },
    {
      "n": 24,
      "number": "JY24",
      "ja": "大崎",
      "en": "Osaki",
      "platforms": [
        {
          "platform": "1",
          "direction": "inner",
          "direction_ja": "内回り",
          "toward": {
            "ja": "品川",
            "en": "Shinagawa"
          },
          "melody": {
            "ja": "遊園地のある駅（SF-1）",
            "en": "Yūenchi no Aru Eki (SF-1)"
          },
          "file": "sf1"
        },
        {
          "platform": "3",
          "direction": "outer",
          "direction_ja": "外回り",
          "toward": {
            "ja": "五反田",
            "en": "Gotanda"
          },
          "melody": {
            "ja": "教会の見える駅（SF-3）",
            "en": "Kyōkai no Mieru Eki (SF-3)"
          },
          "file": "sf3"
        },
        {
          "platform": "2",
          "direction": "inner",
          "direction_ja": "内回り",
          "toward": {
            "ja": "品川",
            "en": "Shinagawa"
          },
          "melody": {
            "ja": "海の駅",
            "en": "Umi no Eki"
          },
          "file": "uminoeki",
          "first_trains_only": true
        },
        {
          "platform": "4",
          "direction": "outer",
          "direction_ja": "外回り",
          "toward": {
            "ja": "五反田",
            "en": "Gotanda"
          },
          "melody": {
            "ja": "SF10-38",
            "en": "SF10-38"
          },
          "file": null,
          "first_trains_only": true
        }
      ],
      "notes": "First-train-only platforms: 2 (inner) uses 海の駅 (uminoeki.mp3), 4 (outer) uses SF10-38. The site currently plays uminoeki.mp3 for Osaki.",
      "confidence": "high"
    },
    {
      "n": 25,
      "number": "JY25",
      "ja": "品川",
      "en": "Shinagawa",
      "platforms": [
        {
          "platform": "1",
          "direction": "inner",
          "direction_ja": "内回り",
          "toward": {
            "ja": "高輪ゲートウェイ",
            "en": "Takanawa Gateway"
          },
          "melody": {
            "ja": "せせらぎ",
            "en": "Seseragi"
          },
          "file": "seseragi"
        },
        {
          "platform": "3",
          "direction": "outer",
          "direction_ja": "外回り",
          "toward": {
            "ja": "大崎",
            "en": "Osaki"
          },
          "melody": {
            "ja": "トレイン・トレイン",
            "en": "Train-Train"
          },
          "file": null
        }
      ],
      "notes": "Outer loop moved from platform 2 to 3 on 2021-12-05 and switched from 海の駅 to Train-Train.",
      "confidence": "high"
    },
    {
      "n": 26,
      "number": "JY26",
      "ja": "高輪ゲートウェイ",
      "en": "Takanawa Gateway",
      "platforms": [
        {
          "platform": "1",
          "direction": "inner",
          "direction_ja": "内回り",
          "toward": {
            "ja": "田町",
            "en": "Tamachi"
          },
          "melody": {
            "ja": "スイートコール",
            "en": "Sweet Call"
          },
          "file": "sweetcall"
        },
        {
          "platform": "2",
          "direction": "outer",
          "direction_ja": "外回り",
          "toward": {
            "ja": "品川",
            "en": "Shinagawa"
          },
          "melody": {
            "ja": "キッズステーション",
            "en": "Kids Station"
          },
          "file": null
        }
      ],
      "notes": "Station opened 2020-03-14.",
      "confidence": "high"
    },
    {
      "n": 27,
      "number": "JY27",
      "ja": "田町",
      "en": "Tamachi",
      "platforms": [
        {
          "platform": "2",
          "direction": "inner",
          "direction_ja": "内回り",
          "toward": {
            "ja": "浜松町",
            "en": "Hamamatsucho"
          },
          "melody": {
            "ja": "せせらぎ",
            "en": "Seseragi"
          },
          "file": "seseragi"
        },
        {
          "platform": "3",
          "direction": "outer",
          "direction_ja": "外回り",
          "toward": {
            "ja": "高輪ゲートウェイ",
            "en": "Takanawa Gateway"
          },
          "melody": {
            "ja": "せせらぎ",
            "en": "Seseragi"
          },
          "file": "seseragi"
        }
      ],
      "notes": "",
      "confidence": "high"
    },
    {
      "n": 28,
      "number": "JY28",
      "ja": "浜松町",
      "en": "Hamamatsucho",
      "platforms": [
        {
          "platform": "2",
          "direction": "inner",
          "direction_ja": "内回り",
          "toward": {
            "ja": "新橋",
            "en": "Shimbashi"
          },
          "melody": {
            "ja": "せせらぎ",
            "en": "Seseragi"
          },
          "file": "seseragi"
        },
        {
          "platform": "3",
          "direction": "outer",
          "direction_ja": "外回り",
          "toward": {
            "ja": "田町",
            "en": "Tamachi"
          },
          "melody": {
            "ja": "せせらぎ",
            "en": "Seseragi"
          },
          "file": "seseragi"
        }
      ],
      "notes": "",
      "confidence": "high"
    },
    {
      "n": 29,
      "number": "JY29",
      "ja": "新橋",
      "en": "Shimbashi",
      "platforms": [
        {
          "platform": "5",
          "direction": "inner",
          "direction_ja": "内回り",
          "toward": {
            "ja": "有楽町",
            "en": "Yurakucho"
          },
          "melody": {
            "ja": "Gota del Vient",
            "en": "Gota del Vient"
          },
          "file": "gotadelvient"
        },
        {
          "platform": "4",
          "direction": "outer",
          "direction_ja": "外回り",
          "toward": {
            "ja": "浜松町",
            "en": "Hamamatsucho"
          },
          "melody": {
            "ja": "Gota del Vient",
            "en": "Gota del Vient"
          },
          "file": "gotadelvient"
        }
      ],
      "notes": "Temporary in 2010-07: Suntory 「ウイスキーがお好きでしょ」.",
      "confidence": "high"
    },
    {
      "n": 30,
      "number": "JY30",
      "ja": "有楽町",
      "en": "Yurakucho",
      "platforms": [
        {
          "platform": "2",
          "direction": "inner",
          "direction_ja": "内回り",
          "toward": {
            "ja": "東京",
            "en": "Tokyo"
          },
          "melody": {
            "ja": "JR-SH2-1",
            "en": "JR-SH2-1"
          },
          "file": "sh21"
        },
        {
          "platform": "3",
          "direction": "outer",
          "direction_ja": "外回り",
          "toward": {
            "ja": "新橋",
            "en": "Shimbashi"
          },
          "melody": {
            "ja": "JR-SH2-1",
            "en": "JR-SH2-1"
          },
          "file": "sh21"
        }
      ],
      "notes": "One source gives platforms 4/5 instead of 2/3.",
      "confidence": "medium"
    }
  ],
  "unassigned_files": [
    "beautifulhill",
    "beyondtheline",
    "chime",
    "fightingspirita",
    "flowershop",
    "harunew",
    "mellowtime",
    "railroadsongb",
    "sh1",
    "sh5",
    "sh6",
    "sunlight",
    "twinklingskyline"
  ]
};
