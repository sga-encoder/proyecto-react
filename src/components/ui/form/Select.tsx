import { useState } from "react";
import Label from "./Label";

interface Option {
  value: string;
  label: string;
}

interface SelectProps {
  options: Option[];
  placeholder?: string;
  onChange?: (value: string) => void;
  className?: string;
  defaultValue?: string;
  label?: string;
}

const Select: React.FC<SelectProps> = ({
  options,
  placeholder = "Select an option",
  onChange,
  className = "",
  defaultValue = "",
  label,
}) => {
  // Manage the selected value
  const [selectedValue, setSelectedValue] = useState<string>(defaultValue);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setSelectedValue(value);
    if (onChange) onChange(value); // Trigger parent handler
  };

  return (
    <div className="w-full">
      {label && <Label>{label}</Label>}
      <div className="relative">
        <select
          className={`h-11 w-full appearance-none rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 pr-11 text-sm shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800 ${
            selectedValue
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
