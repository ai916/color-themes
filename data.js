/* ============================================================
   Color Themes — データファイル
   ------------------------------------------------------------
   パレットの追加は、この配列にオブジェクトを1つ足すだけ。
   HTML側はいじらない。

   スキーマ:
   {
     id:      "一意のID（英小文字・数字・ハイフン）",
     name:    "表示名",
     created: "作成日 YYYY-MM-DD",
     kind:    "theme"（通常） | "monthly"（月次パターン）,
     month:   "YYYY-MM"（kind が monthly のとき）,
     note:    "説明文",
     colors:  [ { name: "色の名前", hex: "#RRGGBB" }, ... ]  // 色数は自由
   }
   ============================================================ */
window.PALETTES = [
  {
    id: "final-mix-light",
    name: "最終ミックス案（ライト）",
    created: "2026-11-12",
    kind: "theme",
    note: "デンマーク・モダン × ペトロールブルー。A案からベージュ系をすべて外し、B案のペトロールブルーとストーングレーを主役に据えた最終案。",
    colors: [
      { name: "背景 クールグレー", hex: "#E8EAEC" }, { name: "カード面 白", hex: "#FFFFFF" },
      { name: "面・サブ ペールグレー", hex: "#F7F8F9" }, { name: "文字 インクブラック", hex: "#16181D" },
      { name: "素材の黒", hex: "#1C1F24" }, { name: "主役・プラス ペトロールブルー", hex: "#2F5D6A" },
      { name: "補助 淡ペトロール", hex: "#7FA3AE" }, { name: "補助 ストーングレー", hex: "#8A9199" },
      { name: "線・下地 ライトストーン", hex: "#C9CDD2" }, { name: "マイナス くすみレッド", hex: "#A84E3F" }
    ]
  },
  {
    id: "final-mix-dark",
    name: "最終ミックス案（ダーク）",
    created: "2026-11-12",
    kind: "theme",
    note: "デンマーク・モダン × ペトロールブルー（ダーク版）。",
    colors: [
      { name: "背景 チャコール", hex: "#14171B" }, { name: "カード面 ダークグレー", hex: "#1D2126" },
      { name: "文字 クールホワイト", hex: "#E8EAEC" }, { name: "黒パネル 素材の黒・面", hex: "#0C0E11" },
      { name: "主役 ペトロール（明）", hex: "#4E8291" }, { name: "補助・プラス 淡ペトロール", hex: "#7FA3AE" },
      { name: "補助 ミッドグレー", hex: "#6E767F" }, { name: "マイナス くすみレッド（明）", hex: "#C46A55" }
    ]
  },
  {
    id: "muted-nordic",
    name: "ミューテッド・ノルディック",
    created: "2026-11-12",
    kind: "theme",
    note: "D案。彩度を抑えた北欧風のくすみカラー、8色。日記のカバーとダッシュボードの基調。",
    colors: [
      { name: "背景 ミストグレー", hex: "#F2F3F2" }, { name: "カード面 白", hex: "#FCFCF9" },
      { name: "文字 スレート", hex: "#353B3D" }, { name: "ブルーグレー", hex: "#7E93A4" },
      { name: "セージグレー", hex: "#9AA88F" }, { name: "トープグレー", hex: "#A89B8C" },
      { name: "モーヴグレー", hex: "#A79CA6" }, { name: "サンドグレー", hex: "#CFC8BA" }
    ]
  },
  {
    id: "danish-modern",
    name: "A案 デンマーク・モダン",
    created: "2026-11-12",
    kind: "theme",
    note: "検討案A。グレージュと木の色。最終案ではベージュ系を外す前の姿。",
    colors: [
      { name: "背景 グレージュ", hex: "#EDEAE3" }, { name: "カード面 オフホワイト", hex: "#FAF9F5" },
      { name: "文字・素材 レザーブラック", hex: "#1C1C1C" }, { name: "補助 ペールウッド", hex: "#D8C9AE" },
      { name: "補助 ウォームグレー", hex: "#A8A49B" }, { name: "補助文字 グレイベージュ", hex: "#767268" }
    ]
  },
  {
    id: "petrol-stone",
    name: "B案 ペトロールブルー × ストーン",
    created: "2026-11-12",
    kind: "theme",
    note: "検討案B。ペトロールブルーを主役に、ストーングレーを添えた6色。",
    colors: [
      { name: "背景 ペールストーン", hex: "#EEF0EF" }, { name: "カード面 白", hex: "#FAFBFA" },
      { name: "文字 ディープペトロール", hex: "#22303A" }, { name: "主役 ペトロールブルー", hex: "#2E5A6B" },
      { name: "補助 くすみ青緑", hex: "#56807A" }, { name: "補助 ストーングレー", hex: "#9AA0A0" }
    ]
  },
  {
    id: "mono-c",
    name: "C案 黒の使い方が上手いモノクローム",
    created: "2026-11-12",
    kind: "theme",
    note: "検討案C。無彩色のみで組んだ6色。",
    colors: [
      { name: "背景 ライトグレー", hex: "#F5F5F5" }, { name: "カード面 白", hex: "#FFFFFF" },
      { name: "主役・文字 黒", hex: "#111111" }, { name: "補助 ミッドグレー", hex: "#6E6E6E" },
      { name: "補助 シルバーグレー", hex: "#B9B9B9" }, { name: "線・下地 ペールグレー", hex: "#E3E3E3" }
    ]
  },
  {
    id: "asset-mono-light",
    name: "アセット・モノクロ（ライト）",
    created: "2026-11-12",
    kind: "theme",
    note: "資産管理アプリ用。黒・白・グレーを基調に、差し色はオレンジ1色。緑は全面廃止。",
    colors: [
      { name: "背景", hex: "#F5F5F5" }, { name: "カード", hex: "#FFFFFF" },
      { name: "薄い面", hex: "#EEEEEE" }, { name: "文字 · 主", hex: "#111111" },
      { name: "文字 · 副", hex: "#737373" }, { name: "境界線", hex: "#E5E5E5" },
      { name: "境界線 · 強", hex: "#D4D4D4" }, { name: "差し色", hex: "#EA580C" },
      { name: "差し色 · 淡", hex: "#FFF1E6" }, { name: "差し色 · ホバー", hex: "#C2410C" },
      { name: "警告", hex: "#DC2626" }
    ]
  },
  {
    id: "asset-mono-dark",
    name: "アセット・モノクロ（ダーク）",
    created: "2026-11-12",
    kind: "theme",
    note: "資産管理アプリ用ダーク版。土台は無彩色グレーのみ、差し色は明るいオレンジ。",
    colors: [
      { name: "背景", hex: "#111111" }, { name: "カード", hex: "#1A1A1A" },
      { name: "薄い面", hex: "#262626" }, { name: "文字 · 主", hex: "#FAFAFA" },
      { name: "文字 · 副", hex: "#A3A3A3" }, { name: "境界線", hex: "#2E2E2E" },
      { name: "差し色", hex: "#FB923C" }, { name: "警告", hex: "#DC2626" }
    ]
  },
  {
    id: "base16-light",
    name: "Base16（ライト）",
    created: "2026-12-09",
    kind: "theme",
    note: "Base16 Default Light — Scheme by Chris Kempson.",
    colors: [
      { name: "base00", hex: "#F8F8F8" }, { name: "base01", hex: "#E8E8E8" },
      { name: "base02", hex: "#D8D8D8" }, { name: "base03", hex: "#B8B8B8" },
      { name: "base04", hex: "#585858" }, { name: "base05", hex: "#383838" },
      { name: "base06", hex: "#282828" }, { name: "base07", hex: "#181818" },
      { name: "base08", hex: "#AB4642" }, { name: "base09", hex: "#DC9656" },
      { name: "base0A", hex: "#F7CA88" }, { name: "base0B", hex: "#A1B56C" },
      { name: "base0C", hex: "#86C1B9" }, { name: "base0D", hex: "#7CAFC2" },
      { name: "base0E", hex: "#BA8BAF" }, { name: "base0F", hex: "#A16946" }
    ]
  },
  {
    id: "base16-dark",
    name: "Base16（ダーク）",
    created: "2026-12-09",
    kind: "theme",
    note: "Base16 Default Dark — Scheme by Chris Kempson.",
    colors: [
      { name: "base00", hex: "#181818" }, { name: "base01", hex: "#282828" },
      { name: "base02", hex: "#383838" }, { name: "base03", hex: "#585858" },
      { name: "base04", hex: "#B8B8B8" }, { name: "base05", hex: "#D8D8D8" },
      { name: "base06", hex: "#E8E8E8" }, { name: "base07", hex: "#F8F8F8" },
      { name: "base08", hex: "#AB4642" }, { name: "base09", hex: "#DC9656" },
      { name: "base0A", hex: "#F7CA88" }, { name: "base0B", hex: "#A1B56C" },
      { name: "base0C", hex: "#86C1B9" }, { name: "base0D", hex: "#7CAFC2" },
      { name: "base0E", hex: "#BA8BAF" }, { name: "base0F", hex: "#A16946" }
    ]
  }
];
