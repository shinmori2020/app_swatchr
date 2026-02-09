import { ToastProvider, useToast } from '../../hooks/useToast.jsx';
import Toast from '../ui/Toast';

/**
 * Toast表示を含む内部レイアウト
 */
const LayoutContent = ({ children }) => {
  const { toast } = useToast();

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-4xl">
        {children}
      </div>
      <Toast isVisible={toast.isVisible} message={toast.message} />
    </div>
  );
};

/**
 * アプリケーション全体のレイアウトコンポーネント
 * ToastProviderを含む
 * @param {{ children: React.ReactNode }} props
 */
const AppLayout = ({ children }) => {
  return (
    <ToastProvider>
      <LayoutContent>{children}</LayoutContent>
    </ToastProvider>
  );
};

export default AppLayout;
