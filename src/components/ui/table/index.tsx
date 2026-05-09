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
}

// Props for TableCell
interface TableCellProps {
  children: ReactNode; // Cell content
  isHeader?: boolean; // If true, renders as <th>, otherwise <td>
  className?: string; // Optional className for styling
  tag?: "th" | "td" | "div"; // Custom tag (e.g. 'div' for cards)
}

// Table Component
const Table: React.FC<TableProps> = ({ children, className = "" }) => {
  return <table className={`min-w-full ${className}`.trim()}>{children}</table>;
};

// TableHeader Component
const TableHeader: React.FC<TableHeaderProps> = ({ children, className = "" }) => {
  const baseClasses = "border-b border-gray-100 dark:border-white/[0.05]";
  return <thead className={`${baseClasses} ${className}`.trim()}>{children}</thead>;
};

// TableBody Component
const TableBody: React.FC<TableBodyProps> = ({ children, className = "" }) => {
  const baseClasses = "divide-y divide-gray-100 dark:divide-white/[0.05]";
  return <tbody className={`${baseClasses} ${className}`.trim()}>{children}</tbody>;
};

// TableRow Component
const TableRow: React.FC<TableRowProps> = ({ children, isSelected = false, className = "" }) => {
  const baseClasses = "transition-colors";
  const selectedClasses = isSelected ? "bg-brand-50/50 dark:bg-brand-900/20" : "hover:bg-gray-50 dark:hover:bg-gray-800/50";
  return <tr className={`${baseClasses} ${selectedClasses} ${className}`.trim()}>{children}</tr>;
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
    ? "px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
    : "px-5 py-3 text-sm text-gray-800 dark:text-white/90";
    
  return <CellTag className={`${baseClasses} ${className}`.trim()}>{children}</CellTag>;
};

export { Table, TableHeader, TableBody, TableRow, TableCell };
