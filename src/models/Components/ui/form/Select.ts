export type ShortcutScope = "global" | "table" | "form" | "modal" | "sidebar";

export interface OptionVariant {
  text?: string;
  textColor?: string;
  num?: string | number;
  numColor?: string;
  smallText?: string;
  smallTextColor?: string;
}

export interface SelectOption {
  value: any;
  label: string;
  variant?: OptionVariant;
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
