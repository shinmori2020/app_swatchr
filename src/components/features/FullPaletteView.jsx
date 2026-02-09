import { useMemo, useState } from 'react';

import { useToast } from '../../hooks/useToast.jsx';
import { hexToRgb, rgbToHsl, formatRgb, formatHsl } from '../../utils/colorConvert';

/**
 * テキストの明るさに基づいて適切なテキスト色を返す
 */
const getContrastTextColor = (hex) => {
  const { r, g, b } = hexToRgb(hex);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? '#1f2937' : '#ffffff';
};

/**
 * 個別の色パネル
 */
const ColorPanel = ({ color, isBase, copyFormat, isHovered, onHover, onLeave }) => {
  const { showToast } = useToast();
  const [isCopied, setIsCopied] = useState(false);

  const textColor = useMemo(() => getContrastTextColor(color), [color]);

  const colorFormats = useMemo(() => {
    const { r, g, b } = hexToRgb(color);
    const { h, s, l } = rgbToHsl(r, g, b);
    return {
      hex: color.toUpperCase(),
      rgb: formatRgb(r, g, b),
      hsl: formatHsl(h, s, l),
    };
  }, [color]);

  const displayValue = copyFormat === 'all' ? colorFormats.hex : colorFormats[copyFormat];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(displayValue);
      setIsCopied(true);
      showToast(`${displayValue} をコピーしました`);
      setTimeout(() => setIsCopied(false), 1500);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div
      className="group relative flex cursor-pointer flex-col items-center justify-center transition-all duration-300 ease-out"
      style={{
        backgroundColor: color,
        flex: isHovered ? 3 : 1,
      }}
      onClick={handleCopy}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      {/* Base badge */}
      {isBase && (
        <span
          className="absolute left-3 top-3 rounded-full px-2 py-0.5 text-xs font-medium sm:left-4 sm:top-4"
          style={{
            backgroundColor: textColor === '#ffffff' ? 'rgba(255,255,255,0.9)' : 'rgba(0,0,0,0.7)',
            color: textColor === '#ffffff' ? '#1f2937' : '#ffffff',
          }}
        >
          Base
        </span>
      )}

      {/* Color info - centered */}
      <div className="flex flex-col items-center gap-2">
        <span
          className="text-lg font-bold transition-all duration-300 sm:text-2xl md:text-3xl"
          style={{
            color: textColor,
            transform: isHovered ? 'scale(1.1)' : 'scale(1)',
          }}
        >
          {colorFormats.hex}
        </span>

        {copyFormat === 'all' && (
          <div
            className="flex flex-col items-center gap-1 transition-all duration-300 sm:flex"
            style={{
              opacity: isHovered ? 1 : 0,
              transform: isHovered ? 'translateY(0)' : 'translateY(-10px)',
            }}
          >
            <span className="text-xs sm:text-sm" style={{ color: textColor, opacity: 0.9 }}>
              {colorFormats.rgb}
            </span>
            <span className="text-xs sm:text-sm" style={{ color: textColor, opacity: 0.9 }}>
              {colorFormats.hsl}
            </span>
          </div>
        )}

        {copyFormat !== 'all' && (
          <span
            className="text-sm opacity-80"
            style={{ color: textColor }}
          >
            {displayValue}
          </span>
        )}
      </div>

      {/* Copy hint */}
      <span
        className="absolute bottom-3 text-xs transition-all duration-300 sm:bottom-4 sm:text-sm"
        style={{
          color: textColor,
          opacity: isHovered ? 1 : 0,
          transform: isHovered ? 'translateY(0)' : 'translateY(10px)',
        }}
      >
        {isCopied ? 'Copied!' : 'Click to copy'}
      </span>
    </div>
  );
};

/**
 * フルスクリーンパレットビューコンポーネント
 */
const FullPaletteView = ({ colors, baseColor, copyFormat = 'all' }) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <div className="flex h-full w-full flex-col sm:flex-row">
      {colors.map((color, index) => (
        <ColorPanel
          key={`${color}-${index}`}
          color={color}
          isBase={color.toLowerCase() === baseColor.toLowerCase()}
          copyFormat={copyFormat}
          isHovered={hoveredIndex === index}
          onHover={() => setHoveredIndex(index)}
          onLeave={() => setHoveredIndex(null)}
        />
      ))}
    </div>
  );
};

export default FullPaletteView;
