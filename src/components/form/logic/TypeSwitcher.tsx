import React from "react";

interface Option {
  label: string;
  value: string;
  shortcutKey?: string;
}

import ShortcutHint from "../../common/ShortcutHint";

interface TypeSwitcherProps {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  label?: string;
  error?: string;
}

const TypeSwitcher: React.FC<TypeSwitcherProps> = ({
  options,
  value,
  onChange,
  label,
  error,
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
          {label}
        </label>
      )}
      <div className="flex gap-2 p-1 bg-gray-100 dark:bg-white/[0.05] rounded-xl">
        {options.map((option) => {
          const isActive = value === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium transition-all rounded-lg ${
                isActive
                  ? "bg-white text-brand-500 shadow-sm dark:bg-gray-800 dark:text-brand-400 border border-brand-100 dark:border-brand-500/20"
                  : "text-gray-500 hover:text-gray-700 hover:bg-white/50 dark:text-gray-400 dark:hover:text-gray-300"
              }`}
            >
              {option.label}
              {option.shortcutKey && (
                <ShortcutHint shortcutKey={option.shortcutKey} scope="form" className="!static !pl-1.5 !m-0" />
              )}
            </button>
          );
        })}
      </div>
      {error && <p className="mt-1.5 text-xs text-error-500">{error}</p>}
    </div>
  );
};

export default TypeSwitcher;
