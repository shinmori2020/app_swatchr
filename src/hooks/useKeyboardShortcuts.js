import { useEffect, useCallback } from 'react';

/**
 * キーボードショートカット用カスタムフック
 * @param {Object} shortcuts - キーと関数のマッピング
 */
export const useKeyboardShortcuts = (shortcuts) => {
  const handleKeyDown = useCallback(
    (event) => {
      // 入力フィールドにフォーカスがある場合は無視
      const activeElement = document.activeElement;
      const isInputFocused =
        activeElement?.tagName === 'INPUT' ||
        activeElement?.tagName === 'TEXTAREA' ||
        activeElement?.isContentEditable;

      if (isInputFocused) return;

      const key = event.key.toLowerCase();
      const ctrl = event.ctrlKey || event.metaKey;
      const shift = event.shiftKey;

      // ショートカットキーをチェック
      for (const [shortcut, handler] of Object.entries(shortcuts)) {
        const parts = shortcut.toLowerCase().split('+');
        const targetKey = parts[parts.length - 1];
        const needsCtrl = parts.includes('ctrl') || parts.includes('cmd');
        const needsShift = parts.includes('shift');

        if (
          key === targetKey &&
          ctrl === needsCtrl &&
          shift === needsShift
        ) {
          event.preventDefault();
          handler();
          return;
        }
      }
    },
    [shortcuts]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
};

/**
 * ショートカットの説明リスト
 */
export const SHORTCUT_DESCRIPTIONS = [
  { key: 'R', description: 'ランダムカラー' },
  { key: 'D', description: 'ダークモード切替' },
  { key: 'S', description: '設定パネル' },
  { key: 'F', description: 'お気に入りに追加' },
  { key: 'E', description: 'すべて表示/折りたたむ' },
  { key: '1-7', description: 'カテゴリ切替' },
  { key: 'Ctrl+C', description: 'パレットをコピー' },
];
