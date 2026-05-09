import React from "react";
import { TabsProps } from "../../../models/Components/ui/tabs/Tabs";
import Badge from "../badge/Badge";

/**
 * Tabs: Componente de navegación genérico y reutilizable.
 * Utiliza la variante 'tab' de Button para mantener la coherencia visual.
 */
export const Tabs: React.FC<TabsProps> = ({
  options,
  activeTab,
  onChange,
  className = "",
  isOptionDisabled,
  renderLabel
}) => {
  return (
    <div className={`flex border-b border-gray-200 dark:border-white/[0.05] overflow-x-auto scrollbar-hide ${className}`}>
      {options.map((option, index) => {
        const isSelected = activeTab === option.value;
        const isDisabled = isOptionDisabled?.(option, index) ?? false;

        return (
          <button
            key={option.value}
            type="button"
            disabled={isDisabled}
            onClick={() => onChange(option.value)}
            className={`bg-transparent rounded-none border-b-2 -mb-[2px] transition-all whitespace-nowrap px-6 py-3 text-sm font-medium flex items-center justify-center gap-2 ${isSelected
                ? "border-brand-500 text-brand-600 dark:text-brand-400"
                : isDisabled
                  ? "border-transparent text-gray-300 dark:text-gray-600 cursor-not-allowed"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-200"
              }`}
          >
            {renderLabel ? (
              renderLabel(option, index, isSelected)
            ) : (
              <span className="flex items-center gap-2">
                {option.icon && <span>{option.icon}</span>}
                {option.label}
                {option.badge !== undefined && (
                  <Badge variant="light" color="light" size="sm">
                    {option.badge}
                  </Badge>
                )}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default Tabs;
