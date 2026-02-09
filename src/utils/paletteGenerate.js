import { hexToHsl, hslToHex, normalizeHue } from './colorConvert';

/**
 * 補色（Complementary）を生成する
 * 色相環で正反対の色（H + 180°）
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 2色のHEXコード配列
 */
export const generateComplementary = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  return [
    baseHex,
    hslToHex(normalizeHue(h + 180), s, l),
  ];
};

/**
 * 類似色（Analogous）を生成する
 * 色相環で隣接する色（H - 30°, H, H + 30°）
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 3色のHEXコード配列
 */
export const generateAnalogous = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  return [
    hslToHex(normalizeHue(h - 30), s, l),
    baseHex,
    hslToHex(normalizeHue(h + 30), s, l),
  ];
};

/**
 * トライアド（Triadic）を生成する
 * 色相環で均等に3分割した色（H, H + 120°, H + 240°）
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 3色のHEXコード配列
 */
export const generateTriadic = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  return [
    baseHex,
    hslToHex(normalizeHue(h + 120), s, l),
    hslToHex(normalizeHue(h + 240), s, l),
  ];
};

/**
 * テトラード（Tetradic / Square）を生成する
 * 色相環で均等に4分割した色（H, H + 90°, H + 180°, H + 270°）
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 4色のHEXコード配列
 */
export const generateTetradic = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  return [
    baseHex,
    hslToHex(normalizeHue(h + 90), s, l),
    hslToHex(normalizeHue(h + 180), s, l),
    hslToHex(normalizeHue(h + 270), s, l),
  ];
};

/**
 * スプリット補色（Split Complementary）を生成する
 * 補色の両隣（H, H + 150°, H + 210°）
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 3色のHEXコード配列
 */
export const generateSplitComplementary = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  return [
    baseHex,
    hslToHex(normalizeHue(h + 150), s, l),
    hslToHex(normalizeHue(h + 210), s, l),
  ];
};

/**
 * ダブル補色（Double Complementary / Rectangle）を生成する
 * 2組の補色ペア（H, H + 60°, H + 180°, H + 240°）
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 4色のHEXコード配列
 */
export const generateDoubleComplementary = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  return [
    baseHex,
    hslToHex(normalizeHue(h + 60), s, l),
    hslToHex(normalizeHue(h + 180), s, l),
    hslToHex(normalizeHue(h + 240), s, l),
  ];
};

/**
 * モノクロマティック（Monochromatic）を生成する
 * 同じ色相で明度を変化
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 5色のHEXコード配列
 */
export const generateMonochromatic = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  return [
    hslToHex(h, s, Math.min(95, l + 30)),
    hslToHex(h, s, Math.min(85, l + 15)),
    baseHex,
    hslToHex(h, s, Math.max(15, l - 15)),
    hslToHex(h, s, Math.max(5, l - 30)),
  ];
};

/**
 * シェード（Shades）を生成する
 * 同じ色相・彩度で明度のみ変化（暗くする）
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 5色のHEXコード配列
 */
export const generateShades = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  return [
    baseHex,
    hslToHex(h, s, Math.max(0, l - 15)),
    hslToHex(h, s, Math.max(0, l - 30)),
    hslToHex(h, s, Math.max(0, l - 45)),
    hslToHex(h, s, Math.max(0, l - 60)),
  ];
};

/**
 * ティント（Tints）を生成する
 * 同じ色相・彩度で明度のみ変化（明るくする）
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 5色のHEXコード配列
 */
export const generateTints = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  return [
    baseHex,
    hslToHex(h, s, Math.min(100, l + 15)),
    hslToHex(h, s, Math.min(100, l + 30)),
    hslToHex(h, s, Math.min(100, l + 45)),
    hslToHex(h, s, Math.min(100, l + 60)),
  ];
};

/**
 * トーン（Tones）を生成する
 * 同じ色相・明度で彩度を変化
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 5色のHEXコード配列
 */
export const generateTones = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  return [
    hslToHex(h, Math.min(100, s + 20), l),
    hslToHex(h, Math.min(100, s + 10), l),
    baseHex,
    hslToHex(h, Math.max(0, s - 20), l),
    hslToHex(h, Math.max(0, s - 40), l),
  ];
};

/**
 * ペンタゴン（Pentagon）を生成する
 * 色相環を5等分した色（H, H + 72°, H + 144°, H + 216°, H + 288°）
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 5色のHEXコード配列
 */
export const generatePentagon = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  return [
    baseHex,
    hslToHex(normalizeHue(h + 72), s, l),
    hslToHex(normalizeHue(h + 144), s, l),
    hslToHex(normalizeHue(h + 216), s, l),
    hslToHex(normalizeHue(h + 288), s, l),
  ];
};

/**
 * ヘキサゴン（Hexagon）を生成する
 * 色相環を6等分した色（H, H + 60°, H + 120°, H + 180°, H + 240°, H + 300°）
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 6色のHEXコード配列
 */
export const generateHexagon = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  return [
    baseHex,
    hslToHex(normalizeHue(h + 60), s, l),
    hslToHex(normalizeHue(h + 120), s, l),
    hslToHex(normalizeHue(h + 180), s, l),
    hslToHex(normalizeHue(h + 240), s, l),
    hslToHex(normalizeHue(h + 300), s, l),
  ];
};

/**
 * ウォーム（Warm）を生成する
 * 暖色系のグラデーション（ベース色を中心に暖色方向へ）
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 5色のHEXコード配列
 */
export const generateWarm = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  // 暖色系（赤〜オレンジ〜黄）の範囲: 0-60度
  return [
    hslToHex(0, s, l),      // 赤
    hslToHex(15, s, l),     // 赤オレンジ
    hslToHex(30, s, l),     // オレンジ
    hslToHex(45, s, l),     // 黄オレンジ
    hslToHex(60, s, l),     // 黄
  ];
};

/**
 * クール（Cool）を生成する
 * 寒色系のグラデーション
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 5色のHEXコード配列
 */
export const generateCool = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  // 寒色系（シアン〜青〜紫）の範囲: 180-270度
  return [
    hslToHex(180, s, l),    // シアン
    hslToHex(200, s, l),    // 青緑
    hslToHex(220, s, l),    // 青
    hslToHex(240, s, l),    // 青紫
    hslToHex(260, s, l),    // 紫
  ];
};

/**
 * ニュートラル（Neutral）を生成する
 * ベース色のグレースケール
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 5色のHEXコード配列
 */
export const generateNeutral = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  return [
    hslToHex(h, 5, 90),     // ほぼ白
    hslToHex(h, 5, 70),     // ライトグレー
    hslToHex(h, 5, 50),     // グレー
    hslToHex(h, 5, 30),     // ダークグレー
    hslToHex(h, 5, 10),     // ほぼ黒
  ];
};

/**
 * パステル（Pastel）を生成する
 * 高明度・低彩度のバリエーション
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 5色のHEXコード配列
 */
export const generatePastel = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  return [
    hslToHex(normalizeHue(h - 30), 40, 85),
    hslToHex(normalizeHue(h - 15), 45, 82),
    hslToHex(h, 50, 80),
    hslToHex(normalizeHue(h + 15), 45, 82),
    hslToHex(normalizeHue(h + 30), 40, 85),
  ];
};

/**
 * ビビッド（Vivid）を生成する
 * 高彩度のバリエーション
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 5色のHEXコード配列
 */
export const generateVivid = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  return [
    hslToHex(normalizeHue(h - 30), 100, 50),
    hslToHex(normalizeHue(h - 15), 100, 50),
    hslToHex(h, 100, 50),
    hslToHex(normalizeHue(h + 15), 100, 50),
    hslToHex(normalizeHue(h + 30), 100, 50),
  ];
};

/**
 * ミューテッド（Muted）を生成する
 * 低彩度・中明度のバリエーション
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 5色のHEXコード配列
 */
export const generateMuted = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  return [
    hslToHex(normalizeHue(h - 20), 25, 55),
    hslToHex(normalizeHue(h - 10), 30, 50),
    hslToHex(h, 35, 45),
    hslToHex(normalizeHue(h + 10), 30, 50),
    hslToHex(normalizeHue(h + 20), 25, 55),
  ];
};

/**
 * アース（Earth）を生成する
 * 自然な土系トーン
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 5色のHEXコード配列
 */
export const generateEarth = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  // アーストーン（茶〜ベージュ〜オリーブ）
  return [
    hslToHex(25, 40, 35),   // ダークブラウン
    hslToHex(30, 35, 50),   // ブラウン
    hslToHex(35, 30, 65),   // タン
    hslToHex(45, 25, 75),   // ベージュ
    hslToHex(80, 20, 45),   // オリーブ
  ];
};

/**
 * グラデーション（Gradient）を生成する
 * ベース色から補色への段階的変化
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 5色のHEXコード配列
 */
export const generateGradient = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  return [
    baseHex,
    hslToHex(normalizeHue(h + 45), s, l),
    hslToHex(normalizeHue(h + 90), s, l),
    hslToHex(normalizeHue(h + 135), s, l),
    hslToHex(normalizeHue(h + 180), s, l),
  ];
};

/**
 * マテリアル（Material）を生成する
 * Material Design風の色展開（50〜900相当）
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 9色のHEXコード配列
 */
export const generateMaterial = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  return [
    hslToHex(h, Math.min(100, s + 5), 95),   // 50
    hslToHex(h, Math.min(100, s + 5), 85),   // 100
    hslToHex(h, Math.min(100, s + 10), 75),  // 200
    hslToHex(h, Math.min(100, s + 10), 65),  // 300
    hslToHex(h, s, 55),                       // 400
    hslToHex(h, s, 45),                       // 500 (base)
    hslToHex(h, Math.min(100, s + 5), 38),   // 600
    hslToHex(h, Math.min(100, s + 10), 30),  // 700
    hslToHex(h, Math.min(100, s + 15), 22),  // 800
  ];
};

/**
 * アクセント（Accent）を生成する
 * メイン色+アクセントカラー
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 5色のHEXコード配列
 */
export const generateAccent = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  return [
    hslToHex(h, s, Math.min(95, l + 25)),           // ライト
    hslToHex(h, s, Math.min(85, l + 10)),           // ライトミディアム
    baseHex,                                         // ベース
    hslToHex(normalizeHue(h + 180), 80, 55),        // アクセント（補色）
    hslToHex(normalizeHue(h + 180), 90, 40),        // アクセントダーク
  ];
};

/**
 * クラッシュ（Clash）を生成する
 * あえて衝突する色の組み合わせ
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 4色のHEXコード配列
 */
export const generateClash = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  return [
    baseHex,
    hslToHex(normalizeHue(h + 90), s, l),
    hslToHex(normalizeHue(h + 180), s, l),
    hslToHex(normalizeHue(h + 270), s, l),
  ];
};

/**
 * ファイブトーン（FiveTone）を生成する
 * 5つの調和する色相
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 5色のHEXコード配列
 */
export const generateFiveTone = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  return [
    baseHex,
    hslToHex(normalizeHue(h + 115), s * 0.8, l),
    hslToHex(normalizeHue(h + 155), s * 0.9, l * 1.1),
    hslToHex(normalizeHue(h + 205), s * 0.85, l * 0.95),
    hslToHex(normalizeHue(h + 245), s * 0.75, l * 1.05),
  ];
};

/**
 * ロマンチック（Romantic）を生成する
 * ピンク〜紫の柔らかい色
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 5色のHEXコード配列
 */
export const generateRomantic = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  return [
    hslToHex(330, 60, 85),  // ライトピンク
    hslToHex(340, 55, 75),  // ピンク
    hslToHex(350, 50, 70),  // ローズ
    hslToHex(280, 45, 75),  // ラベンダー
    hslToHex(300, 40, 80),  // ライトパープル
  ];
};

/**
 * ネイチャー（Nature）を生成する
 * 自然の緑系
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 5色のHEXコード配列
 */
export const generateNature = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  return [
    hslToHex(85, 50, 75),   // ライトグリーン
    hslToHex(100, 45, 55),  // グリーン
    hslToHex(120, 40, 40),  // フォレスト
    hslToHex(140, 35, 50),  // ティール
    hslToHex(160, 30, 60),  // シーグリーン
  ];
};

/**
 * オーシャン（Ocean）を生成する
 * 海の青〜ターコイズ
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 5色のHEXコード配列
 */
export const generateOcean = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  return [
    hslToHex(175, 60, 75),  // アクア
    hslToHex(185, 55, 60),  // ターコイズ
    hslToHex(195, 65, 50),  // オーシャンブルー
    hslToHex(210, 70, 45),  // ディープブルー
    hslToHex(220, 60, 35),  // ネイビー
  ];
};

/**
 * サンセット（Sunset）を生成する
 * 夕焼けの暖色グラデーション
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 5色のHEXコード配列
 */
export const generateSunset = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  return [
    hslToHex(45, 90, 70),   // ゴールド
    hslToHex(30, 85, 60),   // オレンジ
    hslToHex(15, 80, 55),   // コーラル
    hslToHex(0, 75, 50),    // レッド
    hslToHex(330, 60, 45),  // マゼンタ
  ];
};

/**
 * フォレスト（Forest）を生成する
 * 深い森の緑系
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 5色のHEXコード配列
 */
export const generateForest = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  return [
    hslToHex(90, 30, 25),   // ダークモス
    hslToHex(100, 35, 35),  // フォレストグリーン
    hslToHex(110, 40, 45),  // パイン
    hslToHex(120, 35, 55),  // セージ
    hslToHex(130, 25, 65),  // ミスト
  ];
};

/**
 * オータム（Autumn）を生成する
 * 秋の紅葉色
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 5色のHEXコード配列
 */
export const generateAutumn = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  return [
    hslToHex(45, 70, 50),   // マスタード
    hslToHex(30, 75, 45),   // バーントオレンジ
    hslToHex(15, 70, 40),   // ラスト
    hslToHex(0, 65, 35),    // バーガンディ
    hslToHex(25, 50, 30),   // チョコレート
  ];
};

/**
 * セマンティック（Semantic）を生成する
 * 成功/警告/エラー/情報
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 5色のHEXコード配列
 */
export const generateSemantic = (baseHex) => {
  return [
    '#22c55e',  // 成功（緑）
    '#eab308',  // 警告（黄）
    '#ef4444',  // エラー（赤）
    '#3b82f6',  // 情報（青）
    '#8b5cf6',  // その他（紫）
  ];
};

/**
 * ハイコントラスト（HighContrast）を生成する
 * 高コントラストペア
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 5色のHEXコード配列
 */
export const generateHighContrast = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  return [
    hslToHex(h, s, 95),                      // 非常に明るい
    hslToHex(h, s, 75),                      // 明るい
    baseHex,                                  // ベース
    hslToHex(h, s, 25),                      // 暗い
    hslToHex(h, s, 5),                       // 非常に暗い
  ];
};

/**
 * ローコントラスト（LowContrast）を生成する
 * 低コントラストペア
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 5色のHEXコード配列
 */
export const generateLowContrast = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  return [
    hslToHex(h, s, Math.min(100, l + 10)),
    hslToHex(h, s, Math.min(100, l + 5)),
    baseHex,
    hslToHex(h, s, Math.max(0, l - 5)),
    hslToHex(h, s, Math.max(0, l - 10)),
  ];
};

/**
 * ネオン（Neon）を生成する
 * ネオンカラー
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 5色のHEXコード配列
 */
export const generateNeon = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  return [
    hslToHex(320, 100, 60),  // ネオンピンク
    hslToHex(280, 100, 65),  // ネオンパープル
    hslToHex(180, 100, 50),  // ネオンシアン
    hslToHex(120, 100, 55),  // ネオングリーン
    hslToHex(60, 100, 55),   // ネオンイエロー
  ];
};

/**
 * レトロ（Retro）を生成する
 * 70年代風の色合い
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 5色のHEXコード配列
 */
export const generateRetro = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  return [
    hslToHex(35, 70, 60),    // マスタード
    hslToHex(15, 65, 50),    // バーントオレンジ
    hslToHex(350, 55, 45),   // レトロレッド
    hslToHex(160, 40, 40),   // アボカド
    hslToHex(25, 45, 35),    // ブラウン
  ];
};

/**
 * モダン（Modern）を生成する
 * モダンでシンプルな配色
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 5色のHEXコード配列
 */
export const generateModern = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  return [
    hslToHex(0, 0, 98),      // オフホワイト
    hslToHex(0, 0, 50),      // グレー
    hslToHex(0, 0, 15),      // チャコール
    hslToHex(h, 70, 55),     // アクセント
    hslToHex(normalizeHue(h + 180), 60, 50),  // 補色アクセント
  ];
};

/**
 * ジュエル（Jewel）を生成する
 * 宝石のような深い色
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {string[]} 5色のHEXコード配列
 */
export const generateJewel = (baseHex) => {
  const { h, s, l } = hexToHsl(baseHex);
  return [
    hslToHex(350, 75, 40),   // ルビー
    hslToHex(145, 70, 35),   // エメラルド
    hslToHex(220, 80, 40),   // サファイア
    hslToHex(280, 65, 45),   // アメジスト
    hslToHex(45, 85, 45),    // トパーズ
  ];
};

/**
 * すべての配色パターンを一括生成する
 * @param {string} baseHex - ベースカラーのHEXコード
 * @returns {Object} 各パターンのカラー配列
 */
export const generateAllPalettes = (baseHex) => {
  return {
    // 色相系
    complementary: generateComplementary(baseHex),
    analogous: generateAnalogous(baseHex),
    triadic: generateTriadic(baseHex),
    tetradic: generateTetradic(baseHex),
    splitComplementary: generateSplitComplementary(baseHex),
    doubleComplementary: generateDoubleComplementary(baseHex),
    pentagon: generatePentagon(baseHex),
    hexagon: generateHexagon(baseHex),
    clash: generateClash(baseHex),
    fiveTone: generateFiveTone(baseHex),
    // 明度・彩度系
    monochromatic: generateMonochromatic(baseHex),
    shades: generateShades(baseHex),
    tints: generateTints(baseHex),
    tones: generateTones(baseHex),
    highContrast: generateHighContrast(baseHex),
    lowContrast: generateLowContrast(baseHex),
    // 調和系
    warm: generateWarm(baseHex),
    cool: generateCool(baseHex),
    neutral: generateNeutral(baseHex),
    // トーン系
    pastel: generatePastel(baseHex),
    vivid: generateVivid(baseHex),
    muted: generateMuted(baseHex),
    earth: generateEarth(baseHex),
    // テーマ系
    romantic: generateRomantic(baseHex),
    nature: generateNature(baseHex),
    ocean: generateOcean(baseHex),
    sunset: generateSunset(baseHex),
    forest: generateForest(baseHex),
    autumn: generateAutumn(baseHex),
    // スタイル系
    neon: generateNeon(baseHex),
    retro: generateRetro(baseHex),
    modern: generateModern(baseHex),
    jewel: generateJewel(baseHex),
    // 実用系
    gradient: generateGradient(baseHex),
    material: generateMaterial(baseHex),
    accent: generateAccent(baseHex),
    semantic: generateSemantic(baseHex),
  };
};
