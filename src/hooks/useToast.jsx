import { useState, useCallback, createContext, useContext } from 'react';

/**
 * Toast Context
 */
const ToastContext = createContext(null);

/**
 * Toast状態を管理するカスタムフック
 * @param {number} duration - トースト表示時間（ミリ秒）
 */
export const useToastState = (duration = 1500) => {
  const [toast, setToast] = useState({ isVisible: false, message: '' });

  const showToast = useCallback((message = 'Copied!') => {
    setToast({ isVisible: true, message });

    setTimeout(() => {
      setToast({ isVisible: false, message: '' });
    }, duration);
  }, [duration]);

  return { toast, showToast };
};

/**
 * ToastProvider コンポーネント
 */
export const ToastProvider = ({ children }) => {
  const { toast, showToast } = useToastState();

  return (
    <ToastContext.Provider value={{ toast, showToast }}>
      {children}
    </ToastContext.Provider>
  );
};

/**
 * Toast Context を使用するフック
 */
export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};
