import { ReactNode } from "react";

// Props for Table
interface TableProps {
  children: ReactNode; // Table content (thead, tbody, etc.)
  className?: string; // Optional className for styling
}

// Props for TableHeader
interface TableHeaderProps {
  children: ReactNode; // Header row(s)
  className?: string; // Optional className for styling
}

// Props for TableBody
interface TableBodyProps {
  children: ReactNode; // Body row(s)
  className?: string; // Optional className for styling
}

// Props for TableRow
interface TableRowProps {
  children: ReactNode; // Cells (th or td)
  isSelected?: boolean; // Whether the row is selected
  className?: string; // Optional className for styling
  style?: React.CSSProperties; // Optional inline styles for grid layouts
}

// Props for TableCell
interface TableCellProps {
  children?: ReactNode; // Cell content
  isHeader?: boolean; // If true, renders as <th>, otherwise <td>
  className?: string; // Optional className for styling
  tag?: "th" | "td" | "div"; // Custom tag (e.g. 'div' for cards)
}

import { TABLE_ROW_VARIANTS } from "../utils/variants";
import { cn } from "../utils/propMapper";

// Table Component
const Table: React.FC<TableProps> = ({ children, className = "" }) => {
  return <table className={cn("min-w-full", className)}>{children}</table>;
};

// TableHeader Component
const TableHeader: React.FC<TableHeaderProps> = ({ children, className = "" }) => {
  return <thead className={cn(TABLE_ROW_VARIANTS.header, className)}>{children}</thead>;
};

// TableBody Component
const TableBody: React.FC<TableBodyProps> = ({ children, className = "" }) => {
  const baseClasses = "divide-y divide-gray-100 dark:divide-white/[0.05]";
  return <tbody className={cn(baseClasses, className)}>{children}</tbody>;
};

// TableRow Component
const TableRow: React.FC<TableRowProps> = ({ children, isSelected = false, className = "", style }) => {
  return (
    <tr 
      className={cn(
        isSelected ? TABLE_ROW_VARIANTS.selected : TABLE_ROW_VARIANTS.base,
        className
      )}
      style={style}
    >
      {children}
    </tr>
  );
};

// TableCell Component
const TableCell: React.FC<TableCellProps> = ({
  children,
  isHeader = false,
  className = "",
  tag,
}) => {
  const CellTag = tag || (isHeader ? "th" : "td");
  const baseClasses = isHeader 
    ? TABLE_ROW_VARIANTS.header
    : TABLE_ROW_VARIANTS.cell;
    
  return <CellTag className={cn(baseClasses, className)}>{children}</CellTag>;
};

export { Table, TableHeader, TableBody, TableRow, TableCell };
