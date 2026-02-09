# コーディング規約・スタイルガイド

Web制作ツールアプリ開発で統一するコーディングルール。

---

## 1. ファイル・命名規則

### ファイル名

| 種類 | 命名規則 | 例 |
| --- | --- | --- |
| コンポーネント | PascalCase.jsx | `ColorPicker.jsx`, `CopyButton.jsx` |
| カスタムフック | camelCase.js（use始まり） | `useClipboard.js`, `useLocalStorage.js` |
| ユーティリティ | camelCase.js | `colorConvert.js`, `cssGenerator.js` |
| 定数ファイル | camelCase.js | `presets.js`, `breakpoints.js` |

### 変数・関数名

| 種類 | 命名規則 | 例 |
| --- | --- | --- |
| コンポーネント | PascalCase | `ColorCard`, `PaletteSection` |
| 関数 | camelCase（動詞始まり） | `hexToRgb()`, `generatePalette()` |
| 定数 | UPPER_SNAKE_CASE | `MAX_COLORS`, `DEFAULT_HEX` |
| boolean 変数 | is/has/can 始まり | `isCopied`, `hasError`, `canSubmit` |
| イベントハンドラ | handle 始まり | `handleCopy`, `handleColorChange` |
| コールバック props | on 始まり | `onChange`, `onSelect`, `onCopy` |

---

## 2. コンポーネントの書き方

### 基本ルール

- 関数コンポーネント + アロー関数で統一する
- default export を使用する
- propsは分割代入で受け取る
- 1ファイル1コンポーネントを原則とする

```jsx
// Good
const ColorCard = ({ color, label, onCopy }) => {
  return (
    <div className="rounded-lg border border-gray-200 p-4">
      {/* ... */}
    </div>
  );
};

export default ColorCard;
```

```jsx
// Bad - function宣言の混在、props分割なし
export function ColorCard(props) {
  return <div>{props.color}</div>;
}
```

### コンポーネント内の記述順序

1. import文
2. 定数（コンポーネント外）
3. コンポーネント本体
   - state宣言（useState, useReducer）
   - 派生値（useMemo）
   - 副作用（useEffect）
   - イベントハンドラ（handleXxx）
   - JSX return
4. export

```jsx
import { useState, useMemo } from 'react';
import { hexToRgb } from '../utils/colorConvert';

const DEFAULT_COLOR = '#3498db';

const ColorPicker = ({ onChange }) => {
  // 1. state
  const [hex, setHex] = useState(DEFAULT_COLOR);

  // 2. 派生値
  const rgb = useMemo(() => hexToRgb(hex), [hex]);

  // 3. イベントハンドラ
  const handleChange = (e) => {
    const value = e.target.value;
    setHex(value);
    onChange?.(value);
  };

  // 4. JSX
  return (
    <div>
      <input type="color" value={hex} onChange={handleChange} />
      <span>{rgb}</span>
    </div>
  );
};

export default ColorPicker;
```

---

## 3. ユーティリティ関数のルール

### 純粋関数を徹底する

ユーティリティ関数は副作用を持たない純粋関数にする。同じ入力に対して常に同じ出力を返すこと。

```jsx
// Good - 純粋関数
export const hexToRgb = (hex) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return { r, g, b };
};
```

### JSDoc コメントで型を明示する

```jsx
/**
 * HEXカラーコードをRGBに変換する
 * @param {string} hex - HEXカラーコード（例: '#3498db'）
 * @returns {{ r: number, g: number, b: number }}
 */
export const hexToRgb = (hex) => {
  // ...
};
```

### エラーハンドリング

ユーザー入力を受け取る関数には入力バリデーションを入れる。

```jsx
export const hexToRgb = (hex) => {
  if (!hex || !/^#[0-9a-fA-F]{6}$/.test(hex)) {
    return { r: 0, g: 0, b: 0 };
  }
  // ...
};
```

---

## 4. import の整理ルール

import文は以下の順序でグループ化し、グループ間に空行を入れる。

```jsx
// 1. React / 外部ライブラリ
import { useState, useMemo } from 'react';

// 2. コンポーネント
import AppLayout from './components/layout/AppLayout';
import ColorPicker from './components/features/ColorPicker';
import CopyButton from './components/ui/CopyButton';

// 3. カスタムフック
import { useClipboard } from './hooks/useClipboard';

// 4. ユーティリティ / 定数
import { hexToRgb } from './utils/colorConvert';
import { PRESETS } from './constants/presets';
```

---

## 5. Tailwind CSS の使い方

### クラス記述の順序

Tailwind のクラスは以下の順序で記述する。

1. レイアウト（display, position, flex, grid）
2. サイズ（width, height, padding, margin）
3. 見た目（background, border, shadow, rounded）
4. テキスト（font, text, color）
5. アニメーション・トランジション
6. レスポンシブ・状態変化

```jsx
// Good - 順序が整理されている
<div className="flex items-center gap-3 px-4 py-2 rounded-lg border border-gray-200 bg-white text-sm text-gray-700 transition-colors hover:bg-gray-50">

// Bad - 順序がバラバラ
<div className="text-sm hover:bg-gray-50 flex border px-4 bg-white rounded-lg border-gray-200 items-center py-2 gap-3 text-gray-700 transition-colors">
```

### 長いクラス名の扱い

クラスが長くなる場合は、条件付きクラスに変数を使う。

```jsx
const buttonClass = `
  rounded-full px-4 py-2 text-sm font-medium transition-colors
  ${isActive
    ? 'bg-gray-800 text-white'
    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
  }
`;

return <button className={buttonClass}>Label</button>;
```

### カスタムカラーの定義方法

アプリ固有のカラーが必要な場合は、CSS変数で定義する。

```css
/* index.css */
@import "tailwindcss";

:root {
  --color-app-primary: #3498db;
  --color-app-accent: #e74c3c;
}
```

---

## 6. 避けるべきパターン

### インラインスタイルの使用

動的な色表示など、Tailwindで対応できない場合のみ許可する。

```jsx
// OK - 動的な色の背景はインラインスタイルが必要
<div style={{ backgroundColor: dynamicColor }} />

// NG - Tailwindで書けるものをインラインにしない
<div style={{ padding: '16px', borderRadius: '8px' }} />
```

### 不要な状態の持ち方

既存の状態から計算できる値は、stateにしない。

```jsx
// Bad - rgb は hex から計算できるのに state にしている
const [hex, setHex] = useState('#3498db');
const [rgb, setRgb] = useState({ r: 52, g: 152, b: 219 });

// Good - useMemo で派生させる
const [hex, setHex] = useState('#3498db');
const rgb = useMemo(() => hexToRgb(hex), [hex]);
```

### props のバケツリレー

3階層以上の props 受け渡しが発生する場合は、コンポーネント構成を見直す。ツールアプリでは通常2階層以内に収まる。
