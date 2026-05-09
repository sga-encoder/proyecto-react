export interface TypeSwitcherOption {
  label: string;
  value: string;
  shortcutKey?: string;
}

export interface TypeSwitcherProps {
  options: TypeSwitcherOption[];
  value: string;
  onChange: (value: string) => void;
  label?: string;
  error?: string;
}
