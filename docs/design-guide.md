# ミニマルUIデザインガイドライン

Web制作ツールアプリに統一感のあるシンプル・ミニマルなUIを適用するためのルール。

---

## 1. デザイン原則

### コンテンツファースト

装飾よりも機能とコンテンツを優先する。ユーザーが入力し、結果を得るまでの導線を最短にする。

### 引き算のデザイン

要素を追加する前に「これは本当に必要か」を問う。不要な罫線、アイコン、ラベルは削る。

### 一貫性

色、余白、角丸、フォントサイズを全アプリで統一する。このガイドに記載された値を基本とする。

---

## 2. カラーシステム

### ベースカラー

アプリのUI自体は無彩色ベースで構成し、ツールで扱う色や出力結果が視覚的に目立つようにする。

| 役割 | Tailwind クラス | カラーコード | 用途 |
| --- | --- | --- | --- |
| 背景 | `bg-gray-50` | #f9fafb | ページ全体の背景 |
| カード背景 | `bg-white` | #ffffff | カード、入力エリア |
| 枠線 | `border-gray-200` | #e5e7eb | カード、セクション区切り |
| テキスト（主） | `text-gray-800` | #1f2937 | 見出し、重要テキスト |
| テキスト（副） | `text-gray-500` | #6b7280 | ラベル、補足テキスト |
| テキスト（薄） | `text-gray-400` | #9ca3af | プレースホルダー |
| ホバー | `hover:bg-gray-100` | #f3f4f6 | ボタン、インタラクティブ要素 |

### アクセントカラー

アクセントカラーは最小限に使用する。主にフィードバック（成功、エラー）に限定する。

| 役割 | Tailwind クラス | 用途 |
| --- | --- | --- |
| 成功 | `text-green-600` | コピー完了、保存成功 |
| エラー | `text-red-500` | バリデーションエラー |
| フォーカス | `ring-gray-300` | 入力フォーカスリング |

---

## 3. タイポグラフィ

### フォント

システムフォントを使用する。外部フォントは読み込まない（パフォーマンス重視）。

```css
font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Hiragino Sans",
  "Noto Sans JP", sans-serif;
```

Tailwind ではデフォルトの `font-sans` で十分。

### フォントサイズの使い分け

| 用途 | Tailwind クラス | サイズ |
| --- | --- | --- |
| ページタイトル | `text-lg font-semibold` | 18px |
| セクション見出し | `text-base font-medium` | 16px |
| 本文・ラベル | `text-sm` | 14px |
| 補足・コード | `text-xs` | 12px |

大きなフォントサイズ（`text-xl` 以上）は原則使わない。ツールアプリは派手さよりも機能性を優先する。

---

## 4. スペーシング

### 余白の基本単位

Tailwind の 4px 単位を基準にする。使用する余白はなるべく少ない種類に絞る。

| 用途 | Tailwind | 値 |
| --- | --- | --- |
| コンポーネント内の微小余白 | `p-2`, `gap-2` | 8px |
| コンポーネント内の標準余白 | `p-4`, `gap-4` | 16px |
| セクション間の余白 | `space-y-6`, `gap-6` | 24px |
| 大きなセクション間 | `space-y-8`, `gap-8` | 32px |
| ページの左右パディング | `px-6` | 24px |
| ページの上下パディング | `py-8` | 32px |

### コンテンツの最大幅

```jsx
<div className="mx-auto max-w-4xl">
```

ツールアプリのコンテンツ幅は `max-w-4xl`（896px）を基本とする。横幅いっぱいに広がらないことで、視認性を保つ。

---

## 5. コンポーネントスタイル

### カード

```jsx
<div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
```

- 角丸: `rounded-xl`（12px）
- 枠線: `border border-gray-200`
- 影: `shadow-sm`（控えめな影のみ）
- 背景: `bg-white`

### ボタン

```jsx
// プライマリ（最小限の使用）
<button className="rounded-lg bg-gray-800 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-700">

// セカンダリ
<button className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm text-gray-600 transition-colors hover:bg-gray-50">

// テキストボタン（コピー等）
<button className="rounded px-3 py-1 text-sm text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700">
```

### 入力フィールド

```jsx
<input className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-800 outline-none focus:border-gray-400 focus:ring-1 focus:ring-gray-300" />
```

### セクション見出し

```jsx
<h2 className="text-base font-medium text-gray-800">セクション名</h2>
```

装飾的な線やアイコンは付けない。テキストだけでシンプルに。

---

## 6. インタラクション

### ホバー

- 背景色の変化のみ使用する（`hover:bg-gray-50`, `hover:bg-gray-100`）
- 色の変化は控えめに（1〜2段階の変化に留める）
- `transition-colors` を常に付与する

### フォーカス

- キーボードナビゲーション対応のため、フォーカスリングを必ず表示する
- `focus:ring-1 focus:ring-gray-300 focus:border-gray-400`

### フィードバック

- コピー成功 → ボタンテキストを「Copied!」に一時変更（1.5秒）
- エラー → 入力フィールドの枠線を `border-red-400` に変更 + エラーメッセージ表示

### アニメーション

- `transition-colors`（色の変化）のみ使用
- 派手なアニメーション、スライド、フェードは使わない
- 唯一の例外: Toast通知の表示・非表示

---

## 7. レスポンシブ対応

### ブレークポイント

| 画面 | Tailwind プレフィックス | 幅 |
| --- | --- | --- |
| モバイル | デフォルト（プレフィックスなし） | 〜639px |
| タブレット | `sm:` | 640px〜 |
| PC | `md:` | 768px〜 |

### 基本方針

- モバイルファーストで記述する
- カードのグリッドは `grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3` のように段階的に増やす
- ページの左右パディングはモバイルで `px-4`、PC で `px-6`

---

## 8. ダークモード

初期バージョンではダークモードは実装しない。将来対応する場合に備えて、色は Tailwind のクラスで指定し、ハードコードしない。

---

## 9. チェックリスト

アプリのUI仕上げ時に確認する項目。

- [ ] ページ背景が `bg-gray-50` になっている
- [ ] カードに `rounded-xl border border-gray-200 shadow-sm` が適用されている
- [ ] フォントサイズが4種類以内に収まっている
- [ ] 不要な装飾（アイコン、グラデーション、太い罫線）がない
- [ ] ホバー時に `transition-colors` が適用されている
- [ ] コピー機能にフィードバックがある
- [ ] モバイルで横スクロールが発生しない
- [ ] コンテンツ幅が `max-w-4xl` に収まっている
