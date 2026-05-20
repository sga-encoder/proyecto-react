/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useEffect, useRef, useMemo } from "react";
import Label from "./Label";
import { SelectProps, SelectOption } from "../../../models/Components/ui/form/Select";
import { useKeyboard } from "../../../hooks/useKeyboard";
import ShortcutHint from "../../common/ShortcutHint";
import Box from "../layout/Box";
import Surface from "../layout/Surface";
import { cn } from "../utils/propMapper";

// Helper to map custom user colors (e.g., color-black, color-rojo, gray) to design system classes
const mapColorClass = (color?: string, defaultClass = "") => {
  if (!color) return defaultClass;
  const c = color.trim().toLowerCase();
  if (c === "color-black" || c === "black") return "text-gray-950 dark:text-white font-semibold";
  if (c === "color-rojo" || c === "rojo" || c === "red") return "text-error-600 dark:text-error-400 font-semibold";
  if (c === "gray" || c === "gris") return "text-gray-500 dark:text-gray-400";
  if (c.startsWith("text-")) return color;
  return color;
};

// Custom Option Component
export const OptionItem: React.FC<{ option: SelectOption }> = ({ option }) => {
  if (option.variant) {
    const { text, textColor, num, numColor, smallText, smallTextColor } = option.variant;
    return (
      <div className="flex flex-col w-full text-left py-0.5">
        <div className="flex items-center justify-between gap-3 w-full">
          <span className={cn("text-sm font-medium transition-colors", mapColorClass(textColor, "text-gray-800 dark:text-white/90"))}>
            {text || option.label}
          </span>
          {num !== undefined && (
            <span className={cn("text-xs font-semibold px-2 py-0.5 rounded-md bg-gray-100 dark:bg-white/10 shrink-0", mapColorClass(numColor, "text-gray-500 dark:text-gray-400"))}>
              {num}
            </span>
          )}
        </div>
        {smallText && (
          <span className={cn("text-xs mt-0.5 text-left font-normal transition-colors", mapColorClass(smallTextColor, "text-gray-400 dark:text-gray-500"))}>
            {smallText}
          </span>
        )}
      </div>
    );
  }
  return (
    <span className="text-sm font-normal text-gray-800 dark:text-white/90 text-left">
      {option.label}
    </span>
  );
};

const Select: React.FC<SelectProps> = ({
  options,
  placeholder = "Select an option",
  onChange,
  className = "",
  defaultValue = "",
  value,
  label,
  id,
   shortcutKey,
  scope,
  disabled = false,
}) => {
  const [selectedValue, setSelectedValue] = useState<any>(value ?? defaultValue);
  const [isOpen, setIsOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  // Sync state if prop changes
  useEffect(() => {
    if (value !== undefined) {
      setSelectedValue(value);
    }
  }, [value]);

  // Click outside to close
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }
  }, [isOpen]);

  // Sync focused index with selected value when dropdown opens
  useEffect(() => {
    if (isOpen) {
      const idx = options.findIndex((opt) => String(opt.value) === String(selectedValue));
      setFocusedIndex(idx >= 0 ? idx : 0);
    } else {
      setFocusedIndex(-1);
    }
  }, [isOpen, options, selectedValue]);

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
          triggerRef.current?.focus();
          setIsOpen(true);
        },
      },
    };
  }, [shortcutKey, label, placeholder, scope]);

  useKeyboard({
    shortcuts: selectShortcuts,
  });

  const handleSelect = (optionValue: any) => {
    setSelectedValue(optionValue);
    setIsOpen(false);
    if (onChange) onChange(optionValue);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;

    switch (e.key) {
      case "Enter":
      case " ":
        e.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
        } else if (focusedIndex >= 0 && options[focusedIndex]) {
          handleSelect(options[focusedIndex].value);
        }
        break;
      case "Escape":
        e.preventDefault();
        setIsOpen(false);
        break;
      case "ArrowDown":
        e.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
        } else {
          setFocusedIndex((prev) => (prev < options.length - 1 ? prev + 1 : 0));
        }
        break;
      case "ArrowUp":
        e.preventDefault();
        if (isOpen) {
          setFocusedIndex((prev) => (prev > 0 ? prev - 1 : options.length - 1));
        }
        break;
      case "Tab":
        setIsOpen(false);
        break;
      default:
        break;
    }
  };

  const selectedOption = useMemo(() => {
    return options.find((opt) => String(opt.value) === String(selectedValue));
  }, [options, selectedValue]);

  return (
    <Box w="full" ref={dropdownRef} className="relative">
      {label && (
        <div className="flex items-center gap-2 mb-1.5">
          <Label className="!mb-0">{label}</Label>
          {shortcutKey && (
            <ShortcutHint shortcutKey={shortcutKey} scope={scope || "global"} className="!static !pl-1.5 !m-0" />
          )}
        </div>
      )}

      <Box position="relative" display="inline-block" w="full">
        <div
          id={id}
          ref={triggerRef}
          onClick={() => !disabled && setIsOpen((prev) => !prev)}
          onKeyDown={handleKeyDown}
          role="combobox"
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-disabled={disabled}
          tabIndex={disabled ? -1 : 0}
          className={cn(
            "flex min-h-11 w-full items-center justify-between rounded-lg border px-4 py-2.5 shadow-theme-xs outline-hidden transition-all duration-200",
            disabled
              ? "opacity-50 cursor-not-allowed bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 border-gray-300 dark:border-gray-700"
              : isOpen
              ? "border-brand-500 ring-3 ring-brand-500/10 dark:border-brand-500 dark:bg-gray-900 cursor-pointer"
              : "border-gray-300 bg-transparent hover:border-gray-400 dark:border-gray-700 dark:bg-gray-900 cursor-pointer",
            className
          )}
        >
          <div className="flex-1 pr-2 flex items-center">
            {selectedOption ? (
              <OptionItem option={selectedOption} />
            ) : (
              <span className="text-sm text-gray-400 dark:text-white/30">
                {placeholder}
              </span>
            )}
          </div>

          <div className="shrink-0 flex items-center gap-2">
            {shortcutKey && !label && (
              <ShortcutHint shortcutKey={shortcutKey} scope={scope || "global"} className="opacity-60" />
            )}
            <span className="flex items-center">
              <svg
                className={cn("fill-gray-500 dark:fill-gray-400 transition-transform duration-200", isOpen && "rotate-180")}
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
                />
              </svg>
            </span>
          </div>
        </div>

        {isOpen && (
          <Surface
            position="absolute"
            left={0}
            zIndex={50}
            fullWidth
            className="mt-1.5 overflow-y-auto max-h-60 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-lg p-1.5"
            onClick={(e: any) => e.stopPropagation()}
            role="listbox"
          >
            {options.length === 0 ? (
              <div className="py-2.5 px-3.5 text-sm text-gray-400 dark:text-gray-500 text-center">
                Sin opciones disponibles
              </div>
            ) : (
              options.map((option, index) => {
                const isSelected = String(option.value) === String(selectedValue);
                const isFocused = index === focusedIndex;

                return (
                  <div
                    key={option.value}
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelect(option.value)}
                    className={cn(
                      "flex w-full cursor-pointer rounded-lg px-3.5 py-2.5 transition-all duration-150 mb-0.5 last:mb-0",
                      isFocused && "bg-gray-100 dark:bg-white/5",
                      isSelected
                        ? "bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400"
                        : "hover:bg-gray-50 dark:hover:bg-white/[0.03]"
                    )}
                  >
                    <OptionItem option={option} />
                  </div>
                );
              })
            )}
          </Surface>
        )}
      </Box>
    </Box>
  );
};

export default Select;
