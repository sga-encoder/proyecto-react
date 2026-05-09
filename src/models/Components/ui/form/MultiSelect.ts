export interface MultiSelectOption {
  value: string;
  text: string;
}

export interface MultiSelectProps {
  label: string;
  options: MultiSelectOption[];
  defaultSelected?: string[];
  value?: string[];
  onChange?: (selected: string[]) => void;
  disabled?: boolean;
  placeholder?: string;
}
