import React from "react";
import Input from "../../../components/ui/form/input/InputField";
import { ChevronDownIcon } from "../../../icons";
import { CollapsibleProvider, CollapsibleTrigger, CollapsibleContent } from "./Collapsible";

interface FilterSectionProps {
  onSearch?: (value: string) => void;
  searchPlaceholder?: string;
  primaryAction?: React.ReactNode;
  children: React.ReactNode;
  id?: string; // Optional ID for the collapsible area
  searchShortcutKey?: string;
}

const FilterSection: React.FC<FilterSectionProps> = ({
  onSearch,
  searchPlaceholder = "Buscar...",
  primaryAction,
  children,
  id = "filter-collapse", // Default ID
  searchShortcutKey,
}) => {
  return (
    <CollapsibleProvider>
      <div className="p-5 border-b border-gray-100 dark:border-gray-800 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Input
              type="text"
              placeholder={searchPlaceholder}
              onChange={(e) => onSearch?.(e.target.value)}
              className="w-full"
              shortcutKey={searchShortcutKey}
            />
          </div>

          <div className="flex items-center gap-3">
            <CollapsibleTrigger forId={id}>
              {({ isOpen, toggle }) => (
                <button
                  onClick={toggle}
                  className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg lg:hidden hover:bg-gray-50 dark:bg-gray-900 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800"
                >
                  Filtros
                  <ChevronDownIcon
                    className={`w-4 h-4 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
              )}
            </CollapsibleTrigger>

            {primaryAction}
          </div>
        </div>

        {/* Collapsible Area */}
        <CollapsibleContent 
          id={id} 
          className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 lg:border-0 lg:mt-0 lg:pt-0 lg:block"
        >
          {/* Note: In our current CollapsibleContent, forceShow overrides the logic. 
              But the user wants the lg:block behavior. Let's adjust CollapsibleContent logic 
              or use Tailwind classes. */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
            {children}
          </div>
        </CollapsibleContent>
      </div>
    </CollapsibleProvider>
  );
};

export default FilterSection;

