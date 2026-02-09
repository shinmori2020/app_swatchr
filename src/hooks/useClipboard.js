import { useState, useCallback } from 'react';

/**
 * クリップボードにテキストをコピーするカスタムフック
 * @param {number} resetDelay - コピー状態をリセットするまでの時間（ミリ秒）
 * @returns {{ isCopied: boolean, copyToClipboard: (text: string) => Promise<void> }}
 */
export const useClipboard = (resetDelay = 1500) => {
  const [isCopied, setIsCopied] = useState(false);

  const copyToClipboard = useCallback(async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);

      setTimeout(() => {
        setIsCopied(false);
      }, resetDelay);
    } catch (err) {
      console.error('Failed to copy:', err);
      setIsCopied(false);
    }
  }, [resetDelay]);

  return { isCopied, copyToClipboard };
};
