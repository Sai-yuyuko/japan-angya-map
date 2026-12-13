// ============================================================================
// japan-angya-map — Configuration & Visited Prefectures Data
// Edit `brand` and `visited` (JIS X 0401 prefecture codes 1..47) below!
// ============================================================================

window.ANGYA_DATA = {
  brand: "Japan Angya Map",
  defaultLang: "en",
  shareCard: {
    signature: "",            // Optional credit prefix on exported PNG (e.g. "Your Name")
    siteHost: "",             // Defaults to current hostname or "japan-angya-map"
    defaultSize: "landscape"  // "landscape" (1200x630) or "square" (1080x1080)
  },

  // All 47 Japanese Prefectures (JIS X 0401 codes 1..47)
  prefectures: {
    1:  { en: "Hokkaido",  zh: "北海道",   ja: "北海道" },
    2:  { en: "Aomori",    zh: "青森县",   ja: "青森県" },
    3:  { en: "Iwate",     zh: "岩手县",   ja: "岩手県" },
    4:  { en: "Miyagi",    zh: "宫城县",   ja: "宮城県" },
    5:  { en: "Akita",     zh: "秋田县",   ja: "秋田県" },
    6:  { en: "Yamagata",  zh: "山形县",   ja: "山形県" },
    7:  { en: "Fukushima", zh: "福岛县",   ja: "福島県" },
    8:  { en: "Ibaraki",   zh: "茨城县",   ja: "茨城県" },
    9:  { en: "Tochigi",   zh: "栃木县",   ja: "栃木県" },
    10: { en: "Gunma",     zh: "群马县",   ja: "群馬県" },
    11: { en: "Saitama",   zh: "埼玉县",   ja: "埼玉県" },
    12: { en: "Chiba",     zh: "千叶县",   ja: "千葉県" },
    13: { en: "Tokyo",     zh: "东京都",   ja: "東京都" },
    14: { en: "Kanagawa",  zh: "神奈川县", ja: "神奈川県" },
    15: { en: "Niigata",   zh: "新泻县",   ja: "新潟県" },
    16: { en: "Toyama",    zh: "富山县",   ja: "富山県" },
    17: { en: "Ishikawa",  zh: "石川县",   ja: "石川県" },
    18: { en: "Fukui",     zh: "福井县",   ja: "福井県" },
    19: { en: "Yamanashi", zh: "山梨县",   ja: "山梨県" },
    20: { en: "Nagano",    zh: "长野县",   ja: "長野県" },
    21: { en: "Gifu",      zh: "岐阜县",   ja: "岐阜県" },
    22: { en: "Shizuoka",  zh: "静冈县",   ja: "静岡県" },
    23: { en: "Aichi",     zh: "爱知县",   ja: "愛知県" },
    24: { en: "Mie",       zh: "三重县",   ja: "三重県" },
    25: { en: "Shiga",     zh: "滋贺县",   ja: "滋賀県" },
    26: { en: "Kyoto",     zh: "京都府",   ja: "京都府" },
    27: { en: "Osaka",     zh: "大阪府",   ja: "大阪府" },
    28: { en: "Hyogo",     zh: "兵库县",   ja: "兵庫県" },
    29: { en: "Nara",      zh: "奈良县",   ja: "奈良県" },
    30: { en: "Wakayama",  zh: "和歌山县", ja: "和歌山県" },
    31: { en: "Tottori",   zh: "鸟取县",   ja: "鳥取県" },
    32: { en: "Shimane",   zh: "岛根县",   ja: "島根県" },
    33: { en: "Okayama",   zh: "冈山县",   ja: "岡山県" },
    34: { en: "Hiroshima", zh: "广岛县",   ja: "広島県" },
    35: { en: "Yamaguchi", zh: "山口县",   ja: "山口県" },
    36: { en: "Tokushima", zh: "德岛县",   ja: "徳島県" },
    37: { en: "Kagawa",    zh: "香川县",   ja: "香川県" },
    38: { en: "Ehime",     zh: "爱媛县",   ja: "愛媛県" },
    39: { en: "Kochi",     zh: "高知县",   ja: "高知県" },
    40: { en: "Fukuoka",   zh: "福冈县",   ja: "福岡県" },
    41: { en: "Saga",      zh: "佐贺县",   ja: "佐賀県" },
    42: { en: "Nagasaki",  zh: "长崎县",   ja: "長崎県" },
    43: { en: "Kumamoto",  zh: "熊本县",   ja: "熊本県" },
    44: { en: "Oita",      zh: "大分县",   ja: "大分県" },
    45: { en: "Miyazaki",  zh: "宫崎县",   ja: "宮崎県" },
    46: { en: "Kagoshima", zh: "鹿儿岛县", ja: "鹿児島県" },
    47: { en: "Okinawa",   zh: "冲绳县",   ja: "沖縄県" }
  },

  // Replace these starter entries with your own visited prefectures (codes 1..47).
  // Optional photos array format: [{ src: "./photos/tokyo.jpg", caption: "Akihabara" }]
  visited: {
    1: {
      date: "Sapporo · Otaru",
      note: {
        en: "Crisp northern air, canal lanterns in Otaru, and warm miso ramen after a snowy walk.",
        zh: "清冽的北国空气、小樽运河的灯火，以及雪后一碗热气腾腾的味噌拉面。",
        ja: "澄んだ北国の空気、小樽運河の灯り、雪道を歩いた後の温かい味噌ラーメン。"
      },
      photos: []
    },
    13: {
      date: "Tokyo",
      note: {
        en: "Neon nights, arcade stops in Akihabara, specialty coffee corners, and endless streets to explore.",
        zh: "霓虹夜色、秋叶原机厅巡礼、转角咖啡馆，以及怎么逛都逛不完的街道。",
        ja: "ネオンの夜、秋葉原のゲーセン巡り、こだわりの珈琲店。何度歩いても飽きない街。"
      },
      photos: []
    },
    26: {
      date: "Kyoto",
      note: {
        en: "Quiet temple paths at dawn, wooden townhouses, and peaceful walks along the Kamo River.",
        zh: "清晨安静的古寺小径、町家木屋，以及鸭川边悠闲的傍晚散步。",
        ja: "早朝の静かな寺社、町家の通り、鴨川沿いの穏やかな夕暮れの散歩。"
      },
      photos: []
    },
    27: {
      date: "Osaka",
      note: {
        en: "Lively neon reflections over Dotonbori, great street food, and late-night rhythm game sessions.",
        zh: "道顿堀倒映在水面的霓虹灯光、热闹的街头美食与深夜机厅。",
        ja: "道頓堀のネオン、賑やかなグルメ、深夜までの音ゲー遠征。"
      },
      photos: []
    }
  },

  i18n: {
    en: {
      siteTitle: "Japan Angya Map · 47 Prefectures",
      eyebrow: "NATIONWIDE ANGYA · JAPAN 47",
      title: "Japan Travel & Angya Map",
      subtitle: "Click any prefecture on the map to inspect visit notes, regional progress, and photos.",
      progressLabel: "PREFECTURES CLEARED",
      legendVisited: "Visited",
      legendSelected: "Selected",
      legendUnvisited: "Unvisited",
      visitedBadge: "CLEARED",
      unvisitedBadge: "UNVISITED",
      noNoteUnvisited: "Not visited yet — saving this prefecture for a future trip!",
      regionsTitle: "REGIONAL PROGRESS",
      visitedListTitle: "CLEARED PREFECTURES",
      shareBtn: "Share Card",
      shareModalTitle: "Generate Share Card",
      shareDark: "Dark",
      shareLight: "Light",
      shareDownload: "Download PNG",
      shareNative: "Share Image"
    },
    zh: {
      siteTitle: "日本 47 都道府县全国行脚地图",
      eyebrow: "NATIONWIDE ANGYA · JAPAN 47",
      title: "日本全国行脚地图",
      subtitle: "点击地图上的任意都道府县，查看足迹记录、区域达成度与旅行照片。",
      progressLabel: "都道府县制霸",
      legendVisited: "已造访",
      legendSelected: "当前选中",
      legendUnvisited: "未点亮",
      visitedBadge: "已制霸",
      unvisitedBadge: "未造访",
      noNoteUnvisited: "还没有去过这里——留给下一次出发！",
      regionsTitle: "各区域进度",
      visitedListTitle: "已点亮地区",
      shareBtn: "生成分享图",
      shareModalTitle: "生成全国行脚分享图",
      shareDark: "深色主题",
      shareLight: "浅色主题",
      shareDownload: "下载 PNG",
      shareNative: "分享图片"
    },
    ja: {
      siteTitle: "日本47都道府県 全国行脚マップ",
      eyebrow: "NATIONWIDE ANGYA · JAPAN 47",
      title: "日本全国行脚マップ",
      subtitle: "地図上の都道府県をクリックして、訪問メモ・エリア別達成度・写真を確認できます。",
      progressLabel: "都道府県クリア",
      legendVisited: "訪問済み",
      legendSelected: "選択中",
      legendUnvisited: "未訪問",
      visitedBadge: "クリア",
      unvisitedBadge: "未訪問",
      noNoteUnvisited: "まだ未訪問のエリアです。次の旅の候補に！",
      regionsTitle: "エリア別達成度",
      visitedListTitle: "クリア済み都道府県",
      shareBtn: "シェア画像",
      shareModalTitle: "全国行脚シェア画像",
      shareDark: "ダーク",
      shareLight: "ライト",
      shareDownload: "PNG を保存",
      shareNative: "画像を共有"
    }
  }
};
