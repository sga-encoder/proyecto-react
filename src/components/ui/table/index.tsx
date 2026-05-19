import { TableProps, TableHeaderProps, TableBodyProps, TableRowProps, TableCellProps } from "../../../models/Components/ui/table/Table";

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
const TableRow: React.FC<TableRowProps> = ({ children, isSelected = false, className = "", style, onClick }) => {
  return (
    <tr 
      className={cn(
        isSelected ? TABLE_ROW_VARIANTS.selected : TABLE_ROW_VARIANTS.base,
        className
      )}
      style={style}
      onClick={onClick}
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
