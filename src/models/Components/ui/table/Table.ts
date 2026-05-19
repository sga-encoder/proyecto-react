import { ReactNode } from "react";

// Props for Table
export interface TableProps {
  children: ReactNode; // Table content (thead, tbody, etc.)
  className?: string; // Optional className for styling
}

// Props for TableHeader
export interface TableHeaderProps {
  children: ReactNode; // Header row(s)
  className?: string; // Optional className for styling
}

// Props for TableBody
export interface TableBodyProps {
  children: ReactNode; // Body row(s)
  className?: string; // Optional className for styling
}

// Props for TableRow
export interface TableRowProps {
  children: ReactNode; // Cells (th or td)
  isSelected?: boolean; // Whether the row is selected
  className?: string; // Optional className for styling
  style?: React.CSSProperties; // Optional inline styles for grid layouts
  onClick?: (e: React.MouseEvent<HTMLTableRowElement>) => void; // Intercept row clicks
}

// Props for TableCell
export interface TableCellProps {
  children?: ReactNode; // Cell content
  isHeader?: boolean; // If true, renders as <th>, otherwise <td>
  className?: string; // Optional className for styling
  tag?: "th" | "td" | "div"; // Custom tag (e.g. 'div' for cards)
}
