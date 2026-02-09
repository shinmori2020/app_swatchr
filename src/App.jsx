import { useState, useMemo, useEffect, useRef, useCallback } from 'react';

import { ToastProvider, useToast } from './hooks/useToast.jsx';
import { DarkModeProvider, useDarkMode } from './hooks/useDarkMode.jsx';
import { usePaletteStorage } from './hooks/usePaletteStorage.js';
import { useKeyboardShortcuts, SHORTCUT_DESCRIPTIONS } from './hooks/useKeyboardShortcuts.js';
import Toast from './components/ui/Toast';
import FullPaletteView from './components/features/FullPaletteView';

import { generateAllPalettes } from './utils/paletteGenerate';
import { hexToHsl, hslToHex } from './utils/colorConvert';
import { getColorName, isValidHex, normalizeHex } from './utils/colorNames.js';
import { extractColorsFromImage } from './utils/imageColorExtractor.js';
import { decodeStateFromUrl, generateShareUrl, copyUrlToClipboard } from './utils/urlShare.js';

/**
 * パターン選択肢（カテゴリ別）
 */
const PATTERN_CATEGORIES = [
  {
    category: '色相',
    patterns: [
      { value: 'complementary', label: '補色', description: '正反対の色' },
      { value: 'analogous', label: '類似色', description: '隣接する色' },
      { value: 'triadic', label: 'トライアド', description: '3等分' },
      { value: 'tetradic', label: 'テトラード', description: '4等分' },
      { value: 'splitComplementary', label: 'スプリット補色', description: '補色の両隣' },
      { value: 'doubleComplementary', label: 'ダブル補色', description: '2組の補色' },
      { value: 'pentagon', label: 'ペンタゴン', description: '5等分' },
      { value: 'hexagon', label: 'ヘキサゴン', description: '6等分' },
      { value: 'clash', label: 'クラッシュ', description: '衝突する色' },
      { value: 'fiveTone', label: 'ファイブトーン', description: '5つの調和' },
    ],
  },
  {
    category: '明度・彩度',
    patterns: [
      { value: 'monochromatic', label: 'モノクロ', description: '明度変化' },
      { value: 'shades', label: 'シェード', description: '暗くする' },
      { value: 'tints', label: 'ティント', description: '明るくする' },
      { value: 'tones', label: 'トーン', description: '彩度変化' },
      { value: 'highContrast', label: 'ハイコントラスト', description: '高コントラスト' },
      { value: 'lowContrast', label: 'ローコントラスト', description: '低コントラスト' },
    ],
  },
  {
    category: '調和',
    patterns: [
      { value: 'warm', label: 'ウォーム', description: '暖色系' },
      { value: 'cool', label: 'クール', description: '寒色系' },
      { value: 'neutral', label: 'ニュートラル', description: 'グレースケール' },
    ],
  },
  {
    category: 'トーン',
    patterns: [
      { value: 'pastel', label: 'パステル', description: '淡い色合い' },
      { value: 'vivid', label: 'ビビッド', description: '鮮やかな色' },
      { value: 'muted', label: 'ミューテッド', description: '落ち着いた色' },
      { value: 'earth', label: 'アース', description: '自然な土系' },
    ],
  },
  {
    category: 'テーマ',
    patterns: [
      { value: 'romantic', label: 'ロマンチック', description: 'ピンク〜紫' },
      { value: 'nature', label: 'ネイチャー', description: '自然の緑' },
      { value: 'ocean', label: 'オーシャン', description: '海の青' },
      { value: 'sunset', label: 'サンセット', description: '夕焼け色' },
      { value: 'forest', label: 'フォレスト', description: '深い森' },
      { value: 'autumn', label: 'オータム', description: '秋の紅葉' },
    ],
  },
  {
    category: 'スタイル',
    patterns: [
      { value: 'neon', label: 'ネオン', description: 'ネオンカラー' },
      { value: 'retro', label: 'レトロ', description: '70年代風' },
      { value: 'modern', label: 'モダン', description: 'シンプル配色' },
      { value: 'jewel', label: 'ジュエル', description: '宝石の色' },
    ],
  },
  {
    category: '実用',
    patterns: [
      { value: 'gradient', label: 'グラデーション', description: '段階的変化' },
      { value: 'material', label: 'マテリアル', description: 'Material風' },
      { value: 'accent', label: 'アクセント', description: 'メイン+強調色' },
      { value: 'semantic', label: 'セマンティック', description: '成功/警告/エラー' },
    ],
  },
];

/**
 * コピー形式の選択肢
 */
const COPY_FORMAT_OPTIONS = [
  { value: 'all', label: 'ALL' },
  { value: 'hex', label: 'HEX' },
  { value: 'rgb', label: 'RGB' },
  { value: 'hsl', label: 'HSL' },
];

/**
 * ランダムなHEXカラーを生成
 */
const generateRandomColor = () => {
  const hex = Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0');
  return `#${hex}`;
};

/**
 * メインアプリコンテンツ
 */
const AppContent = () => {
  const { toast, showToast } = useToast();
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const { favorites, history, addToFavorites, removeFromFavorites, addToHistory, isFavorite } = usePaletteStorage();

  const [baseColor, setBaseColor] = useState('#3498db');
  const [activePattern, setActivePattern] = useState('complementary');
  const [copyFormat, setCopyFormat] = useState('all');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('色相');
  const [isAllExpanded, setIsAllExpanded] = useState(false);

  // HEX入力用
  const [hexInput, setHexInput] = useState('#3498db');

  // HSL調整用
  const [hslValues, setHslValues] = useState({ h: 0, s: 0, l: 0 });

  // 履歴パネル
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  // 画像入力用
  const fileInputRef = useRef(null);

  // URLパラメータから初期値を読み込み
  useEffect(() => {
    const urlState = decodeStateFromUrl();
    if (urlState) {
      if (urlState.baseColor && isValidHex(urlState.baseColor)) {
        setBaseColor(urlState.baseColor);
        setHexInput(urlState.baseColor);
      }
      if (urlState.pattern) {
        setActivePattern(urlState.pattern);
      }
    }
  }, []);

  // baseColorが変更されたらHSL値を更新
  useEffect(() => {
    const hsl = hexToHsl(baseColor);
    setHslValues(hsl);
    setHexInput(baseColor);
  }, [baseColor]);

  const palettes = useMemo(() => generateAllPalettes(baseColor), [baseColor]);
  const currentColors = palettes[activePattern] || [];
  const colorName = useMemo(() => getColorName(baseColor), [baseColor]);

  const handleColorChange = (e) => {
    const newColor = e.target.value;
    setBaseColor(newColor);
    addToHistory(newColor);
  };

  const handleRandomColor = useCallback(() => {
    const newColor = generateRandomColor();
    setBaseColor(newColor);
    addToHistory(newColor);
  }, [addToHistory]);

  // HEX直接入力
  const handleHexInputChange = (e) => {
    const value = e.target.value;
    setHexInput(value);

    // #を追加
    let hex = value.startsWith('#') ? value : `#${value}`;

    // 3桁の場合は6桁に変換
    if (isValidHex(hex)) {
      hex = normalizeHex(hex);
      setBaseColor(hex);
      addToHistory(hex);
    }
  };

  // HSLスライダー変更
  const handleHslChange = (type, value) => {
    const newHsl = { ...hslValues, [type]: Number(value) };
    setHslValues(newHsl);
    const newHex = hslToHex(newHsl.h, newHsl.s, newHsl.l);
    setBaseColor(newHex);
  };

  // 画像から色を抽出
  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const colors = await extractColorsFromImage(file, 1);
      if (colors.length > 0) {
        setBaseColor(colors[0]);
        addToHistory(colors[0]);
        showToast('画像から色を抽出しました');
      }
    } catch (error) {
      showToast('画像の読み込みに失敗しました');
    }

    // 入力をリセット
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // お気に入りに追加/削除
  const handleToggleFavorite = useCallback(() => {
    if (isFavorite(baseColor, activePattern)) {
      const fav = favorites.find((f) => f.baseColor === baseColor && f.pattern === activePattern);
      if (fav) {
        removeFromFavorites(fav.id);
        showToast('お気に入りから削除しました');
      }
    } else {
      addToFavorites({
        baseColor,
        pattern: activePattern,
        colors: currentColors,
      });
      showToast('お気に入りに追加しました');
    }
  }, [baseColor, activePattern, currentColors, isFavorite, favorites, addToFavorites, removeFromFavorites, showToast]);

  // URL共有
  const handleShare = async () => {
    const url = generateShareUrl({ baseColor, pattern: activePattern });
    const success = await copyUrlToClipboard(url);
    if (success) {
      showToast('共有URLをコピーしました');
    }
  };

  const handleBulkCopy = async (format) => {
    let output = '';
    if (format === 'css') {
      const cssVars = currentColors.map((color, i) => `  --${activePattern}-${i + 1}: ${color};`).join('\n');
      output = `:root {\n${cssVars}\n}`;
    } else if (format === 'tailwind') {
      const colors = currentColors.map((color, i) => `        '${i + 1}': '${color}',`).join('\n');
      output = `'${activePattern}': {\n${colors}\n      },`;
    } else {
      output = `[${currentColors.map(c => `"${c}"`).join(', ')}]`;
    }

    try {
      await navigator.clipboard.writeText(output);
      showToast('パレットをコピーしました');
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  // キーボードショートカット
  useKeyboardShortcuts({
    'r': handleRandomColor,
    'd': toggleDarkMode,
    's': () => setIsSettingsOpen((prev) => !prev),
    'f': handleToggleFavorite,
    'e': () => setIsAllExpanded((prev) => !prev),
    '1': () => setActiveCategory(PATTERN_CATEGORIES[0].category),
    '2': () => setActiveCategory(PATTERN_CATEGORIES[1].category),
    '3': () => setActiveCategory(PATTERN_CATEGORIES[2].category),
    '4': () => setActiveCategory(PATTERN_CATEGORIES[3].category),
    '5': () => setActiveCategory(PATTERN_CATEGORIES[4].category),
    '6': () => setActiveCategory(PATTERN_CATEGORIES[5].category),
    '7': () => setActiveCategory(PATTERN_CATEGORIES[6].category),
    'ctrl+c': () => handleBulkCopy('array'),
  });

  return (
    <div className="flex h-screen flex-col">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-gray-200 bg-white px-4 py-3 dark:border-gray-700 dark:bg-gray-900">
        <div className="flex items-center gap-4">
          <h1 className="text-base font-semibold text-gray-800 dark:text-white">Swatchr</h1>

          {/* Color Picker + HEX Input */}
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={baseColor}
              onChange={handleColorChange}
              className="h-8 w-10 cursor-pointer rounded border border-gray-200"
            />
            <input
              type="text"
              value={hexInput}
              onChange={handleHexInputChange}
              placeholder="#000000"
              className="w-20 rounded border border-gray-200 px-2 py-1 font-mono text-sm text-gray-600 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300"
            />
            <span className="hidden text-xs text-gray-500 dark:text-gray-400 sm:inline">
              {colorName}
            </span>
          </div>

          {/* Random Button */}
          <button
            type="button"
            onClick={handleRandomColor}
            className="flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-600 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
            title="ランダム (R)"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span className="hidden sm:inline">ランダム</span>
          </button>

          {/* Image Upload */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-600 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
            title="画像から抽出"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="hidden sm:inline">画像</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          {/* Favorite Toggle */}
          <button
            type="button"
            onClick={handleToggleFavorite}
            className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm transition-colors ${
              isFavorite(baseColor, activePattern)
                ? 'border-yellow-400 bg-yellow-50 text-yellow-600 dark:border-yellow-500 dark:bg-yellow-900/20 dark:text-yellow-400'
                : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
            }`}
            title="お気に入り (F)"
          >
            <svg className="h-4 w-4" fill={isFavorite(baseColor, activePattern) ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
          </button>

          {/* Share Button */}
          <button
            type="button"
            onClick={handleShare}
            className="flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-600 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
            title="共有URL"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
          </button>

          {/* History Toggle */}
          <button
            type="button"
            onClick={() => setIsHistoryOpen(!isHistoryOpen)}
            className="flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-600 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
            title="履歴"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </button>

          {/* Dark Mode Toggle */}
          <button
            type="button"
            onClick={toggleDarkMode}
            className="flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-600 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
            title="ダークモード (D)"
          >
            {isDarkMode ? (
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>

          {/* Settings Toggle */}
          <button
            type="button"
            onClick={() => setIsSettingsOpen(!isSettingsOpen)}
            className="flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-600 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
            title="設定 (S)"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="hidden sm:inline">設定</span>
          </button>
        </div>
      </header>

      {/* History Panel */}
      {isHistoryOpen && (
        <div className="border-b border-gray-200 bg-gray-50 px-4 py-3 dark:border-gray-700 dark:bg-gray-800">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400">履歴</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {history.length === 0 ? (
              <span className="text-xs text-gray-400">履歴がありません</span>
            ) : (
              history.map((color, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setBaseColor(color)}
                  className="h-8 w-8 rounded border border-gray-300 transition-transform hover:scale-110 dark:border-gray-600"
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))
            )}
          </div>
          {favorites.length > 0 && (
            <>
              <div className="mb-2 mt-4 flex items-center justify-between">
                <span className="text-xs font-medium text-gray-500 dark:text-gray-400">お気に入り</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {favorites.map((fav) => (
                  <button
                    key={fav.id}
                    type="button"
                    onClick={() => {
                      setBaseColor(fav.baseColor);
                      setActivePattern(fav.pattern);
                    }}
                    className="flex h-8 items-center gap-1 rounded border border-gray-300 px-2 text-xs transition-colors hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-700"
                  >
                    <span className="h-4 w-4 rounded" style={{ backgroundColor: fav.baseColor }} />
                    <span className="text-gray-600 dark:text-gray-300">
                      {PATTERN_CATEGORIES.flatMap((c) => c.patterns).find((p) => p.value === fav.pattern)?.label}
                    </span>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* Settings Panel (collapsible) */}
      {isSettingsOpen && (
        <div className="border-b border-gray-200 bg-gray-50 px-4 py-3 dark:border-gray-700 dark:bg-gray-800">
          <div className="flex flex-wrap items-center gap-4">
            {/* Copy Format */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500 dark:text-gray-400">表示形式:</span>
              <div className="flex gap-1">
                {COPY_FORMAT_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setCopyFormat(option.value)}
                    className={`rounded px-2 py-1 text-xs transition-colors ${
                      copyFormat === option.value
                        ? 'bg-gray-800 text-white dark:bg-gray-200 dark:text-gray-800'
                        : 'bg-white text-gray-600 hover:bg-gray-100 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Bulk Copy */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500 dark:text-gray-400">一括コピー:</span>
              <button
                type="button"
                onClick={() => handleBulkCopy('css')}
                className="rounded bg-white px-2 py-1 text-xs text-gray-600 transition-colors hover:bg-gray-100 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
              >
                CSS変数
              </button>
              <button
                type="button"
                onClick={() => handleBulkCopy('tailwind')}
                className="rounded bg-white px-2 py-1 text-xs text-gray-600 transition-colors hover:bg-gray-100 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
              >
                Tailwind
              </button>
              <button
                type="button"
                onClick={() => handleBulkCopy('array')}
                className="rounded bg-white px-2 py-1 text-xs text-gray-600 transition-colors hover:bg-gray-100 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
              >
                配列
              </button>
            </div>
          </div>

          {/* HSL Sliders */}
          <div className="mt-4">
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400">色の微調整</span>
            <div className="mt-2 grid grid-cols-3 gap-4">
              <div>
                <label className="mb-1 block text-xs text-gray-500 dark:text-gray-400">
                  H: {Math.round(hslValues.h)}°
                </label>
                <input
                  type="range"
                  min="0"
                  max="360"
                  value={hslValues.h}
                  onChange={(e) => handleHslChange('h', e.target.value)}
                  className="w-full"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-gray-500 dark:text-gray-400">
                  S: {Math.round(hslValues.s)}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={hslValues.s}
                  onChange={(e) => handleHslChange('s', e.target.value)}
                  className="w-full"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-gray-500 dark:text-gray-400">
                  L: {Math.round(hslValues.l)}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={hslValues.l}
                  onChange={(e) => handleHslChange('l', e.target.value)}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          {/* Keyboard Shortcuts */}
          <div className="mt-4">
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400">ショートカット</span>
            <div className="mt-2 flex flex-wrap gap-2">
              {SHORTCUT_DESCRIPTIONS.map((shortcut) => (
                <span
                  key={shortcut.key}
                  className="rounded bg-gray-200 px-2 py-0.5 text-xs text-gray-600 dark:bg-gray-700 dark:text-gray-300"
                >
                  <kbd className="font-mono">{shortcut.key}</kbd>: {shortcut.description}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Pattern Selector */}
      <div className="border-b border-gray-200 bg-white px-4 py-3 dark:border-gray-700 dark:bg-gray-900">
        {/* Current Pattern Display + Show All Button */}
        <div className="mb-3 flex items-center gap-2">
          <span className="text-xs text-gray-500 dark:text-gray-400">選択中:</span>
          <span className="rounded bg-gray-100 px-2 py-1 text-sm font-medium text-gray-800 dark:bg-gray-700 dark:text-gray-200">
            {PATTERN_CATEGORIES.flatMap(c => c.patterns).find(p => p.value === activePattern)?.label || activePattern}
          </span>
          <button
            type="button"
            onClick={() => setIsAllExpanded(!isAllExpanded)}
            className={`ml-auto rounded-lg px-3 py-1.5 text-sm transition-all ${
              isAllExpanded
                ? 'bg-gray-800 text-white shadow-sm dark:bg-gray-200 dark:text-gray-800'
                : 'border border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-gray-500 dark:hover:bg-gray-700'
            }`}
          >
            {isAllExpanded ? '折りたたむ' : 'すべて表示'}
          </button>
        </div>

        {/* Category Tabs */}
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {PATTERN_CATEGORIES.map((category, index) => {
            const hasActivePattern = category.patterns.some(p => p.value === activePattern);
            return (
              <button
                key={category.category}
                type="button"
                onClick={() => {
                  setActiveCategory(category.category);
                  setIsAllExpanded(false);
                }}
                className={`rounded-lg px-3 py-1.5 text-sm transition-all ${
                  activeCategory === category.category && !isAllExpanded
                    ? 'bg-gray-800 text-white shadow-sm dark:bg-gray-200 dark:text-gray-800'
                    : hasActivePattern
                      ? 'border-2 border-gray-800 bg-white text-gray-800 dark:border-gray-200 dark:bg-gray-800 dark:text-gray-200'
                      : 'border border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-gray-500 dark:hover:bg-gray-700'
                }`}
                title={`${index + 1}キーで切替`}
              >
                {category.category}
              </button>
            );
          })}
        </div>

        {/* Pattern Buttons */}
        <div className="flex flex-col gap-3">
          {isAllExpanded ? (
            // All categories expanded
            PATTERN_CATEGORIES.map((category) => (
              <div key={category.category} className="flex flex-wrap items-center gap-2">
                <span className="w-20 shrink-0 text-xs font-medium text-gray-500 dark:text-gray-400">
                  {category.category}
                </span>
                <div className="flex flex-wrap gap-2">
                  {category.patterns.map((pattern) => (
                    <button
                      key={pattern.value}
                      type="button"
                      onClick={() => setActivePattern(pattern.value)}
                      className={`rounded-lg px-3 py-1.5 text-sm transition-all ${
                        activePattern === pattern.value
                          ? 'bg-gray-800 text-white shadow-sm dark:bg-gray-200 dark:text-gray-800'
                          : 'border border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-gray-500 dark:hover:bg-gray-700'
                      }`}
                      title={pattern.description}
                    >
                      {pattern.label}
                    </button>
                  ))}
                </div>
              </div>
            ))
          ) : (
            // Only active category
            <div className="flex flex-wrap gap-2">
              {PATTERN_CATEGORIES.find(c => c.category === activeCategory)?.patterns.map((pattern) => (
                <button
                  key={pattern.value}
                  type="button"
                  onClick={() => setActivePattern(pattern.value)}
                  className={`rounded-lg px-3 py-1.5 text-sm transition-all ${
                    activePattern === pattern.value
                      ? 'bg-gray-800 text-white shadow-sm dark:bg-gray-200 dark:text-gray-800'
                      : 'border border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-gray-500 dark:hover:bg-gray-700'
                  }`}
                  title={pattern.description}
                >
                  {pattern.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main Palette View */}
      <main className="flex-1">
        <FullPaletteView
          colors={currentColors}
          baseColor={baseColor}
          copyFormat={copyFormat}
        />
      </main>

      {/* Toast */}
      <Toast isVisible={toast.isVisible} message={toast.message} />
    </div>
  );
};

/**
 * App with Providers
 */
const App = () => {
  return (
    <DarkModeProvider>
      <ToastProvider>
        <AppContent />
      </ToastProvider>
    </DarkModeProvider>
  );
};

export default App;
