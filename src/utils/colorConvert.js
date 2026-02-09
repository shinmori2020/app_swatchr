/**
 * HEXカラーコードをRGBに変換する
 * @param {string} hex - HEXカラーコード（例: '#3498db'）
 * @returns {{ r: number, g: number, b: number }}
 */
export const hexToRgb = (hex) => {
  if (!hex || !/^#[0-9a-fA-F]{6}$/.test(hex)) {
    return { r: 0, g: 0, b: 0 };
  }

  const result = /^#([a-fA-F0-9]{2})([a-fA-F0-9]{2})([a-fA-F0-9]{2})$/.exec(hex);
  return {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16),
  };
};

/**
 * RGBをHEXカラーコードに変換する
 * @param {number} r - 赤 (0-255)
 * @param {number} g - 緑 (0-255)
 * @param {number} b - 青 (0-255)
 * @returns {string} HEXカラーコード（例: '#3498db'）
 */
export const rgbToHex = (r, g, b) => {
  const toHex = (n) => {
    const clamped = Math.max(0, Math.min(255, Math.round(n)));
    return clamped.toString(16).padStart(2, '0');
  };

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
};

/**
 * RGBをHSLに変換する
 * @param {number} r - 赤 (0-255)
 * @param {number} g - 緑 (0-255)
 * @param {number} b - 青 (0-255)
 * @returns {{ h: number, s: number, l: number }} h: 0-360, s: 0-100, l: 0-100
 */
export const rgbToHsl = (r, g, b) => {
  const rNorm = r / 255;
  const gNorm = g / 255;
  const bNorm = b / 255;

  const max = Math.max(rNorm, gNorm, bNorm);
  const min = Math.min(rNorm, gNorm, bNorm);
  const delta = max - min;

  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (delta !== 0) {
    s = l > 0.5 ? delta / (2 - max - min) : delta / (max + min);

    switch (max) {
      case rNorm:
        h = ((gNorm - bNorm) / delta + (gNorm < bNorm ? 6 : 0)) * 60;
        break;
      case gNorm:
        h = ((bNorm - rNorm) / delta + 2) * 60;
        break;
      case bNorm:
        h = ((rNorm - gNorm) / delta + 4) * 60;
        break;
    }
  }

  return {
    h: Math.round(h),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
};

/**
 * HSLをRGBに変換する
 * @param {number} h - 色相 (0-360)
 * @param {number} s - 彩度 (0-100)
 * @param {number} l - 明度 (0-100)
 * @returns {{ r: number, g: number, b: number }}
 */
export const hslToRgb = (h, s, l) => {
  const sNorm = s / 100;
  const lNorm = l / 100;

  const c = (1 - Math.abs(2 * lNorm - 1)) * sNorm;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = lNorm - c / 2;

  let rPrime = 0;
  let gPrime = 0;
  let bPrime = 0;

  if (h >= 0 && h < 60) {
    rPrime = c;
    gPrime = x;
    bPrime = 0;
  } else if (h >= 60 && h < 120) {
    rPrime = x;
    gPrime = c;
    bPrime = 0;
  } else if (h >= 120 && h < 180) {
    rPrime = 0;
    gPrime = c;
    bPrime = x;
  } else if (h >= 180 && h < 240) {
    rPrime = 0;
    gPrime = x;
    bPrime = c;
  } else if (h >= 240 && h < 300) {
    rPrime = x;
    gPrime = 0;
    bPrime = c;
  } else if (h >= 300 && h < 360) {
    rPrime = c;
    gPrime = 0;
    bPrime = x;
  }

  return {
    r: Math.round((rPrime + m) * 255),
    g: Math.round((gPrime + m) * 255),
    b: Math.round((bPrime + m) * 255),
  };
};

/**
 * HEXをHSLに変換する
 * @param {string} hex - HEXカラーコード
 * @returns {{ h: number, s: number, l: number }}
 */
export const hexToHsl = (hex) => {
  const { r, g, b } = hexToRgb(hex);
  return rgbToHsl(r, g, b);
};

/**
 * HSLをHEXに変換する
 * @param {number} h - 色相 (0-360)
 * @param {number} s - 彩度 (0-100)
 * @param {number} l - 明度 (0-100)
 * @returns {string} HEXカラーコード
 */
export const hslToHex = (h, s, l) => {
  const { r, g, b } = hslToRgb(h, s, l);
  return rgbToHex(r, g, b);
};

/**
 * 色相を正規化する（0-360の範囲に収める）
 * @param {number} hue - 色相
 * @returns {number} 正規化された色相 (0-360)
 */
export const normalizeHue = (hue) => {
  return ((hue % 360) + 360) % 360;
};

/**
 * RGB値をCSS形式の文字列に変換する
 * @param {number} r - 赤 (0-255)
 * @param {number} g - 緑 (0-255)
 * @param {number} b - 青 (0-255)
 * @returns {string} CSS RGB形式（例: 'rgb(52, 152, 219)'）
 */
export const formatRgb = (r, g, b) => {
  return `rgb(${r}, ${g}, ${b})`;
};

/**
 * HSL値をCSS形式の文字列に変換する
 * @param {number} h - 色相 (0-360)
 * @param {number} s - 彩度 (0-100)
 * @param {number} l - 明度 (0-100)
 * @returns {string} CSS HSL形式（例: 'hsl(204, 70%, 53%)'）
 */
export const formatHsl = (h, s, l) => {
  return `hsl(${h}, ${s}%, ${l}%)`;
};
