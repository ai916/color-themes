# Color Themes

カラーテーマの保管庫。クリックでHEX / RGB / HSLをコピー、CSS変数・JSONへの書き出しも全部無料。サイト自体もライト / ダーク対応。

## データの持ち方

パレットは **`data.js`** に集約しています。追加・変更はこのファイルだけを編集し、`index.html` は触りません。

```js
{
  id:      "一意のID（英小文字・数字・ハイフン）",
  name:    "表示名",
  created: "作成日 YYYY-MM-DD",
  kind:    "theme"（通常） | "monthly"（日記の月次パターン）,
  month:   "YYYY-MM"（kind が monthly のとき）,
  note:    "説明文",
  colors:  [ { name: "色の名前", hex: "#RRGGBB" }, ... ]  // 色数は自由
}
```

## 登録済みテーマ

- 最終ミックス案（ライト／ダーク）— デンマーク・モダン × ペトロールブルー（2026-11-12）
- ミューテッド・ノルディック — 8色（2026-11-12、日記のカバーの基調）
- A案 デンマーク・モダン / B案 ペトロールブルー × ストーン / C案 モノクローム（2026-11-12）
- アセット・モノクロ（ライト／ダーク）— 資産管理アプリ用（2026-11-12）
- Base16（ライト／ダーク）— Default by Chris Kempson（2026-12-09）

Base16 schemes by Chris Kempson (MIT License).
