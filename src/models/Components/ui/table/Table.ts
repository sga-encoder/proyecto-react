import { ReactNode } from "react";

export interface TableProps {
  children: ReactNode;
  className?: string;
}

export interface TableHeaderProps {
  children: ReactNode;
  className?: string;
}

export interface TableBodyProps {
  children: ReactNode;
  className?: string;
}

export interface TableRowProps {
  children: ReactNode;
  isSelected?: boolean;
  className?: string;
}

export interface TableCellProps {
  children: ReactNode;
  isHeader?: boolean;
  className?: string;
  tag?: "th" | "td" | "div";
}
