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
import { useKeyboard } from "../../hooks/useKeybord";
import ShortcutHint from "../common/ShortcutHint";
import { useMemo } from "react";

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
  shortcut?: string; // Permite forzar una tecla (ej: "e", "d", "v")
}

interface TableComponentProps {
  data: any[];
  columns: ColumnConfig[];
  actions?: ActionConfig[];
}

const getNestedValue = (obj: any, path: string) => {
  return path.split('.').reduce((acc, part) => acc && acc[part], obj);
};

const ActionButton: React.FC<{ action: ActionConfig; rowData: any; shortcutKey?: string; isSelected?: boolean; buttonId?: string; onActionExecuted?: () => void }> = ({ action, rowData, shortcutKey, isSelected, buttonId, onActionExecuted }) => {
  const [isOpen, setIsOpen] = useState(false);
  const actionName = typeof action.name === "function" ? action.name(rowData) : action.name;

  if (action.actions && action.actions.length > 0) {
    return (
      <div className="relative inline-block mt-2 sm:mt-0">
        <Button
          id={buttonId}
          onClick={() => setIsOpen(!isOpen)}
          className={`dropdown-toggle relative text-sm font-medium text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 ${isOpen ? "bg-gray-100 dark:bg-white/[0.05]" : ""}`}
          startIcon={action.icon}
          endIcon={<ChevronDownIcon className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />}
        >
          {isSelected && shortcutKey && <ShortcutHint shortcutKey={shortcutKey} className="-top-3 -right-2" scope="table" />}
          {actionName}
        </Button>
        <Dropdown isOpen={isOpen} onClose={() => setIsOpen(false)} className="w-40 z-50">
          {action.actions.map((subAction, idx) => {
             const subActionName = typeof subAction.name === "function" ? subAction.name(rowData) : subAction.name;
             const subKey = subAction.shortcut || (subActionName && typeof subActionName === "string" ? subActionName.charAt(0).toLowerCase() : idx);
             return (
              <DropdownItem
                key={idx}
                onClick={() => {
                  if (subAction.onAction) subAction.onAction(rowData);
                  setIsOpen(false);
                  if (onActionExecuted) onActionExecuted();
                }}
              >
                <div className="flex items-center gap-2 relative">
                  {subAction.icon}
                  {subActionName}
                  {isSelected && <ShortcutHint shortcutKey={String(subKey)} className="right-0" scope="table" />}
                </div>
              </DropdownItem>
            );
          })}
        </Dropdown>
      </div>
    );
  }

  return (
    <div className="relative inline-block mt-2 sm:mt-0">
      <Button
        id={buttonId}
        onClick={() => {
          if (action.onAction) action.onAction(rowData);
          if (onActionExecuted) onActionExecuted();
        }}
        className="relative text-sm font-medium text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
        startIcon={action.icon}
      >
        {isSelected && shortcutKey && <ShortcutHint shortcutKey={shortcutKey} className="-top-3 -right-2" scope="table" />}
        {actionName}
      </Button>
    </div>
  );
};

const TableComponent: React.FC<TableComponentProps> = ({ columns, data, actions }) => {
  const [selectedRowIndex, setSelectedRowIndex] = useState<number | null>(null);

  const tableShortcuts = useMemo(() => {
    const sc: Record<string, any> = {};

    // Select row numbers (1 to 9)
    data.slice(0, 9).forEach((_, i) => {
      sc[`select-row-${i}`] = {
        key: String(i + 1),
        scope: "table",
        description: `Select row ${i + 1}`,
        handler: () => setSelectedRowIndex(i),
      };
    });

    // Arrow navigation up/down
    sc["nav-down"] = {
      key: "ArrowDown",
      scope: "table",
      description: "Next row",
      handler: () => {
        setSelectedRowIndex((curr) => {
          if (curr === null) return 0;
          return curr < data.length - 1 ? curr + 1 : curr;
        });
      },
    };
    sc["nav-up"] = {
      key: "ArrowUp",
      scope: "table",
      description: "Previous row",
      handler: () => {
        setSelectedRowIndex((curr) => {
          if (curr === null) return 0;
          return curr > 0 ? curr - 1 : curr;
        });
      },
    };

    // Selected row actions
    if (selectedRowIndex !== null && actions && data[selectedRowIndex]) {
      const visited = new Set<ActionConfig>();
      const processAction = (action: ActionConfig, idx: string) => {
        if (visited.has(action)) return;
        visited.add(action);

        const rowData = data[selectedRowIndex];
        const actionName = typeof action.name === "function" ? action.name(rowData) : action.name;
        const key = action.shortcut || (actionName && typeof actionName === "string" ? actionName.charAt(0).toLowerCase() : idx);
        
        if (action.onAction) {
          sc[`action-${idx}`] = {
            key,
            scope: "table",
            description: `Acción ${actionName || key}`,
            handler: () => action.onAction!(rowData)
          };
        } 
        
        if (action.actions && action.actions.length > 0) {
          if (!action.onAction) {
            sc[`action-${idx}`] = {
              key,
              scope: "table",
              description: `Abrir ${actionName || key}`,
              handler: () => {
                const btn = document.getElementById(`action-btn-${selectedRowIndex}-${idx}`);
                if (btn) btn.click();
              }
            };
          }

          action.actions.forEach((subAction, subIdx) => {
            processAction(subAction, `${idx}-${subIdx}`);
          });
        }
      };

      actions.forEach((action, i) => {
        processAction(action, String(i));
      });

      sc["escape-table"] = {
        key: "Escape",
        scope: "table",
        description: "Deselect row",
        handler: () => setSelectedRowIndex(null),
      };
    }

    return sc;
  }, [data, actions, selectedRowIndex]);

  const { activateThisScope } = useKeyboard({ activateScope: "table", shortcuts: tableShortcuts });

  return (
    <div 
      className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]"
      onClick={activateThisScope}
      onFocus={activateThisScope}
      tabIndex={0}
      role="region"
      aria-label="Data table, click to activate keyboard shortcuts"
    >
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
            {data.map((row, index) => {
              const isSelected = selectedRowIndex === index;
              return (
              <TableRow 
                key={index} 
                className={`transition-colors ${isSelected ? "bg-brand-50/50 dark:bg-brand-900/20" : ""}`}
              >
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

                  return (
                    <SelectTypeCell key={colIndex} {...cellProps}>
                      {colIndex === 0 && !isSelected && index < 9 && (
                        <ShortcutHint shortcutKey={String(index + 1)} className="left-1 sm:-left-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 xl:opacity-100 transition-opacity" scope="table" />
                      )}
                    </SelectTypeCell>
                  );
                })}
                {actions && (
                  <TableCell className="px-5 py-3">
                    <div className="flex items-center space-x-2">
                      {actions.map((action, actionIdx) => {
                        const actionName = typeof action.name === "function" ? action.name(row) : action.name;
                        const shortcutKey = action.shortcut || (actionName && typeof actionName === "string" ? actionName.charAt(0).toLowerCase() : ["a", "b", "c"][actionIdx] || "x");
                        return <ActionButton key={actionIdx} action={action} rowData={row} shortcutKey={shortcutKey} isSelected={isSelected} buttonId={`action-btn-${index}-${actionIdx}`} onActionExecuted={() => setSelectedRowIndex(null)} />;
                      })}
                    </div>
                  </TableCell>
                )}
              </TableRow>
            )})}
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
                  <ActionButton key={actionIdx} action={action} rowData={row} buttonId={`action-btn-${index}-${actionIdx}`} />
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