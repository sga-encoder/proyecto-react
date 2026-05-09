export interface StepTabsProps {
  tabs: { value: string; label: string }[];
  activeTab: string;
  onTabChange: (value: string) => void;
  /** Si es true, se permite navegar libremente. Si es false, se bloquean pasos futuros. */
  allowNavigation?: boolean;
  /** Índice del paso actual alcanzado (para bloquear navegación futura si no se permite) */
  currentStepIndex: number;
}
