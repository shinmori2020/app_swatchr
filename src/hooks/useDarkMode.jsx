import { useState, useEffect, createContext, useContext } from 'react';

/**
 * Dark Mode Context
 */
const DarkModeContext = createContext(null);

/**
 * ダークモード状態を管理するカスタムフック
 */
export const useDarkModeState = () => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // localStorageから初期値を取得
    const saved = localStorage.getItem('swatchr-dark-mode');
    if (saved !== null) {
      return JSON.parse(saved);
    }
    // システム設定を確認
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    // localStorageに保存
    localStorage.setItem('swatchr-dark-mode', JSON.stringify(isDarkMode));

    // bodyにクラスを付与
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  return { isDarkMode, toggleDarkMode };
};

/**
 * DarkModeProvider コンポーネント
 */
export const DarkModeProvider = ({ children }) => {
  const darkModeState = useDarkModeState();

  return (
    <DarkModeContext.Provider value={darkModeState}>
      {children}
    </DarkModeContext.Provider>
  );
};

/**
 * DarkMode Context を使用するフック
 */
export const useDarkMode = () => {
  const context = useContext(DarkModeContext);
  if (!context) {
    throw new Error('useDarkMode must be used within a DarkModeProvider');
  }
  return context;
};
