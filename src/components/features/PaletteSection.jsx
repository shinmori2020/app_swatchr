import { useState } from 'react';

import ColorCard from '../ui/ColorCard';
import { useToast } from '../../hooks/useToast.jsx';
import { hexToRgb, rgbToHsl, formatRgb, formatHsl } from '../../utils/colorConvert';

/**
 * 配色パターン名の日本語ラベル
 */
const PATTERN_LABELS = {
  complementary: '補色（Complementary）',
  analogous: '類似色（Analogous）',
  triadic: 'トライアド（Triadic）',
  tetradic: 'テトラード（Tetradic）',
};

/**
 * 配色パターンの説明
 */
const PATTERN_DESCRIPTIONS = {
  complementary: '色相環で正反対の色',
  analogous: '色相環で隣接する色',
  triadic: '色相環を3等分した色',
  tetradic: '色相環を4等分した色',
};

/**
 * ベースカラーのインデックス
 */
const BASE_COLOR_INDEX = {
  complementary: 0,
  analogous: 1,
  triadic: 0,
  tetradic: 0,
};

/**
 * 配色パターンセクションコンポーネント
 * @param {{ name: string, colors: string[], baseColor: string, copyFormat: string }} props
 */
const PaletteSection = ({ name, colors, baseColor, copyFormat = 'all' }) => {
  const { showToast } = useToast();
  const [isCopied, setIsCopied] = useState(false);

  const label = PATTERN_LABELS[name] || name;
  const description = PATTERN_DESCRIPTIONS[name] || '';
  const baseIndex = BASE_COLOR_INDEX[name] ?? 0;

  /**
   * CSS変数形式でパレットを一括コピー
   */
  const handleBulkCopy = async (format) => {
    let output = '';

    if (format === 'css') {
      // CSS変数形式
      const cssVars = colors.map((color, i) => {
        return `  --${name}-${i + 1}: ${color};`;
      }).join('\n');
      output = `:root {\n${cssVars}\n}`;
    } else if (format === 'array') {
      // 配列形式
      output = `[${colors.map(c => `"${c}"`).join(', ')}]`;
    } else {
      // 選択した形式でリスト出力
      output = colors.map((color) => {
        const { r, g, b } = hexToRgb(color);
        const { h, s, l } = rgbToHsl(r, g, b);
        switch (format) {
          case 'hex': return color.toUpperCase();
          case 'rgb': return formatRgb(r, g, b);
          case 'hsl': return formatHsl(h, s, l);
          default: return color.toUpperCase();
        }
      }).join('\n');
    }

    try {
      await navigator.clipboard.writeText(output);
      setIsCopied(true);
      showToast('パレットをコピーしました');
      setTimeout(() => setIsCopied(false), 1500);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-base font-medium text-gray-800">
            {label}
          </h2>
          {description && (
            <p className="mt-1 text-xs text-gray-500">{description}</p>
          )}
        </div>

        {/* Bulk Copy Buttons */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleBulkCopy('css')}
            className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs text-gray-600 transition-colors hover:bg-gray-50"
          >
            {isCopied ? 'Copied!' : 'CSS変数'}
          </button>
          <button
            type="button"
            onClick={() => handleBulkCopy('array')}
            className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs text-gray-600 transition-colors hover:bg-gray-50"
          >
            配列
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
        {colors.map((color, index) => (
          <ColorCard
            key={`${color}-${index}`}
            color={color}
            isBase={color.toLowerCase() === baseColor.toLowerCase()}
            copyFormat={copyFormat}
          />
        ))}
      </div>
    </section>
  );
};

export default PaletteSection;
