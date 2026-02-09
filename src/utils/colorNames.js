/**
 * 色名データベース（主要な色名とHEX値のマッピング）
 */
const COLOR_NAMES = {
  '#000000': 'Black',
  '#ffffff': 'White',
  '#ff0000': 'Red',
  '#00ff00': 'Lime',
  '#0000ff': 'Blue',
  '#ffff00': 'Yellow',
  '#00ffff': 'Cyan',
  '#ff00ff': 'Magenta',
  '#c0c0c0': 'Silver',
  '#808080': 'Gray',
  '#800000': 'Maroon',
  '#808000': 'Olive',
  '#008000': 'Green',
  '#800080': 'Purple',
  '#008080': 'Teal',
  '#000080': 'Navy',
  '#ffa500': 'Orange',
  '#ffc0cb': 'Pink',
  '#a52a2a': 'Brown',
  '#f5f5dc': 'Beige',
  '#fffff0': 'Ivory',
  '#f0e68c': 'Khaki',
  '#e6e6fa': 'Lavender',
  '#add8e6': 'Light Blue',
  '#90ee90': 'Light Green',
  '#ffb6c1': 'Light Pink',
  '#20b2aa': 'Light Sea Green',
  '#87cefa': 'Light Sky Blue',
  '#778899': 'Light Slate Gray',
  '#b0c4de': 'Light Steel Blue',
  '#ffffe0': 'Light Yellow',
  '#32cd32': 'Lime Green',
  '#faf0e6': 'Linen',
  '#ff00ff': 'Magenta',
  '#66cdaa': 'Medium Aquamarine',
  '#0000cd': 'Medium Blue',
  '#ba55d3': 'Medium Orchid',
  '#9370db': 'Medium Purple',
  '#3cb371': 'Medium Sea Green',
  '#7b68ee': 'Medium Slate Blue',
  '#00fa9a': 'Medium Spring Green',
  '#48d1cc': 'Medium Turquoise',
  '#c71585': 'Medium Violet Red',
  '#191970': 'Midnight Blue',
  '#f5fffa': 'Mint Cream',
  '#ffe4e1': 'Misty Rose',
  '#ffe4b5': 'Moccasin',
  '#ffdead': 'Navajo White',
  '#fdf5e6': 'Old Lace',
  '#6b8e23': 'Olive Drab',
  '#ff4500': 'Orange Red',
  '#da70d6': 'Orchid',
  '#eee8aa': 'Pale Goldenrod',
  '#98fb98': 'Pale Green',
  '#afeeee': 'Pale Turquoise',
  '#db7093': 'Pale Violet Red',
  '#ffefd5': 'Papaya Whip',
  '#ffdab9': 'Peach Puff',
  '#cd853f': 'Peru',
  '#dda0dd': 'Plum',
  '#b0e0e6': 'Powder Blue',
  '#bc8f8f': 'Rosy Brown',
  '#4169e1': 'Royal Blue',
  '#8b4513': 'Saddle Brown',
  '#fa8072': 'Salmon',
  '#f4a460': 'Sandy Brown',
  '#2e8b57': 'Sea Green',
  '#fff5ee': 'Seashell',
  '#a0522d': 'Sienna',
  '#87ceeb': 'Sky Blue',
  '#6a5acd': 'Slate Blue',
  '#708090': 'Slate Gray',
  '#fffafa': 'Snow',
  '#00ff7f': 'Spring Green',
  '#4682b4': 'Steel Blue',
  '#d2b48c': 'Tan',
  '#d8bfd8': 'Thistle',
  '#ff6347': 'Tomato',
  '#40e0d0': 'Turquoise',
  '#ee82ee': 'Violet',
  '#f5deb3': 'Wheat',
  '#f5f5f5': 'White Smoke',
  '#9acd32': 'Yellow Green',
  '#7fffd4': 'Aquamarine',
  '#f0ffff': 'Azure',
  '#ffe4c4': 'Bisque',
  '#ffebcd': 'Blanched Almond',
  '#8a2be2': 'Blue Violet',
  '#deb887': 'Burlywood',
  '#5f9ea0': 'Cadet Blue',
  '#7fff00': 'Chartreuse',
  '#d2691e': 'Chocolate',
  '#ff7f50': 'Coral',
  '#6495ed': 'Cornflower Blue',
  '#fff8dc': 'Cornsilk',
  '#dc143c': 'Crimson',
  '#00008b': 'Dark Blue',
  '#008b8b': 'Dark Cyan',
  '#b8860b': 'Dark Goldenrod',
  '#a9a9a9': 'Dark Gray',
  '#006400': 'Dark Green',
  '#bdb76b': 'Dark Khaki',
  '#8b008b': 'Dark Magenta',
  '#556b2f': 'Dark Olive Green',
  '#ff8c00': 'Dark Orange',
  '#9932cc': 'Dark Orchid',
  '#8b0000': 'Dark Red',
  '#e9967a': 'Dark Salmon',
  '#8fbc8f': 'Dark Sea Green',
  '#483d8b': 'Dark Slate Blue',
  '#2f4f4f': 'Dark Slate Gray',
  '#00ced1': 'Dark Turquoise',
  '#9400d3': 'Dark Violet',
  '#ff1493': 'Deep Pink',
  '#00bfff': 'Deep Sky Blue',
  '#696969': 'Dim Gray',
  '#1e90ff': 'Dodger Blue',
  '#b22222': 'Firebrick',
  '#fffaf0': 'Floral White',
  '#228b22': 'Forest Green',
  '#dcdcdc': 'Gainsboro',
  '#f8f8ff': 'Ghost White',
  '#ffd700': 'Gold',
  '#daa520': 'Goldenrod',
  '#adff2f': 'Green Yellow',
  '#f0fff0': 'Honeydew',
  '#ff69b4': 'Hot Pink',
  '#cd5c5c': 'Indian Red',
  '#4b0082': 'Indigo',
  '#fffacd': 'Lemon Chiffon',
  '#fafad2': 'Light Goldenrod Yellow',
  '#d3d3d3': 'Light Gray',
  '#ffb6c1': 'Light Pink',
  '#ffa07a': 'Light Salmon',
  '#3498db': 'Bright Blue',
  '#2ecc71': 'Emerald',
  '#e74c3c': 'Alizarin',
  '#9b59b6': 'Amethyst',
  '#1abc9c': 'Turquoise',
  '#f39c12': 'Sun Flower',
  '#e67e22': 'Carrot',
  '#34495e': 'Wet Asphalt',
  '#95a5a6': 'Concrete',
  '#7f8c8d': 'Asbestos',
};

/**
 * HEX色コードから最も近い色名を取得
 * @param {string} hex - HEXカラーコード
 * @returns {string} 色名
 */
export const getColorName = (hex) => {
  const normalizedHex = hex.toLowerCase();

  // 完全一致を探す
  if (COLOR_NAMES[normalizedHex]) {
    return COLOR_NAMES[normalizedHex];
  }

  // 最も近い色を探す
  const hexToRgb = (h) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(h);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null;
  };

  const colorDistance = (c1, c2) => {
    return Math.sqrt(
      Math.pow(c1.r - c2.r, 2) +
      Math.pow(c1.g - c2.g, 2) +
      Math.pow(c1.b - c2.b, 2)
    );
  };

  const targetRgb = hexToRgb(normalizedHex);
  if (!targetRgb) return 'Unknown';

  let closestName = 'Unknown';
  let closestDistance = Infinity;

  for (const [colorHex, name] of Object.entries(COLOR_NAMES)) {
    const rgb = hexToRgb(colorHex);
    if (rgb) {
      const distance = colorDistance(targetRgb, rgb);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestName = name;
      }
    }
  }

  return closestName;
};

/**
 * HEXコードが有効かどうかをチェック
 * @param {string} hex - HEXカラーコード
 * @returns {boolean}
 */
export const isValidHex = (hex) => {
  return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(hex);
};

/**
 * 3桁のHEXを6桁に変換
 * @param {string} hex - HEXカラーコード
 * @returns {string}
 */
export const normalizeHex = (hex) => {
  if (hex.length === 4) {
    return '#' + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3];
  }
  return hex;
};
