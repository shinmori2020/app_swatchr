/**
 * 画像から主要な色を抽出するユーティリティ
 */

/**
 * 画像ファイルから主要な色を抽出
 * @param {File} file - 画像ファイル
 * @param {number} colorCount - 抽出する色の数（デフォルト: 5）
 * @returns {Promise<string[]>} HEXカラーコードの配列
 */
export const extractColorsFromImage = (file, colorCount = 5) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        try {
          const colors = getColorsFromImage(img, colorCount);
          resolve(colors);
        } catch (error) {
          console.error('Color extraction error:', error);
          reject(error);
        }
      };
      img.onerror = () => reject(new Error('画像の読み込みに失敗しました'));
      img.src = e.target.result;
    };

    reader.onerror = () => reject(new Error('ファイルの読み込みに失敗しました'));
    reader.readAsDataURL(file);
  });
};

/**
 * Image要素から主要な色を取得（K-means風アルゴリズム）
 * @param {HTMLImageElement} img - 画像要素
 * @param {number} colorCount - 抽出する色の数
 * @returns {string[]} HEXカラーコードの配列
 */
const getColorsFromImage = (img, colorCount) => {
  // キャンバスを作成
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  // 処理を軽くするためリサイズ（ただし大きめに）
  const maxSize = 150;
  const scale = Math.min(maxSize / img.width, maxSize / img.height, 1);
  canvas.width = Math.max(1, Math.floor(img.width * scale));
  canvas.height = Math.max(1, Math.floor(img.height * scale));

  // 画像を描画
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  // ピクセルデータを取得
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const pixels = imageData.data;

  // すべてのピクセルを収集（透明でないもの）
  const pixelColors = [];
  for (let i = 0; i < pixels.length; i += 4) {
    const r = pixels[i];
    const g = pixels[i + 1];
    const b = pixels[i + 2];
    const a = pixels[i + 3];

    // 透明なピクセルは無視
    if (a < 128) continue;

    // 白や黒に近い色を除外（オプション）
    const brightness = (r + g + b) / 3;
    if (brightness > 245 || brightness < 10) continue;

    pixelColors.push({ r, g, b });
  }

  if (pixelColors.length === 0) {
    return ['#808080']; // グレーをデフォルトで返す
  }

  // 色をカウント（より細かい量子化: 16段階）
  const colorMap = new Map();
  const quantize = (value) => Math.round(value / 16) * 16;

  for (const { r, g, b } of pixelColors) {
    const qr = quantize(r);
    const qg = quantize(g);
    const qb = quantize(b);
    const key = `${qr},${qg},${qb}`;

    if (!colorMap.has(key)) {
      colorMap.set(key, { count: 0, sumR: 0, sumG: 0, sumB: 0 });
    }
    const data = colorMap.get(key);
    data.count++;
    data.sumR += r;
    data.sumG += g;
    data.sumB += b;
  }

  // 出現頻度でソートし、平均色を計算
  const sortedColors = Array.from(colorMap.entries())
    .map(([key, data]) => ({
      key,
      count: data.count,
      r: Math.round(data.sumR / data.count),
      g: Math.round(data.sumG / data.count),
      b: Math.round(data.sumB / data.count),
    }))
    .sort((a, b) => b.count - a.count);

  // 類似色を除外しながら選択
  const selectedColors = [];
  const colorDistance = (c1, c2) => {
    return Math.sqrt(
      Math.pow(c1.r - c2.r, 2) +
      Math.pow(c1.g - c2.g, 2) +
      Math.pow(c1.b - c2.b, 2)
    );
  };

  // 彩度を計算（鮮やかな色を優先）
  const getSaturation = (r, g, b) => {
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    if (max === 0) return 0;
    return (max - min) / max;
  };

  // 彩度でボーナスを与えてソート
  const scoredColors = sortedColors.map((c) => ({
    ...c,
    score: c.count * (1 + getSaturation(c.r, c.g, c.b) * 0.5),
  })).sort((a, b) => b.score - a.score);

  for (const color of scoredColors) {
    const isSimilar = selectedColors.some(
      (selected) => colorDistance(color, selected) < 50
    );

    if (!isSimilar) {
      selectedColors.push(color);
      if (selectedColors.length >= colorCount) break;
    }
  }

  // 最低1色は返す
  if (selectedColors.length === 0 && sortedColors.length > 0) {
    selectedColors.push(sortedColors[0]);
  }

  // RGB値をHEXに変換
  return selectedColors.map((color) => {
    return '#' + [color.r, color.g, color.b]
      .map((c) => Math.min(255, Math.max(0, c)).toString(16).padStart(2, '0'))
      .join('');
  });
};

/**
 * 画像から最も支配的な色を1つ抽出
 * @param {File} file - 画像ファイル
 * @returns {Promise<string>} HEXカラーコード
 */
export const extractDominantColor = async (file) => {
  const colors = await extractColorsFromImage(file, 1);
  return colors[0] || '#808080';
};
