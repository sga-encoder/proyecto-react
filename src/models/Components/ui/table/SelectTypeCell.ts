import { SelectOption } from "../form/Select";

export interface InputTextCellProps {
  type: "inputText";
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

export interface InputNumberCellProps {
  type: "inputNumber";
  value: number | string;
  onChange: (value: number) => void;
  placeholder?: string;
  disabled?: boolean;
  min?: string;
  max?: string;
  step?: number;
  className?: string;
}

export interface InputTextAreaCellProps {
  type: "inputTextArea";
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  rows?: number;
  className?: string;
}

export interface InputSelectCellProps {
  type: "inputSelect";
  value: any;
  onChange: (value: any) => void;
  options: SelectOption[];
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

export interface CustomCellProps {
  type: "custom";
  content: React.ReactNode;
}
