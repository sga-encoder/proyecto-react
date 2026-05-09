export interface TabOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
}

export interface TabsProps {
  options: TabOption[];
  activeTab: string;
  onChange: (value: string) => void;
  /** Permite pasar clases adicionales al contenedor de las pestañas */
  className?: string;
  /** Función opcional para determinar si una pestaña está deshabilitada */
  isOptionDisabled?: (option: TabOption, index: number) => boolean;
  /** Permite renderizar un elemento personalizado dentro de la pestaña (ej: el círculo con número) */
  renderLabel?: (option: TabOption, index: number, isSelected: boolean) => React.ReactNode;
}
