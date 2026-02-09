/**
 * コピーボタンコンポーネント
 * @param {{ text: string, isCopied: boolean, onCopy: (text: string) => void }} props
 */
const CopyButton = ({ text, isCopied, onCopy }) => {
  const handleClick = () => {
    onCopy(text);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="rounded px-2 py-1 text-xs text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700"
    >
      {isCopied ? (
        <span className="text-green-600">Copied!</span>
      ) : (
        'Copy'
      )}
    </button>
  );
};

export default CopyButton;
