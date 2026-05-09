import React from "react";

export interface FormOption {
  label: string;
  value: string;
  form?: React.ReactNode;
  sections?: any[][]; // FieldConfig[][]
}

export interface DynamicFormSwitcherProps {
  options: FormOption[];
  label?: string;
  defaultValue?: string;
  value?: string;
  onChange?: (value: string) => void;
  error?: string;
}
