import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY_FAVORITES = 'swatchr_favorites';
const STORAGE_KEY_HISTORY = 'swatchr_history';
const MAX_HISTORY = 20;

/**
 * パレットの保存と履歴管理用カスタムフック
 */
export const usePaletteStorage = () => {
  const [favorites, setFavorites] = useState([]);
  const [history, setHistory] = useState([]);

  // 初期化：localStorageから読み込み
  useEffect(() => {
    try {
      const savedFavorites = localStorage.getItem(STORAGE_KEY_FAVORITES);
      const savedHistory = localStorage.getItem(STORAGE_KEY_HISTORY);

      if (savedFavorites) {
        setFavorites(JSON.parse(savedFavorites));
      }
      if (savedHistory) {
        setHistory(JSON.parse(savedHistory));
      }
    } catch (error) {
      console.error('Failed to load from localStorage:', error);
    }
  }, []);

  // お気に入りに追加
  const addToFavorites = useCallback((palette) => {
    setFavorites((prev) => {
      // 重複チェック
      const exists = prev.some(
        (p) => p.baseColor === palette.baseColor && p.pattern === palette.pattern
      );
      if (exists) return prev;

      const newFavorites = [
        {
          ...palette,
          id: Date.now(),
          createdAt: new Date().toISOString(),
        },
        ...prev,
      ];

      localStorage.setItem(STORAGE_KEY_FAVORITES, JSON.stringify(newFavorites));
      return newFavorites;
    });
  }, []);

  // お気に入りから削除
  const removeFromFavorites = useCallback((id) => {
    setFavorites((prev) => {
      const newFavorites = prev.filter((p) => p.id !== id);
      localStorage.setItem(STORAGE_KEY_FAVORITES, JSON.stringify(newFavorites));
      return newFavorites;
    });
  }, []);

  // 履歴に追加
  const addToHistory = useCallback((baseColor) => {
    setHistory((prev) => {
      // 同じ色が最新にある場合はスキップ
      if (prev[0] === baseColor) return prev;

      // 重複を除去して先頭に追加
      const filtered = prev.filter((c) => c !== baseColor);
      const newHistory = [baseColor, ...filtered].slice(0, MAX_HISTORY);

      localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(newHistory));
      return newHistory;
    });
  }, []);

  // 履歴をクリア
  const clearHistory = useCallback(() => {
    setHistory([]);
    localStorage.removeItem(STORAGE_KEY_HISTORY);
  }, []);

  // お気に入りをすべてクリア
  const clearFavorites = useCallback(() => {
    setFavorites([]);
    localStorage.removeItem(STORAGE_KEY_FAVORITES);
  }, []);

  // お気に入りかどうかチェック
  const isFavorite = useCallback(
    (baseColor, pattern) => {
      return favorites.some(
        (p) => p.baseColor === baseColor && p.pattern === pattern
      );
    },
    [favorites]
  );

  return {
    favorites,
    history,
    addToFavorites,
    removeFromFavorites,
    addToHistory,
    clearHistory,
    clearFavorites,
    isFavorite,
  };
};
