import { useState, useEffect } from 'react';

/**
 * ランダムなHEXカラーを生成
 * @returns {string} HEXカラーコード
 */
const generateRandomColor = () => {
  const hex = Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0');
  return `#${hex}`;
};

/**
 * カラーピッカー＆HEX入力コンポーネント
 * @param {{ value: string, onChange: (color: string) => void }} props
 */
const ColorPicker = ({ value, onChange }) => {
  const [inputValue, setInputValue] = useState(value);
  const [isValid, setIsValid] = useState(true);

  useEffect(() => {
    setInputValue(value);
  }, [value]);

  const validateHex = (hex) => {
    return /^#[0-9a-fA-F]{6}$/.test(hex);
  };

  const handleInputChange = (e) => {
    let newValue = e.target.value;

    // # を自動付与
    if (newValue && !newValue.startsWith('#')) {
      newValue = '#' + newValue;
    }

    setInputValue(newValue);

    if (validateHex(newValue)) {
      setIsValid(true);
      onChange(newValue.toLowerCase());
    } else {
      setIsValid(false);
    }
  };

  const handleColorPickerChange = (e) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    setIsValid(true);
    onChange(newValue);
  };

  const handleRandomColor = () => {
    const randomColor = generateRandomColor();
    setInputValue(randomColor);
    setIsValid(true);
    onChange(randomColor);
  };

  const inputClass = `
    w-full rounded-lg border px-3 py-2.5 text-sm text-gray-800 uppercase outline-none transition-colors
    font-mono tracking-wider
    ${isValid
      ? 'border-gray-200 focus:border-gray-400 focus:ring-1 focus:ring-gray-300'
      : 'border-red-300 focus:border-red-400 focus:ring-1 focus:ring-red-200'
    }
  `;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
      <h2 className="mb-4 text-base font-medium text-gray-800">ベースカラー</h2>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        {/* Color Preview & Picker */}
        <div className="relative">
          <input
            type="color"
            value={value}
            onChange={handleColorPickerChange}
            className="h-20 w-full cursor-pointer rounded-lg border border-gray-200 sm:h-24 sm:w-28"
          />
        </div>

        {/* HEX Input */}
        <div className="flex-1 sm:max-w-48">
          <label className="mb-1.5 block text-xs text-gray-500">
            HEXコード
          </label>
          <input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            placeholder="#000000"
            maxLength={7}
            className={inputClass}
          />
          {!isValid && (
            <p className="mt-1.5 text-xs text-red-500">
              無効なHEX形式です
            </p>
          )}
        </div>

        {/* Random Button */}
        <div className="sm:pt-6">
          <button
            type="button"
            onClick={handleRandomColor}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-600 transition-colors hover:bg-gray-50 sm:w-auto"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            ランダム
          </button>
        </div>
      </div>
    </div>
  );
};

export default ColorPicker;
