import React, { useMemo, useEffect, useCallback, useRef } from "react";
import Input from "../../../components/ui/form/input/InputField";
import { ChevronDownIcon } from "../../../icons";
import Icon from "../../ui/Icon";
import { CollapsibleProvider, CollapsibleTrigger, CollapsibleContent } from "../../ui/collapsible";
import SelectTypeInputs from "./SelectTypeInputs";
import Button from "../../ui/button/Button";
import ShortcutHint from "../../common/ShortcutHint";
import { useKeyboard } from "../../../hooks/useKeyboard";
import { FilterSectionProps } from "../../../models/Components/form/composite/FilterSection";
import ActionButton from "../../common/ActionButton";

import Flex from "../../ui/layout/Flex";
import Surface from "../../ui/layout/Surface";
import Box from "../../ui/layout/Box";

import { FILTER_COLLAPSIBLE_VARIANTS } from "../../ui/utils/variants";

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
  isAlwaysOpen = false,
  hideClearButton = false,
}) => {
  const hasFilters = filterFields.length > 0 || !!children;
  const showToggle = hasFilters && !isAlwaysOpen;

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

  const renderFields = () => (
    <Flex className={FILTER_COLLAPSIBLE_VARIANTS.fields}>
      {filterFields.map((field) => (
        <Box key={field.name} className={FILTER_COLLAPSIBLE_VARIANTS.field}>
          <SelectTypeInputs
            {...(field as any)}
            value={filterValues[field.name]}
            onChange={(valOrEvt: any, dateStr?: string) => {
              let finalValue = valOrEvt;

              if (valOrEvt && typeof valOrEvt === 'object' && 'target' in valOrEvt) {
                finalValue = valOrEvt.target.value;
              }
              else if (field.type === 'date' && typeof dateStr === 'string') {
                finalValue = dateStr;
              }

              onFilterChange?.(field.name, finalValue);
            }}
          />
        </Box>
      ))}

      {children}

      {!hideClearButton && (onClear || onFilterChange) && (
        <Flex variant="row-sm">
          <Button
            onClick={handleClear}
            variant="outline"
            size="sm"
            mobileFullWidth
          >
            Limpiar
            {clearShortcutKey && <ShortcutHint shortcutKey={clearShortcutKey} scope="global" variant="inline" />}
          </Button>
        </Flex>
      )}
    </Flex>
  );

  return (
    <CollapsibleProvider>
      <Surface variant="filterPanel">
        <Flex direction="col" smDirection="row" smAlign="center" smJustify="between" gap={4}>
          {onSearch && (
            <Box position="relative" flex={1} maxW="md">
              <Input
                type="text"
                placeholder={searchPlaceholder}
                onChange={(e) => onSearch?.(e.target.value)}
                shortcutKey={searchShortcutKey}
              />
            </Box>
          )}

          <Flex align="center" gap={3} fullWidth={!onSearch} justify={!onSearch ? "end" : undefined}>
            {showToggle && (
              <CollapsibleTrigger forId={id}>
                {({ isOpen, toggle }) => (
                  <Button
                    onClick={toggle}
                    variant="outline"
                    hiddenOn="lg"
                    endIcon={
                      <Box rotate={isOpen ? 180 : 0} transition="transform">
                         <Icon icon={ChevronDownIcon} size={4} />
                      </Box>
                    }
                  >
                    Filtros
                  </Button>
                )}
              </CollapsibleTrigger>
            )}

            {actions.map((action, idx) => (
              <ActionButton key={idx} action={action} context={filterValues} />
            ))}
          </Flex>
        </Flex>

        {isAlwaysOpen && hasFilters && (
          <Box mt={4} pt={4} borderTop borderColor="gray-100" darkBorderColor="white/[0.05]">
            {renderFields()}
          </Box>
        )}

        {!isAlwaysOpen && hasFilters && (
          <CollapsibleContent
            id={id}
            className={FILTER_COLLAPSIBLE_VARIANTS.area}
          >
            {renderFields()}
          </CollapsibleContent>
        )}
      </Surface>
    </CollapsibleProvider>
  );
};

export default FilterSection;
