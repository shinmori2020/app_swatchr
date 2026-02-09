import { useMemo, useState } from 'react';

import { useToast } from '../../hooks/useToast.jsx';
import { hexToRgb, rgbToHsl, formatRgb, formatHsl } from '../../utils/colorConvert';

/**
 * テキストの明るさに基づいて適切なテキスト色を返す
 * @param {string} hex - 背景色のHEXコード
 * @returns {string} テキスト色（白または黒）
 */
const getContrastTextColor = (hex) => {
  const { r, g, b } = hexToRgb(hex);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? '#1f2937' : '#ffffff';
};

/**
 * 個別カラーカードコンポーネント
 * 色表示 + HEX/RGB/HSLコード + コピー機能
 * @param {{ color: string, isBase?: boolean, copyFormat?: string }} props
 */
const ColorCard = ({ color, isBase = false, copyFormat = 'all' }) => {
  const { showToast } = useToast();
  const [copiedFormat, setCopiedFormat] = useState(null);

  const colorFormats = useMemo(() => {
    const { r, g, b } = hexToRgb(color);
    const { h, s, l } = rgbToHsl(r, g, b);
    return {
      hex: color.toUpperCase(),
      rgb: formatRgb(r, g, b),
      hsl: formatHsl(h, s, l),
    };
  }, [color]);

  const textColor = useMemo(() => getContrastTextColor(color), [color]);

  const handleCopy = async (format, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedFormat(format);
      showToast(`${text} をコピーしました`);

      setTimeout(() => {
        setCopiedFormat(null);
      }, 1500);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  // コピー形式に応じて表示するフォーマットをフィルタ
  const displayFormats = useMemo(() => {
    if (copyFormat === 'all') {
      return Object.entries(colorFormats);
    }
    return [[copyFormat, colorFormats[copyFormat]]];
  }, [colorFormats, copyFormat]);

  // カードクリックで選択形式をコピー
  const handleCardClick = () => {
    const format = copyFormat === 'all' ? 'hex' : copyFormat;
    handleCopy(format, colorFormats[format]);
  };

  return (
    <div className="group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      {/* Color Preview */}
      <div
        className="relative flex h-24 cursor-pointer items-end justify-start p-3"
        style={{ backgroundColor: color }}
        onClick={handleCardClick}
      >
        {/* Base Color Badge */}
        {isBase && (
          <span
            className="absolute right-2 top-2 rounded-full px-2 py-0.5 text-xs font-medium"
            style={{
              backgroundColor: textColor === '#ffffff' ? 'rgba(255,255,255,0.9)' : 'rgba(0,0,0,0.7)',
              color: textColor === '#ffffff' ? '#1f2937' : '#ffffff',
            }}
          >
            Base
          </span>
        )}
        <span
          className="text-sm font-medium"
          style={{ color: textColor }}
        >
          {colorFormats.hex}
        </span>
        {/* Hover hint */}
        <span
          className="absolute bottom-3 right-3 text-xs opacity-0 transition-opacity group-hover:opacity-100"
          style={{ color: textColor }}
        >
          Click to copy
        </span>
      </div>

      {/* Color Codes */}
      <div className="p-2">
        {displayFormats.map(([format, value]) => (
          <button
            key={format}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleCopy(format, value);
            }}
            className="flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left transition-colors hover:bg-gray-50"
          >
            <code className="text-xs text-gray-600">{value}</code>
            <span className="shrink-0 text-xs text-gray-400">
              {copiedFormat === format ? (
                <span className="text-green-600">Copied!</span>
              ) : (
                'Copy'
              )}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ColorCard;
