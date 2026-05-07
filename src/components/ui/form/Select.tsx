/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import Label from "./Label";

interface Option {
  value: any;
  label: string;
}

interface SelectProps {
  options: Option[];
  placeholder?: string;
  onChange?: (value: any) => void;
  className?: string;
  defaultValue?: any;
  value?: any;
  label?: string;
  id?: string;
  name?: string;
  shortcutKey?: string;
  scope?: "global" | "table" | "form" | "modal" | "sidebar";
  disabled?: boolean;
}

import { useKeyboard } from "../../../hooks/useKeybord";
import ShortcutHint from "../../common/ShortcutHint";
import React, { useMemo, useRef, useEffect } from "react";

const Select: React.FC<SelectProps> = ({
  options,
  placeholder = "Select an option",
  onChange,
  className = "",
  defaultValue = "",
  value,
  label,
  id,
  name,
  shortcutKey,
  scope,
  disabled = false,
}) => {
  const selectRef = useRef<HTMLSelectElement>(null);

  const selectShortcuts = useMemo(() => {
    if (!shortcutKey) return {};
    return {
      [`focus-select-${shortcutKey}`]: {
        key: shortcutKey,
        mod: true,
        alt: true,
        scope: scope || ("global" as const),
        description: `Enfocar ${label || placeholder || "selector"}`,
        handler: () => {
          selectRef.current?.focus();
        },
      },
    };
  }, [shortcutKey, label, placeholder, scope]);

  useKeyboard({
    shortcuts: selectShortcuts,
  });

  // Manage the selected value
  const [selectedValue, setSelectedValue] = useState<any>(value ?? defaultValue);

  // Sync state if prop changes
  useEffect(() => {
    if (value !== undefined) {
      setSelectedValue(value);
    }
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const stringValue = e.target.value;
    
    // Buscamos la opción original para recuperar su tipo (boolean, number, etc)
    const selectedOption = options.find(opt => String(opt.value) === stringValue);
    const finalValue = selectedOption ? selectedOption.value : stringValue;

    setSelectedValue(finalValue);
    if (onChange) onChange(finalValue);
  };

  return (
    <div className="w-full">
      {label && (
        <div className="flex items-center gap-2 mb-1.5">
          <Label className="!mb-0">{label}</Label>
          {shortcutKey && (
            <ShortcutHint shortcutKey={shortcutKey} scope={scope || "global"} className="!static !pl-1.5 !m-0" />
          )}
        </div>
      )}
      <div className="relative">
        <select
          ref={selectRef}
          id={id}
          name={name}
          disabled={disabled}
          className={`h-11 w-full appearance-none rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 pr-11 text-sm shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800 ${
            disabled
              ? "opacity-50 cursor-not-allowed bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400"
              : selectedValue
              ? "text-gray-800 dark:text-white/90"
              : "text-gray-400 dark:text-gray-400"
          } ${className}`}
          value={selectedValue}
          onChange={handleChange}
        >
          {/* Placeholder option */}
          <option
            value=""
            disabled
            className="text-gray-700 dark:bg-gray-900 dark:text-gray-400"
          >
            {placeholder}
          </option>
          {/* Map over options */}
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              className="text-gray-700 dark:bg-gray-900 dark:text-gray-400"
            >
              {option.label}
            </option>
          ))}
        </select>

        <span className="absolute -translate-y-1/2 right-4 top-1/2">
          <svg
            className="fill-gray-500 dark:fill-gray-400"
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M3.32293 6.38393C3.52865 6.13706 3.88517 6.10174 4.13204 6.30746L9 10.3641L13.868 6.30746C14.1148 6.10174 14.4713 6.13706 14.6771 6.38393C14.8828 6.6308 14.8475 6.98732 14.6006 7.19304L9.36634 11.5549C9.15582 11.7299 8.84418 11.7299 8.63366 11.5549L3.39937 7.19304C3.1525 6.98732 3.11719 6.6308 3.32293 6.38393Z"
              fill=""
            />
          </svg>
        </span>
      </div>
    </div>
  );
};


export default Select;
