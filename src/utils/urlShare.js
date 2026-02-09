/**
 * URL共有用ユーティリティ
 */

/**
 * 現在の状態をURLパラメータにエンコード
 * @param {Object} state - 共有する状態
 * @returns {string} URLパラメータ文字列
 */
export const encodeStateToUrl = (state) => {
  const params = new URLSearchParams();

  if (state.baseColor) {
    params.set('color', state.baseColor.replace('#', ''));
  }
  if (state.pattern) {
    params.set('pattern', state.pattern);
  }

  return params.toString();
};

/**
 * URLパラメータから状態をデコード
 * @returns {Object|null} デコードされた状態
 */
export const decodeStateFromUrl = () => {
  const params = new URLSearchParams(window.location.search);

  const color = params.get('color');
  const pattern = params.get('pattern');

  if (!color && !pattern) return null;

  return {
    baseColor: color ? `#${color}` : null,
    pattern: pattern || null,
  };
};

/**
 * 共有用URLを生成
 * @param {Object} state - 共有する状態
 * @returns {string} 完全なURL
 */
export const generateShareUrl = (state) => {
  const params = encodeStateToUrl(state);
  const baseUrl = window.location.origin + window.location.pathname;
  return params ? `${baseUrl}?${params}` : baseUrl;
};

/**
 * URLをクリップボードにコピー
 * @param {string} url - コピーするURL
 * @returns {Promise<boolean>} 成功したかどうか
 */
export const copyUrlToClipboard = async (url) => {
  try {
    await navigator.clipboard.writeText(url);
    return true;
  } catch (error) {
    console.error('Failed to copy URL:', error);
    return false;
  }
};

/**
 * URLパラメータをクリア（履歴を残さない）
 */
export const clearUrlParams = () => {
  const baseUrl = window.location.origin + window.location.pathname;
  window.history.replaceState({}, '', baseUrl);
};
