import { ColumnConfig } from "../../tables/TableComponent";
import { FilterSectionProps } from "./FilterSection";
import { FormOption } from "../logic/DynamicFormSwitcher";
import { Accept } from "react-dropzone";
import { Scope } from "../../../context/KeyboardContext";

export interface BaseInputProps {
  label?: string;
  name?: string;
  id?: string;
  className?: string;
  error?: boolean;
  hint?: string;
  value?: any;
  disabled?: boolean;
  checked?: boolean;
  hidden?: boolean;
  shortcutKey?: string;
  scope?: Scope;
}

export interface TextInputConfig extends BaseInputProps {
  type: "text" | "email" | "number";
  placeholder?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
}

export interface TextAreaInputConfig extends BaseInputProps {
  type: "textarea";
  placeholder?: string;
  rows?: number;
  onChange?: (value: string) => void;
}

export interface SelectInputConfig extends BaseInputProps {
  type: "select";
  options: { label: string; value: any }[];
  placeholder?: string;
  onChange?: (value: any) => void;
  defaultValue?: any;
}

export interface MultiSelectInputConfig extends BaseInputProps {
  type: "multi-select";
  options: { label: string; value: string }[];
  placeholder?: string;
  onChange?: (selectedValues: string[]) => void;
  defaultValue?: string[];
  value?: string[];
}

export interface PasswordInputConfig extends BaseInputProps {
  type: "password";
  placeholder?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export interface DateInputConfig extends BaseInputProps {
  type: "date";
  placeholder?: string;
  /** Controlled value: ISO string or Date object */
  value?: string | Date;
  onChange?: (dates: Date[], currentDateString: string) => void;
}

export interface TimeInputConfig extends BaseInputProps {
  type: "time";
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export interface PaymentInputConfig extends BaseInputProps {
  type: "payment";
  placeholder?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export interface RadioInputConfig extends BaseInputProps {
  type: "radio";
  onChange?: (value: string) => void;
}

export interface CheckboxInputConfig extends BaseInputProps {
  type: "checkbox";
  onChange?: (checked: boolean) => void;
}

export interface SwitchInputConfig extends BaseInputProps {
  type: "switch";
  onChange?: (checked: boolean) => void;
  color?: "blue" | "gray";
  defaultChecked?: boolean;
}

export interface FileInputConfig extends BaseInputProps {
  type: "file";
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export interface DropZoneInputConfig extends BaseInputProps {
  type: "dropzone";
  accept?: Accept;
  onDrop?: (acceptedFiles: File[]) => void;
}

export interface PhoneInputConfig extends BaseInputProps {
  type: "phone";
  countries: { code: string; label: string }[];
  placeholder?: string;
  onChange?: (phoneNumber: string) => void;
  selectPosition?: "start" | "end";
}

export interface SwitcherInputConfig extends BaseInputProps {
  type: "switcher";
  options: FormOption[];
  defaultValue?: string;
  onChange?: (value: string) => void;
}

export interface HiddenInputConfig extends BaseInputProps {
  type: "hidden";
}

export interface CustomUIConfig extends BaseInputProps {
  type: "custom";
  render: () => React.ReactNode;
}

export interface TableInputConfig extends BaseInputProps {
  type: "table";
  subType: "checkbox" | "radio";
  data: any[];
  columns: ColumnConfig[];
  rowKey?: string | ((row: any) => string | number);
  filterConfig?: Omit<FilterSectionProps, "data" | "onFilteredData">;
  pagination?: boolean;
  maxRows?: number;
  /** Unique keyboard scope for this filter table — prevents hotkey collisions when multiple filters are visible */
  shortcutScope?: Scope;
  renderSelected?: (selectedRow: any, onClear: () => void) => React.ReactNode;
}

export type SelectTypeInputsProps =
  | TextInputConfig
  | TextAreaInputConfig
  | SelectInputConfig
  | MultiSelectInputConfig
  | PasswordInputConfig
  | DateInputConfig
  | TimeInputConfig
  | PaymentInputConfig
  | RadioInputConfig
  | CheckboxInputConfig
  | SwitchInputConfig
  | FileInputConfig
  | DropZoneInputConfig
  | PhoneInputConfig
  | SwitcherInputConfig
  | HiddenInputConfig
  | CustomUIConfig
  | TableInputConfig;

