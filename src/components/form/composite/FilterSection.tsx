/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useMemo, useEffect, useCallback, useRef } from "react";
import Input from "../../../components/ui/form/input/InputField";
import { ChevronDownIcon } from "../../../icons";
import { CollapsibleProvider, CollapsibleTrigger, CollapsibleContent } from "./Collapsible";
import SelectTypeInputs, { SelectTypeInputsProps } from "./SelectTypeInputs";
import Button from "../../ui/button/Button";
import ShortcutHint from "../../common/ShortcutHint";
import { Dropdown } from "../../ui/dropdown/Dropdown";
import { DropdownItem } from "../../ui/dropdown/DropdownItem";
import { useKeyboard } from "../../../hooks/useKeybord";

type DistributiveOmit<T, K extends keyof any> = T extends any ? Omit<T, K> : never;

export type FilterFieldConfig = DistributiveOmit<SelectTypeInputsProps, "value" | "onChange"> & {
  name: string;
  dataKey?: string; // Propiedad en el objeto de datos (ej: 'is_active')
  customFilter?: (item: any, value: any) => boolean; // Filtro personalizado
};

export interface FilterActionConfig {
  name: string | ((values: Record<string, any>) => string);
  icon?: React.ReactNode;
  onAction?: (values: Record<string, any>) => void;
  actions?: FilterActionConfig[];
  shortcut?: string;
  variant?: "primary" | "outline" | "danger" | "warning";
  disabled?: boolean | ((values: Record<string, any>) => boolean);
}

interface FilterSectionProps {
  // Data processing (Optional)
  data?: any[];
  onFilteredData?: (filteredData: any[]) => void;
  searchFields?: (string | ((item: any) => string))[];

  // Search
  onSearch?: (value: string) => void;
  searchPlaceholder?: string;
  searchShortcutKey?: string;

  // Filters
  filterFields?: FilterFieldConfig[];
  filterValues?: Record<string, any>;
  onFilterChange?: (name: any, value: any) => void;

  // Clear
  onClear?: () => void;
  clearShortcutKey?: string;

  // Actions
  actions?: FilterActionConfig[];
  
  id?: string;
  children?: React.ReactNode;
}

// Subcomponente para renderizar las acciones
const ActionButton: React.FC<{ action: FilterActionConfig; filterValues: Record<string, any> }> = ({ action, filterValues }) => {
  const [isOpen, setIsOpen] = useState(false);
  const actionName = typeof action.name === "function" ? action.name(filterValues) : action.name;
  const isDisabled = typeof action.disabled === "function" ? action.disabled(filterValues) : action.disabled;

  if (action.actions && action.actions.length > 0) {
    return (
      <div className="relative inline-block mt-2 sm:mt-0">
        <Button
          onClick={() => setIsOpen(!isOpen)}
          variant={action.variant || "outline"}
          size="sm"
          disabled={isDisabled}
          className={`dropdown-toggle relative flex items-center justify-center gap-2 ${isOpen ? "bg-gray-100 dark:bg-white/[0.05]" : ""}`}
          startIcon={action.icon}
          endIcon={<ChevronDownIcon className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />}
        >
          {action.shortcut && <ShortcutHint shortcutKey={action.shortcut} scope="global" className="!static !pl-1.5 !m-0" />}
          {actionName}
        </Button>
        <Dropdown isOpen={isOpen} onClose={() => setIsOpen(false)} className="w-48 z-50">
          {action.actions.map((subAction, idx) => {
            const subActionName = typeof subAction.name === "function" ? subAction.name(filterValues) : subAction.name;
            const subActionDisabled = typeof subAction.disabled === "function" ? subAction.disabled(filterValues) : subAction.disabled;
            const subKey = subAction.shortcut || (subActionName && typeof subActionName === "string" ? subActionName.charAt(0).toLowerCase() : String(idx));
             return (
              <DropdownItem
                key={idx}
                disabled={subActionDisabled}
                onClick={() => {
                  if (subAction.onAction) subAction.onAction(filterValues);
                  setIsOpen(false);
                }}
              >
                <div className="flex items-center gap-2 relative w-full justify-between">
                  <div className="flex items-center gap-2">
                    {subAction.icon}
                    <span>{subActionName}</span>
                  </div>
                  <ShortcutHint shortcutKey={String(subKey)} scope="global" className="!static !m-0" />
                </div>
              </DropdownItem>
            );
          })}
        </Dropdown>
      </div>
    );
  }

  return (
    <div className="relative inline-block mt-2 sm:mt-0">
      <Button
        onClick={() => {
          if (action.onAction) action.onAction(filterValues);
        }}
        variant={action.variant || "primary"}
        size="sm"
        disabled={isDisabled}
        className="relative flex items-center justify-center gap-2"
        startIcon={action.icon}
      >
        {actionName}
        {action.shortcut && <ShortcutHint shortcutKey={action.shortcut} scope="global" className="!static !pl-1.5 !m-0" />}
      </Button>
    </div>
  );
};

const FilterSection: React.FC<FilterSectionProps> = ({
  data,
  onFilteredData,
  searchFields = [],
  onSearch,
  searchPlaceholder = "Buscar...",
  searchShortcutKey,
  filterFields = [],
  filterValues = {},
  onFilterChange,
  onClear,
  clearShortcutKey = "L",
  actions = [],
  id = "filter-collapse",
  children,
}) => {
  const hasFilters = filterFields.length > 0;

  // 🔹 Lógica de filtrado interna
  const lastFilteredRef = useRef<string>("");

  useEffect(() => {
    if (!data || !onFilteredData) return;

    const filtered = data.filter((item) => {
      // 1. Filtrado por búsqueda global
      const searchValue = filterValues.search?.toLowerCase() || "";
      let matchesSearch = !searchValue;

      if (searchValue && searchFields.length > 0) {
        matchesSearch = searchFields.some((field) => {
          const val = typeof field === "function" ? field(item) : (item[field] as string);
          return String(val || "").toLowerCase().includes(searchValue);
        });
      }

      // 2. Filtrado por campos (Selects, etc.)
      const matchesFields = filterFields.every((field) => {
        const value = filterValues[field.name];
        if (value === undefined || value === "" || value === null) return true;

        if (field.customFilter) {
          return field.customFilter(item, value);
        }

        const itemValue = item[field.dataKey || field.name];
        return String(itemValue) === String(value);
      });

      return matchesSearch && matchesFields;
    });

    // Evitar bucle infinito: Solo notificar si el resultado cambió
    const filteredStr = JSON.stringify(filtered);
    if (filteredStr !== lastFilteredRef.current) {
      lastFilteredRef.current = filteredStr;
      onFilteredData(filtered);
    }
  }, [data, filterValues, searchFields, filterFields, onFilteredData]);

  // 🔹 Lógica de limpieza inteligente
  const handleClear = useCallback(() => {
    if (onClear) {
      onClear();
      return;
    }

    if (onFilterChange) {
      // Limpiar búsqueda
      onFilterChange("search", "");
      // Limpiar todos los campos configurados
      filterFields.forEach((field) => {
        onFilterChange(field.name, "");
      });
    }
  }, [onClear, onFilterChange, filterFields]);

  // Registro automático de atajos para acciones y botón limpiar
  const sectionShortcuts = useMemo(() => {
    const sc: any = {};
    
    // Atajos para acciones principales
    actions.forEach((action, idx) => {
      if (action.shortcut) {
        const actionName = typeof action.name === "function" ? action.name(filterValues) : action.name;
        sc[`action-${action.shortcut}-${idx}`] = {
          key: action.shortcut,
          mod: true,
          alt: true,
          scope: "global",
          description: actionName,
          handler: () => action.onAction?.(filterValues)
        };
      }
      
      // Atajos para sub-acciones (dropdown)
      action.actions?.forEach((sub, sIdx) => {
        if (sub.shortcut) {
          const subName = typeof sub.name === "function" ? sub.name(filterValues) : sub.name;
          sc[`subaction-${sub.shortcut}-${sIdx}`] = {
            key: sub.shortcut,
            mod: true,
            alt: true,
            scope: "global",
            description: subName,
            handler: () => sub.onAction?.(filterValues)
          };
        }
      });
    });

    // Atajo para limpiar filtros (ahora usa handleClear)
    if ((onClear || onFilterChange) && clearShortcutKey) {
      sc["clear-filters"] = {
        key: clearShortcutKey,
        mod: true,
        alt: true,
        scope: "global",
        description: "Limpiar filtros",
        handler: handleClear
      };
    }

    return sc;
  }, [actions, onClear, onFilterChange, handleClear, clearShortcutKey, filterValues]);

  useKeyboard({ shortcuts: sectionShortcuts });

  return (
    <CollapsibleProvider>
      <div className="p-5 border-b border-gray-100 dark:border-gray-800 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {onSearch && (
            <div className="relative flex-1 max-w-md">
              <Input
                type="text"
                placeholder={searchPlaceholder}
                onChange={(e) => onSearch?.(e.target.value)}
                className="w-full"
                shortcutKey={searchShortcutKey}
              />
            </div>
          )}

          <div className={`flex items-center gap-3 ${!onSearch ? "w-full justify-end" : ""}`}>
            {hasFilters && (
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
            )}

            {/* Acciones principales pasadas por prop */}
            {actions.map((action, idx) => (
              <ActionButton key={idx} action={action} filterValues={filterValues} />
            ))}
          </div>
        </div>

        {/* Collapsible Area (Solo si hay filtros configurados) */}
        {hasFilters && (
          <CollapsibleContent 
            id={id} 
            className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 lg:border-0 lg:mt-0 lg:pt-0 lg:block"
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
              {filterFields.map((field) => (
                <div key={field.name} className="flex-1 min-w-[200px]">
                  <SelectTypeInputs
                    {...(field as any)}
                    value={filterValues[field.name]}
                    onChange={(valOrEvt: any, dateStr?: string) => {
                      let finalValue = valOrEvt;
                      
                      // Si es un evento de React (para inputs de texto, etc.)
                      if (valOrEvt && typeof valOrEvt === 'object' && 'target' in valOrEvt) {
                        finalValue = valOrEvt.target.value;
                      } 
                      // Si es un DatePicker (donde el segundo argumento es el string de fecha)
                      else if (field.type === 'date' && typeof dateStr === 'string') {
                        finalValue = dateStr;
                      }

                      onFilterChange?.(field.name, finalValue);
                    }}
                  />
                </div>
              ))}
              
              {/* Soporte para hijos personalizados (any input) */}
              {children}
              
              {/* Botón de limpiar filtros automático */}
              {(onClear || onFilterChange) && (
                <div className="flex items-center gap-3 lg:pb-[1px]">
                  <Button
                    onClick={handleClear}
                    variant="outline"
                    size="sm"
                    className="w-full lg:w-auto flex items-center justify-center gap-2"
                  >
                    Limpiar
                    {clearShortcutKey && <ShortcutHint shortcutKey={clearShortcutKey} scope="global" className="!static !pl-1.5 !m-0" />}
                  </Button>
                </div>
              )}
            </div>
          </CollapsibleContent>
        )}
      </div>
    </CollapsibleProvider>
  );
};

export default FilterSection;
