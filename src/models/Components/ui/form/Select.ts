export type ShortcutScope = "global" | "table" | "form" | "modal" | "sidebar";

export interface SelectOption {
  value: any;
  label: string;
}

export interface SelectProps {
  options: SelectOption[];
  placeholder?: string;
  onChange?: (value: any) => void;
  className?: string;
  defaultValue?: any;
  value?: any;
  label?: string;
  id?: string;
  name?: string;
  shortcutKey?: string;
  scope?: ShortcutScope;
  disabled?: boolean;
}
