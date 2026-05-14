import { SelectTypeInputsProps } from "./SelectTypeInputs";

import { ActionConfig } from "../../common/ActionButton";

type DistributiveOmit<T, K extends keyof any> = T extends any ? Omit<T, K> : never;

export type FilterFieldConfig = DistributiveOmit<SelectTypeInputsProps, "value" | "onChange"> & {
  name: string;
  dataKey?: string; // Propiedad en el objeto de datos (ej: 'is_active')
  customFilter?: (item: any, value: any) => boolean; // Filtro personalizado
};

export type FilterActionConfig = ActionConfig<Record<string, any>>;

export interface FilterSectionProps {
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
  isAlwaysOpen?: boolean;
  hideClearButton?: boolean;
}