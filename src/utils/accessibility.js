/**
 * アクセシビリティ関連のユーティリティ
 */

/**
 * HEXを相対輝度に変換
 * @param {string} hex - HEXカラーコード
 * @returns {number} 相対輝度 (0-1)
 */
const getLuminance = (hex) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return 0;

  const [r, g, b] = [
    parseInt(result[1], 16) / 255,
    parseInt(result[2], 16) / 255,
    parseInt(result[3], 16) / 255,
  ].map((c) => {
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });

  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/**
 * 2色間のコントラスト比を計算（WCAG 2.1準拠）
 * @param {string} color1 - HEXカラーコード
 * @param {string} color2 - HEXカラーコード
 * @returns {number} コントラスト比 (1-21)
 */
export const getContrastRatio = (color1, color2) => {
  const l1 = getLuminance(color1);
  const l2 = getLuminance(color2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
};

/**
 * コントラスト比からWCAGレベルを判定
 * @param {number} ratio - コントラスト比
 * @returns {{ level: string, passAA: boolean, passAAA: boolean, passAALarge: boolean, passAAALarge: boolean }}
 */
export const getWCAGLevel = (ratio) => {
  return {
    level: ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : ratio >= 3 ? 'AA Large' : 'Fail',
    passAAA: ratio >= 7,
    passAA: ratio >= 4.5,
    passAALarge: ratio >= 3,
    passAAALarge: ratio >= 4.5,
  };
};

/**
 * 色が明るいか暗いかを判定
 * @param {string} hex - HEXカラーコード
 * @returns {boolean} 明るい場合true
 */
export const isLightColor = (hex) => {
  return getLuminance(hex) > 0.179;
};

/**
 * 最適なテキスト色（白か黒）を返す
 * @param {string} backgroundColor - 背景色のHEXコード
 * @returns {string} '#ffffff' or '#000000'
 */
export const getOptimalTextColor = (backgroundColor) => {
  return isLightColor(backgroundColor) ? '#000000' : '#ffffff';
};
