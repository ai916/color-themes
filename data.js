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
    id: "final-mix-light", featured: true,
    name: "コペンハーゲン・ペトロール（ライト）",
    created: "2026-11-12",
    kind: "theme",
    note: "最終ミックス案 — デンマーク・モダン × ペトロールブルー。ベージュ抜き、クールグレーで組み直し。A案からベージュ系をすべて外し、B案のペトロールブルーとストーングレーを主役に据えた最終案。",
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
    name: "コペンハーゲン・ペトロール（ダーク）",
    created: "2026-11-12",
    kind: "theme",
    note: "最終ミックス案 — デンマーク・モダン × ペトロールブルー（ダーク版）。ベージュ抜き、クールグレーで組み直し。",
    colors: [
      { name: "背景 チャコール", hex: "#14171B" }, { name: "カード面 ダークグレー", hex: "#1D2126" },
      { name: "文字 クールホワイト", hex: "#E8EAEC" }, { name: "黒パネル 素材の黒・面", hex: "#0C0E11" },
      { name: "主役 ペトロール（明）", hex: "#4E8291" }, { name: "補助・プラス 淡ペトロール", hex: "#7FA3AE" },
      { name: "補助 ミッドグレー", hex: "#6E767F" }, { name: "マイナス くすみレッド（明）", hex: "#C46A55" }
    ]
  },
  {
    id: "muted-nordic-light",
    name: "ミューテッド・ノルディック（ライト）",
    created: "2026-11-12",
    kind: "theme",
    note: "D案（8色）を資産管理ダッシュボードで実装した際のライト版トークン。日記カバーの基調。",
    colors: [
      { name: "背景 ミストグレー", hex: "#F2F3F2" }, { name: "カード面 白", hex: "#FCFCF9" },
      { name: "代替面", hex: "#EFF1EE" }, { name: "文字 スレート", hex: "#353B3D" },
      { name: "補助文字", hex: "#7C8587" }, { name: "境界", hex: "#DDE0DC" },
      { name: "細線", hex: "#E7EAE5" }, { name: "トラック", hex: "#E3E6DF" },
      { name: "アクセント", hex: "#5F7D94" }, { name: "アクセント淡背景", hex: "#DFE6EB" },
      { name: "ブルーグレー", hex: "#7E93A4" }, { name: "セージグレー", hex: "#9AA88F" },
      { name: "プラス セージ", hex: "#66785A" }, { name: "トープグレー", hex: "#A89B8C" },
      { name: "モーヴグレー", hex: "#A79CA6" }, { name: "サンドグレー", hex: "#CFC8BA" },
      { name: "マイナス くすみブリック", hex: "#9E5F52" }
    ]
  },
  {
    id: "muted-nordic-dark",
    name: "ミューテッド・ノルディック（ダーク）",
    created: "2026-11-12",
    kind: "theme",
    note: "資産管理ダッシュボード実装のダーク版トークン。ライト版と対で使う。",
    colors: [
      { name: "背景 チャコールグレー", hex: "#23282A" }, { name: "カード面", hex: "#2B3134" },
      { name: "代替面", hex: "#333A3E" }, { name: "文字 クールホワイト", hex: "#D8DCDA" },
      { name: "補助文字", hex: "#98A3A6" }, { name: "境界", hex: "#454E52" },
      { name: "アクセント", hex: "#8CA3B5" }, { name: "アクセント淡背景", hex: "#37434C" },
      { name: "アクセント明", hex: "#A9BCC9" }, { name: "プラス", hex: "#A9BFA0" },
      { name: "ストーン", hex: "#7C8587" }, { name: "マイナス", hex: "#C08A7D" },
      { name: "インク", hex: "#171B1D" }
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
    id: "tokyo-sign-blue-light",
    name: "トウキョウ・サインブルー（ライト）",
    created: "2026-12-18",
    kind: "theme",
    note: "会議室サインの強いウルトラマリンを主役に、温かい紙色と信号色を組み合わせた高視認性パレット。青は白文字でコントラスト比8.6:1。色数を増やしても、主役は青、注意は黄、危険は赤と役割を固定して使う。",
    colors: [
      { name: "背景 ウォームペーパー", hex: "#F4F4F0" }, { name: "カード面 白", hex: "#FFFFFF" },
      { name: "代替面 ペールラベンダー", hex: "#E9EAF6" }, { name: "文字 インクネイビー", hex: "#10101E" },
      { name: "補助文字 スレートブルー", hex: "#4B4D63" }, { name: "境界 ラベンダーグレー", hex: "#C9CBE0" },
      { name: "主役 ウルトラマリン", hex: "#2F2FD0" }, { name: "主役・濃 ディープウルトラマリン", hex: "#1E1E9E" },
      { name: "主役・明 エレクトリックブルー", hex: "#4B4BE8" }, { name: "情報 シグナルシアン", hex: "#0099C6" },
      { name: "補助 ティール", hex: "#008F7A" }, { name: "プラス サクセスグリーン", hex: "#1E9E5A" },
      { name: "補助 ライム", hex: "#7FB069" }, { name: "注意 シグナルイエロー", hex: "#F5B301" },
      { name: "強調 シグナルオレンジ", hex: "#F26B1D" }, { name: "マイナス シグナルレッド", hex: "#D92D20" },
      { name: "補助 マゼンタ", hex: "#D63384" }, { name: "補助 バイオレット", hex: "#7B2CBF" },
      { name: "補助 ウォームブラウン", hex: "#8A5A2B" }, { name: "補助 ニュートラルグレー", hex: "#6B7280" }
    ]
  },
  {
    id: "tokyo-sign-blue-dark",
    name: "トウキョウ・サインブルー（ダーク）",
    created: "2026-12-18",
    kind: "theme",
    note: "トウキョウ・サインブルーのダーク版。深い紺の土台にウルトラマリンを発光させ、信号色は明度を上げて視認性を確保。ライト版と同じ役割分担で使う。",
    colors: [
      { name: "背景 ディープネイビー", hex: "#0B0B18" }, { name: "カード面 ナイトブルー", hex: "#15152A" },
      { name: "代替面 インディゴグレー", hex: "#1E1E3D" }, { name: "文字 クールホワイト", hex: "#F4F4FF" },
      { name: "補助文字 ペールラベンダー", hex: "#B9BBD6" }, { name: "境界 インディゴライン", hex: "#34345E" },
      { name: "主役 ウルトラマリン（明）", hex: "#5B5BFF" }, { name: "主役・濃 ウルトラマリン", hex: "#2F2FD0" },
      { name: "主役・最明 ペリウィンクル", hex: "#8A8AFF" }, { name: "情報 シグナルシアン（明）", hex: "#22C3EE" },
      { name: "補助 ティール（明）", hex: "#2DD4BF" }, { name: "プラス サクセスグリーン（明）", hex: "#4ADE80" },
      { name: "補助 ライム（明）", hex: "#A3E635" }, { name: "注意 シグナルイエロー（明）", hex: "#FACC15" },
      { name: "強調 シグナルオレンジ（明）", hex: "#FB923C" }, { name: "マイナス シグナルレッド（明）", hex: "#F87171" },
      { name: "補助 マゼンタ（明）", hex: "#F472B6" }, { name: "補助 バイオレット（明）", hex: "#C084FC" },
      { name: "補助 サンドブラウン", hex: "#D6A35C" }, { name: "補助 ニュートラルグレー（明）", hex: "#9CA3AF" }
    ]
  },
  {
    id: "oslo-fjord-light",
    name: "オスロ・フィヨルド（ライト）",
    created: "2026-12-09",
    kind: "theme",
    note: "ペトロールをさらに深くした王道の延長。Malu考案。",
    colors: [
      { name: "背景", hex: "#E9EDEE" }, { name: "カード面", hex: "#FBFCFB" },
      { name: "文字 インク", hex: "#17191D" }, { name: "主役 フィヨルドティール", hex: "#2E5A5E" },
      { name: "淡ティール", hex: "#86A8AB" }, { name: "スレート", hex: "#79828C" },
      { name: "モスグレー", hex: "#8B9484" }, { name: "マイナス くすみブリック", hex: "#9E5648" }
    ]
  },
  {
    id: "oslo-fjord-dark",
    name: "オスロ・フィヨルド（ダーク）",
    created: "2026-12-09",
    kind: "theme",
    note: "オスロ・フィヨルドのダーク版。",
    colors: [
      { name: "背景", hex: "#131A1B" }, { name: "カード面", hex: "#1C2425" },
      { name: "文字", hex: "#E9EDEE" }, { name: "主役 フィヨルドティール（明）", hex: "#4E838A" },
      { name: "淡ティール", hex: "#86A8AB" }, { name: "スレート（明）", hex: "#98A2AC" },
      { name: "モスグレー（明）", hex: "#A7B09C" }, { name: "マイナス くすみブリック（明）", hex: "#BE7261" }
    ]
  },
  {
    id: "reykjavik-ash-light",
    name: "レイキャビク・アッシュ（ライト）",
    created: "2026-12-09",
    kind: "theme",
    note: "火山灰のモノクロ＋氷河ブルー1色。レッドなしの最も硬派な案。Malu考案。",
    colors: [
      { name: "背景 アッシュグレー", hex: "#E7E7E5" }, { name: "カード面", hex: "#FAFAF8" },
      { name: "文字 チャコール", hex: "#1D1E20" }, { name: "主役 グレイシャーブルー", hex: "#5E7E96" },
      { name: "淡グレイシャー", hex: "#A8BCC9" }, { name: "バサルト", hex: "#6F7276" },
      { name: "ミッドアッシュ", hex: "#C6C7C3" }, { name: "線", hex: "#D8D9D5" }
    ]
  },
  {
    id: "reykjavik-ash-dark",
    name: "レイキャビク・アッシュ（ダーク）",
    created: "2026-12-09",
    kind: "theme",
    note: "レイキャビク・アッシュのダーク版。",
    colors: [
      { name: "背景 アッシュブラック", hex: "#161716" }, { name: "カード面", hex: "#1F2020" },
      { name: "文字", hex: "#E7E7E5" }, { name: "主役 グレイシャーブルー（明）", hex: "#84A3BC" },
      { name: "淡グレイシャー", hex: "#A8BCC9" }, { name: "バサルト（明）", hex: "#9A9DA0" },
      { name: "ミッドアッシュ", hex: "#6E706D" }, { name: "線", hex: "#333433" }
    ]
  },
  {
    id: "stockholm-haze-light",
    name: "ストックホルム・ヘイズ（ライト）",
    created: "2026-12-09",
    kind: "theme",
    note: "少しだけ温かみ側。オーカーをプラスに使う案。Malu考案。",
    colors: [
      { name: "背景 ヘイズグレー", hex: "#ECEAE6" }, { name: "カード面 オフホワイト", hex: "#FAF8F4" },
      { name: "文字 ソフトブラック", hex: "#201F1D" }, { name: "主役 スチールブルー", hex: "#4E6873" },
      { name: "セージ", hex: "#97A48D" }, { name: "サンド", hex: "#C9C0AF" },
      { name: "プラス くすみオーカー", hex: "#B08D57" }, { name: "マイナス くすみローズ", hex: "#A06A63" }
    ]
  },
  {
    id: "stockholm-haze-dark",
    name: "ストックホルム・ヘイズ（ダーク）",
    created: "2026-12-09",
    kind: "theme",
    note: "ストックホルム・ヘイズのダーク版。",
    colors: [
      { name: "背景", hex: "#1B1A17" }, { name: "カード面", hex: "#24231F" },
      { name: "文字", hex: "#ECEAE6" }, { name: "主役 スチールブルー（明）", hex: "#7E97A3" },
      { name: "セージ（明）", hex: "#AEBBA2" }, { name: "サンド", hex: "#C9C0AF" },
      { name: "プラス くすみオーカー（明）", hex: "#C6A26E" }, { name: "マイナス くすみローズ（明）", hex: "#B9847C" }
    ]
  }
];

