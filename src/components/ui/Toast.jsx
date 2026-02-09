/**
 * コピー成功時のトースト通知コンポーネント
 * @param {{ isVisible: boolean, message?: string }} props
 */
const Toast = ({ isVisible, message = 'Copied!' }) => {
  const baseClass = `
    fixed bottom-6 left-1/2 -translate-x-1/2
    rounded-lg bg-gray-800 px-4 py-2.5
    text-sm font-medium text-white shadow-lg
    transition-all duration-300
    dark:bg-gray-200 dark:text-gray-800
  `;

  const visibilityClass = isVisible
    ? 'opacity-100 translate-y-0'
    : 'opacity-0 translate-y-2 pointer-events-none';

  return (
    <div className={`${baseClass} ${visibilityClass}`}>
      {message}
    </div>
  );
};

export default Toast;
