import { ActionConfig } from "../common/ActionButton";

export interface ColumnConfig {
  label: string;
  key: string;
  type: "text" | "imgText" | "multiImg" | "status" | "date" | "badgeList" | "inputText" | "inputNumber" | "inputTextArea" | "inputSelect" | "custom";
  default?: any;
  render?: (row: any) => any;
}


import { Scope } from "../../context/KeyboardContext";

export interface TableComponentProps {
  data: any[];
  columns: ColumnConfig[];
  actions?: ActionConfig[];
  pagination?: boolean;
  maxRows?: number;
  selectionMode?: "none" | "single" | "multiple";
  selectedRows?: any[];
  onSelectionChange?: (selectedRows: any[]) => void;
  rowKey?: string | ((row: any) => string | number);
  summaryRow?: any;
  shortcutScope?: Scope;
}





