# コンポーネント設計パターン

Web制作ツールアプリで繰り返し使うコンポーネントの設計パターン集。

---

## 1. コンポーネント分類

### 1-1. レイアウトコンポーネント

ページ全体の構造を定義する。全アプリ共通で使い回す。

```jsx
// components/layout/AppLayout.jsx
const AppLayout = ({ title, children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-4xl px-6 py-4">
          <h1 className="text-lg font-semibold text-gray-800">{title}</h1>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-6 py-8">
        {children}
      </main>
    </div>
  );
};

export default AppLayout;
```

### 1-2. UIコンポーネント（汎用部品）

アプリ横断で再利用できる小さな部品。

**CopyButton** — コードをコピーするボタン（多くのツールで使用）

```jsx
// components/ui/CopyButton.jsx
import { useState } from 'react';

const CopyButton = ({ text, label = 'Copy' }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <button
      onClick={handleCopy}
      className="rounded px-3 py-1 text-sm text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700"
    >
      {copied ? 'Copied!' : label}
    </button>
  );
};

export default CopyButton;
```

**Toast** — 一時的な通知表示

```jsx
// components/ui/Toast.jsx
import { useEffect } from 'react';

const Toast = ({ message, isVisible, onClose, duration = 2000 }) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose, duration]);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 rounded-lg bg-gray-800 px-4 py-2 text-sm text-white shadow-lg">
      {message}
    </div>
  );
};

export default Toast;
```

**CodeBlock** — コード表示エリア（CSSコード出力等に使用）

```jsx
// components/ui/CodeBlock.jsx
import CopyButton from './CopyButton';

const CodeBlock = ({ code, language = '' }) => {
  return (
    <div className="rounded-lg border border-gray-200 bg-gray-50">
      <div className="flex items-center justify-between border-b border-gray-200 px-4 py-2">
        <span className="text-xs text-gray-400">{language}</span>
        <CopyButton text={code} />
      </div>
      <pre className="overflow-x-auto p-4 text-sm text-gray-700">
        <code>{code}</code>
      </pre>
    </div>
  );
};

export default CodeBlock;
```

### 1-3. 機能コンポーネント

アプリ固有の機能を持つコンポーネント。アプリごとに新規作成する。

設計の原則：
- 1コンポーネント1責任（単一責任の原則）
- 表示ロジックとビジネスロジックを分離する
- propsでデータを受け取り、コールバックでイベントを親に返す

---

## 2. コンポーネント設計パターン

### 2-1. 入力 → 変換 → 出力パターン

ほとんどのツールアプリはこのパターンに当てはまる。

```
[入力コンポーネント] → 状態(state) → [変換(utils)] → [出力コンポーネント]
```

**App.jsx の基本構造：**

```jsx
import { useState, useMemo } from 'react';
import AppLayout from './components/layout/AppLayout';
import InputSection from './components/features/InputSection';
import OutputSection from './components/features/OutputSection';
import { transform } from './utils/transform';

function App() {
  const [inputValue, setInputValue] = useState(defaultValue);

  // 入力が変わるたびに自動で変換（メモ化で最適化）
  const output = useMemo(() => transform(inputValue), [inputValue]);

  return (
    <AppLayout title="ツール名">
      <InputSection value={inputValue} onChange={setInputValue} />
      <OutputSection data={output} />
    </AppLayout>
  );
}

export default App;
```

### 2-2. セクション分割パターン

出力が複数カテゴリに分かれる場合（カラーパレットの配色パターン等）。

```jsx
// 各セクションを独立コンポーネントにする
<div className="space-y-8">
  {sections.map((section) => (
    <Section key={section.id} title={section.title}>
      {section.items.map((item) => (
        <Card key={item.id} data={item} />
      ))}
    </Section>
  ))}
</div>
```

### 2-3. プリセット選択パターン

定型の設定をワンクリックで適用する場合（ブレークポイント、アスペクト比等）。

```jsx
const presets = [
  { label: '16:9', value: { width: 1920, height: 1080 } },
  { label: '4:3', value: { width: 1024, height: 768 } },
  { label: '1:1', value: { width: 1080, height: 1080 } },
];

const PresetSelector = ({ presets, onSelect, activeIndex }) => {
  return (
    <div className="flex gap-2">
      {presets.map((preset, index) => (
        <button
          key={preset.label}
          onClick={() => onSelect(preset.value, index)}
          className={`rounded-full px-3 py-1 text-sm transition-colors ${
            index === activeIndex
              ? 'bg-gray-800 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          {preset.label}
        </button>
      ))}
    </div>
  );
};
```

---

## 3. カスタムフックパターン

### 3-1. useClipboard — クリップボードコピー

```jsx
// hooks/useClipboard.js
import { useState, useCallback } from 'react';

export const useClipboard = (resetDelay = 1500) => {
  const [copiedText, setCopiedText] = useState(null);

  const copy = useCallback(async (text) => {
    await navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(null), resetDelay);
  }, [resetDelay]);

  return { copy, copiedText, isCopied: (text) => copiedText === text };
};
```

### 3-2. useLocalStorage — ローカルストレージ連携

```jsx
// hooks/useLocalStorage.js
import { useState, useCallback } from 'react';

export const useLocalStorage = (key, initialValue) => {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setStoredValue = useCallback((newValue) => {
    setValue(newValue);
    localStorage.setItem(key, JSON.stringify(newValue));
  }, [key]);

  return [value, setStoredValue];
};
```

---

## 4. 状態管理の判断基準

| 状況 | 手段 |
| --- | --- |
| 単一の入力値（色、テキスト等） | `useState` |
| 複数の関連する状態（フォーム全体等） | `useReducer` |
| 派生データ（入力から計算した結果等） | `useMemo` |
| 永続化が必要（保存・履歴等） | `useLocalStorage` カスタムフック |

グローバル状態管理ライブラリ（Zustand等）は、1画面完結のツールアプリでは不要。
