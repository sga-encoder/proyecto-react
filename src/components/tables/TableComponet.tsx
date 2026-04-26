/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";
import SelectTypeCell from "../ui/table/SelectTypeCell";
import { formatLabel } from "../../utils/formatLabel";

export interface ColumnConfig {
  key: string;
  type: "text" | "imgText" | "multiImg" | "status";
  // Para celdas con lógica (status, etc)
  transform?: (value: any) => any;
}

interface ActionConfig {
  name: string;
  onAction?: (item: Record<string, any>) => void;
}

interface TableComponentProps {
  data: any[];
  columns: ColumnConfig[];
  actions?: ActionConfig[];
}

const TableComponent: React.FC<TableComponentProps> = ({ columns, data, actions }) => {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
      <div className="max-w-full overflow-x-auto">
        <Table>
          <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
            <TableRow>
              {columns.map((col, index) => (
                <TableCell
                  key={index}
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  {formatLabel(col.key)}
                </TableCell>
              ))}
              {
                actions && (
                  <TableCell
                    isHeader
                    className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                  >
                    Actions
                  </TableCell>
                )
              }
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
            {data.map((row, index) => (
              <TableRow key={index}>
                {columns.map((col, colIndex) => {
                  const value = row[col.key];
                  
                  // Construir props según el tipo
                  let cellProps: any = { type: col.type };

                  switch (col.type) {
                    case "text":
                      cellProps = { ...cellProps, text: value };
                      break;
                    
                    case "imgText":
                      cellProps = { 
                        ...cellProps, 
                        ...value  // imgSrc, text, subText
                      };
                      break;
                    
                    case "multiImg":
                      cellProps = { ...cellProps, images: value };
                      break;
                    
                    case "status":
                      cellProps = {
                        ...cellProps,
                        status: value,
                        text: value,
                        statusLogic: col.transform,
                      };
                      break;
                  }

                  return (
                    <SelectTypeCell
                      key={colIndex}
                      {...cellProps}
                    />
                  );
                })}
                {actions && (
                  <TableCell className="px-5 py-3">
                    <div className="flex space-x-2">
                      {actions.map((action) => (
                        <button
                          key={action.name}
                          onClick={() => action.onAction && action.onAction(data[index])}
                          className="text-sm font-medium text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                        >
                          {action.name}
                        </button>
                      ))}
                    </div>
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default TableComponent;