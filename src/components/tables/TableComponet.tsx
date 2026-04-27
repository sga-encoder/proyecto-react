/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";
import SelectTypeCell from "../ui/table/SelectTypeCell";
import Button from "../ui/button/Button";
import { useState } from "react";
import { Dropdown } from "../ui/dropdown/Dropdown";
import { DropdownItem } from "../ui/dropdown/DropdownItem";
import { ChevronDownIcon } from "../../icons";

export interface ColumnConfig {
  label: string;
  key: string;
  type: "text" | "imgText" | "multiImg" | "status" | "date";
  default?: any;
  render?: (row: any) => any;
}

export interface ActionConfig {
  name?: string | ((item: any) => string);
  icon?: React.ReactNode;
  onAction?: (item: Record<string, any>) => void;
  actions?: ActionConfig[];
}

interface TableComponentProps {
  data: any[];
  columns: ColumnConfig[];
  actions?: ActionConfig[];
}

const getNestedValue = (obj: any, path: string) => {
  return path.split('.').reduce((acc, part) => acc && acc[part], obj);
};

const ActionButton: React.FC<{ action: ActionConfig; rowData: any }> = ({ action, rowData }) => {
  const [isOpen, setIsOpen] = useState(false);
  const actionName = typeof action.name === "function" ? action.name(rowData) : action.name;

  if (action.actions && action.actions.length > 0) {
    return (
      <div className="relative inline-block">
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className={`dropdown-toggle text-sm font-medium text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 ${isOpen ? "bg-gray-100 dark:bg-white/[0.05]" : ""}`}
          startIcon={action.icon}
          endIcon={<ChevronDownIcon className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />}
        >
          {actionName}
        </Button>
        <Dropdown isOpen={isOpen} onClose={() => setIsOpen(false)} className="w-40">
          {action.actions.map((subAction, idx) => (
            <DropdownItem
              key={idx}
              onClick={() => {
                if (subAction.onAction) subAction.onAction(rowData);
                setIsOpen(false);
              }}
            >
              <div className="flex items-center gap-2">
                {subAction.icon}
                {typeof subAction.name === "function" ? subAction.name(rowData) : subAction.name}
              </div>
            </DropdownItem>
          ))}
        </Dropdown>
      </div>
    );
  }

  return (
    <Button
      onClick={() => action.onAction && action.onAction(rowData)}
      className="text-sm font-medium text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
      startIcon={action.icon}
    >
      {actionName}
    </Button>
  );
};

const TableComponent: React.FC<TableComponentProps> = ({ columns, data, actions }) => {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
      {/* Vista de Escritorio: Tabla */}
      <div className="hidden lg:block max-w-full overflow-x-auto">
        <Table>
          <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
            <TableRow>
              {columns.map((col, index) => (
                <TableCell
                  key={index}
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  {col.label}
                </TableCell>
              ))}
              {actions && (
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  Actions
                </TableCell>
              )}
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
            {data.map((row, index) => (
              <TableRow key={index}>
                {columns.map((col, colIndex) => {
                  const value = col.render 
                    ? col.render(row) 
                    : (getNestedValue(row, col.key) ?? col.default);
                  
                  let cellProps: any = { type: col.type };
                  switch (col.type) {
                    case "text": cellProps.text = value; break;
                    case "imgText": cellProps = { ...cellProps, ...value }; break;
                    case "multiImg": cellProps.images = value; break;
                    case "status": cellProps = { ...cellProps, ...(typeof value === "object" ? value : { status: value, text: value }) }; break;
                    case "date": cellProps.date = value; break;
                  }

                  return <SelectTypeCell key={colIndex} {...cellProps} />;
                })}
                {actions && (
                  <TableCell className="px-5 py-3">
                    <div className="flex items-center space-x-2">
                      {actions.map((action, actionIdx) => (
                        <ActionButton key={actionIdx} action={action} rowData={row} />
                      ))}
                    </div>
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Vista Móvil: Tarjetas */}
      <div className="block lg:hidden divide-y divide-gray-100 dark:divide-white/[0.05]">
        {data.map((row, index) => (
          <div key={index} className="p-4 space-y-3">
            <div className="grid grid-cols-1 xsm:grid-cols-2 gap-y-3 gap-x-4">
              {columns.map((col, colIndex) => {
                const value = col.render 
                  ? col.render(row) 
                  : (getNestedValue(row, col.key) ?? col.default);
                
                let cellProps: any = { type: col.type };
                switch (col.type) {
                  case "text": cellProps.text = value; break;
                  case "imgText": cellProps = { ...cellProps, ...value }; break;
                  case "multiImg": cellProps.images = value; break;
                  case "status": cellProps = { ...cellProps, ...(typeof value === "object" ? value : { status: value, text: value }) }; break;
                  case "date": cellProps.date = value; break;
                }

                // La primera columna o imgText suele ser la más importante, le damos más espacio
                const isProminent = colIndex === 0 || col.type === 'imgText';

                return (
                  <div key={colIndex} className={`${isProminent ? "xsm:col-span-2" : "col-span-1"}`}>
                    <span className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">
                      {col.label}
                    </span>
                    <div className="text-sm">
                      <SelectTypeCell {...cellProps} tag="div" />
                    </div>
                  </div>
                );
              })}
            </div>

            {actions && (
              <div className="pt-3 flex items-center justify-end gap-2 border-t border-gray-50 dark:border-white/[0.02]">
                {actions.map((action, actionIdx) => (
                  <ActionButton key={actionIdx} action={action} rowData={row} />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};


export default TableComponent;