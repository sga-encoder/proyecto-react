import React from "react";
import Label from "../Label";

interface TextareaProps {
  placeholder?: string; // Placeholder text
  rows?: number; // Number of rows
  value?: string; // Current value
  onChange?: (value: string) => void; // Change handler
  className?: string; // Additional CSS classes
  disabled?: boolean; // Disabled state
  error?: boolean; // Error state
  hint?: string; // Hint text to display
  label?: string; // Label text
  id?: string;
  name?: string;
  shortcutKey?: string;
  scope?: "global" | "table" | "form" | "modal" | "sidebar";
}

import ShortcutHint from "../../../common/ShortcutHint";
import { useKeyboard } from "../../../../hooks/useKeybord";
import { useMemo, useRef } from "react";

const TextArea: React.FC<TextareaProps> = ({
  placeholder = "Enter your message", // Default placeholder
  rows = 3, // Default number of rows
  value = "", // Default value
  onChange, // Callback for changes
  className = "", // Additional custom styles
  disabled = false, // Disabled state
  error = false, // Error state
  hint = "", // Default hint text
  label,
  id,
  name,
  shortcutKey,
  scope,
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const textareaShortcuts = useMemo(() => {
    if (!shortcutKey) return {};
    return {
      [`focus-textarea-${shortcutKey}`]: {
        key: shortcutKey,
        mod: true,
        alt: true,
        scope: scope || ("global" as const),
        description: `Enfocar ${label || placeholder || "área de texto"}`,
        handler: () => {
          textareaRef.current?.focus();
        },
      },
    };
  }, [shortcutKey, label, placeholder]);

  useKeyboard({
    shortcuts: textareaShortcuts,
  });
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (onChange) {
      onChange(e.target.value);
    }
  };

  let textareaClasses = `w-full rounded-lg border px-4 py-2.5 text-sm shadow-theme-xs focus:outline-hidden ${className} `;

  if (disabled) {
    textareaClasses += ` bg-gray-100 opacity-50 text-gray-500 border-gray-300 cursor-not-allowed opacity40 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700`;
  } else if (error) {
    textareaClasses += ` bg-transparent  border-gray-300 focus:border-error-300 focus:ring-3 focus:ring-error-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:focus:border-error-800`;
  } else {
    textareaClasses += ` bg-transparent text-gray-900 dark:text-gray-300 text-gray-900 border-gray-300 focus:border-brand-300 focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:focus:border-brand-800`;
  }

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
        <textarea
          ref={textareaRef}
          id={id}
          name={name}
          placeholder={placeholder}
          rows={rows}
          value={value}
          onChange={handleChange}
          disabled={disabled}
          className={textareaClasses}
        />
      {hint && (
        <p
          className={`mt-2 text-sm ${
            error ? "text-error-500" : "text-gray-500 dark:text-gray-400"
          }`}
        >
          {hint}
        </p>
      )}
      </div>
    </div>
  );
};

export default TextArea;
