/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow
} from "../ui/table";
import SelectTypeCell from "../ui/table/SelectTypeCell";
import Checkbox from "../ui/form/input/Checkbox";
import Radio from "../ui/form/input/Radio";
import ShortcutHint from "../common/ShortcutHint";
import { AngleLeftIcon, AngleRightIcon, HorizontaLDots } from "../../icons";
import { useMemo, useState, useEffect } from "react";
import { ActionConfig } from "../../models/Components/common/ActionButton";
import ActionButton from "../common/ActionButton";
import { useKeyboard } from "../../hooks/useKeyboard";
import { useKeyboardContext } from "../../context/KeyboardContext";
import { TableComponentProps, ColumnConfig } from "../../models/Components/tables/TableComponent";
export type { ColumnConfig };
import Box from "../ui/layout/Box";
import Flex from "../ui/layout/Flex";
import Surface from "../ui/layout/Surface";
import { Icon } from "../ui/Icon";
import Button from "../ui/button/Button";

const EMPTY_ARRAY: any[] = [];

const TableComponent: React.FC<TableComponentProps> = ({ 
  columns, 
  data, 
  actions, 
  pagination = false,
  selectionMode = "none",
  selectedRows = EMPTY_ARRAY,
  onSelectionChange,
  rowKey = "id",
  maxRows = 9,
  summaryRow,
  shortcutScope
}) => {
  const [selectedRowIndex, setSelectedRowIndex] = useState<number | null>(null);

  // Helper to compare values (handles objects and primitives)
  const areValuesEqual = (a: any, b: any) => {
    if (a === b) return true;
    if (a && b && typeof a === 'object' && typeof b === 'object') {
      try {
        return JSON.stringify(a) === JSON.stringify(b);
      } catch (e) {
        return false;
      }
    }
    return String(a) === String(b);
  };

  const getNestedValue = (obj: any, path: string) => {
    if (!path || !obj) return undefined;
    return path.split('.').reduce((acc, part) => acc && acc[part], obj);
  };

  const getRowId = (row: any, index: number) => {
    if (typeof rowKey === 'function') return rowKey(row);
    
    if (Array.isArray(rowKey)) {
        return rowKey.reduce((acc: any, k: string) => {
            acc[k] = getNestedValue(row, k);
            return acc;
        }, {});
    }

    const val = getNestedValue(row, rowKey as string);
    return val !== undefined ? val : index;
  };

  const isRowSelected = (row: any, index: number) => {
    const id = getRowId(row, index);
    return selectedRows.some((r: any, i: number) => areValuesEqual(getRowId(r, i), id));
  };

  const handleSelectRow = (row: any, index: number, checked: boolean) => {
    setSelectedRowIndex(checked ? index : null);
    if (!onSelectionChange) return;
    
    if (selectionMode === "single") {
      onSelectionChange(checked ? [row] : []);
    } else if (selectionMode === "multiple") {
      const id = getRowId(row, index);
      if (checked) {
        onSelectionChange([...selectedRows, row]);
      } else {
        onSelectionChange(selectedRows.filter((r: any, i: number) => getRowId(r, i) !== id));
      }
    }
  };

  const handleSelectAll = (checked: boolean) => {
    if (!onSelectionChange || selectionMode !== "multiple") return;
    if (checked) {
      onSelectionChange([...data]); 
    } else {
      onSelectionChange([]);
    }
  };
  
  const allSelected = data.length > 0 && selectedRows.length === data.length;
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = maxRows;

  useEffect(() => {
    setCurrentPage(0);
    setSelectedRowIndex(null);
  }, [data]);

  const { activeScope } = useKeyboardContext();
  const currentScope = shortcutScope || "table";

  useEffect(() => {
    if (activeScope !== currentScope) {
      setSelectedRowIndex(null);
    }
  }, [activeScope, currentScope]);

  const paginatedData = useMemo(() => {
    if (!pagination) return data;
    const start = currentPage * itemsPerPage;
    return data.slice(start, start + itemsPerPage);
  }, [data, pagination, currentPage]);

  const totalPages = Math.ceil(data.length / itemsPerPage);

  const tableShortcuts = useMemo(() => {
    const sc: Record<string, any> = {};
    const scopeName = shortcutScope || "table";
    const prefix = shortcutScope ? `${shortcutScope}-` : "";

    // Select row numbers (1 to 9)
    paginatedData.slice(0, 9).forEach((row, i) => {
      sc[`${prefix}select-row-${i}`] = {
        key: String(i + 1),
        scope: scopeName,
        description: `Select row ${i + 1}`,
        handler: () => {
          setSelectedRowIndex(i);
          if (onSelectionChange && selectionMode !== "none") {
            if (selectionMode === "single") {
              onSelectionChange([row]);
            } else if (selectionMode === "multiple") {
              onSelectionChange([...selectedRows, row]);
            }
          }
        },
      };
    });

    // Arrow navigation up/down
    sc[`${prefix}nav-down`] = {
      key: "ArrowDown",
      scope: scopeName,
      description: "Next row",
      handler: () => {
        setSelectedRowIndex((curr) => {
          if (curr === null) return 0;
          return curr < paginatedData.length - 1 ? curr + 1 : curr;
        });
      },
    };
    sc[`${prefix}nav-up`] = {
      key: "ArrowUp",
      scope: scopeName,
      description: "Previous row",
      handler: () => {
        setSelectedRowIndex((curr) => {
          if (curr === null) return 0;
          return curr > 0 ? curr - 1 : curr;
        });
      },
    };

    // Selected row actions
    if (selectedRowIndex !== null && actions && paginatedData[selectedRowIndex]) {
      const visited = new Set<ActionConfig>();
      const processAction = (action: ActionConfig, idx: string) => {
        if (visited.has(action)) return;
        visited.add(action);

        const rowData = paginatedData[selectedRowIndex];
        const actionName = typeof action.name === "function" ? action.name(rowData) : action.name;
        const key = action.shortcut || (actionName && typeof actionName === "string" ? actionName.charAt(0).toLowerCase() : idx);

        if (action.onAction) {
          sc[`${prefix}action-${idx}`] = {
            key,
            scope: scopeName,
            description: `Acción ${actionName || key}`,
            handler: () => action.onAction!(rowData)
          };
        }

        if (action.actions && action.actions.length > 0) {
          if (!action.onAction) {
            sc[`${prefix}action-${idx}`] = {
              key,
              scope: scopeName,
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

      sc[`${prefix}escape-table`] = {
        key: "Escape",
        scope: scopeName,
        description: "Deselect row",
        handler: () => setSelectedRowIndex(null),
      };
    }

    return sc;
  }, [paginatedData, actions, selectedRowIndex, shortcutScope, onSelectionChange, selectionMode, selectedRows]);

  const { activateThisScope } = useKeyboard({ activateScope: shortcutScope || "table", shortcuts: tableShortcuts });

  return (
    <Surface
      variant="card"
      onClick={activateThisScope}
      onFocus={activateThisScope}
      tabIndex={0}
      role="region"
      aria-label="Data table, click to activate keyboard shortcuts"
      id={shortcutScope}
    >
      {/* Desktop: tabla normal, oculta en móvil */}
      <Box display="hidden" lgDisplay="block" w="full">
        <Box w="full" className="overflow-x-auto overflow-y-visible">
        <Table className="min-w-full">
          <TableHeader>
            <TableRow>
              {selectionMode !== "none" && (
                <TableCell
                  isHeader
                  className="px-4 py-3 text-center whitespace-nowrap w-[50px]"
                >
                  {selectionMode === "multiple" ? (
                    <Checkbox
                      checked={allSelected}
                      onChange={handleSelectAll}
                      id="select-all"
                      label=""
                    />
                  ) : null}
                </TableCell>
              )}
              {columns.map((col, index) => (
                <TableCell
                  key={index}
                  isHeader
                  className="px-4 py-3 text-center whitespace-nowrap"
                >
                  {col.label}
                </TableCell>
              ))}
              {actions && (
                <TableCell
                  isHeader
                  className="text-center px-4 py-3 whitespace-nowrap w-[15%] min-w-[140px]"
                >
                  Acciones
                </TableCell>
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedData.map((row, index) => {
              const isSelected = selectedRowIndex === index || isRowSelected(row, index);

              // Flatten all leaf actions (direct + nested)
              const flatActions: ActionConfig[] = (actions || []).flatMap((a) =>
                a.onAction ? [a] : (a.actions || [])
              );
              const INLINE_THRESHOLD = 4;
              const MAX_VISIBLE = 3;
              // Fallback variant: use the first action that has one, or 'outline'
              const fallbackVariant = flatActions.find((a) => a.variant)?.variant ?? "outline";
              const resolveVariant = (a: ActionConfig) => a.variant ?? fallbackVariant;
              // If no config defines a variant, add visible color to icons
              const hasExplicitVariant = flatActions.some((a) => a.variant);
              const colorProps = hasExplicitVariant ? {} : {
                textColor: "blue-600",
                hoverColor: "blue-800",
                darkColor: "blue-400",
                darkHoverColor: "blue-300",
              };

              return (
                <TableRow 
                  key={index} 
                  isSelected={isSelected}
                  className={selectionMode !== "none" ? "cursor-pointer hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors" : ""}
                  onClick={(e) => {
                    if ((e.target as HTMLElement).closest("input, button, a")) return;
                    if (selectionMode === "none") return;
                    const currentlySelected = isRowSelected(row, index);
                    if (selectionMode === "single") {
                      if (!currentlySelected) handleSelectRow(row, index, true);
                    } else {
                      handleSelectRow(row, index, !currentlySelected);
                    }
                  }}
                >
                  {selectionMode !== "none" && (
                    <TableCell className="px-4 py-3 text-center">
                      {selectionMode === "multiple" ? (
                        <Checkbox
                          checked={isRowSelected(row, index)}
                          onChange={(checked) => handleSelectRow(row, index, checked)}
                          id={`select-row-${index}`}
                          label=""
                        />
                      ) : (
                        <Radio
                          checked={isRowSelected(row, index)}
                          onChange={() => handleSelectRow(row, index, true)}
                          value={String(getRowId(row, index))}
                          id={`select-row-${index}`}
                          name="table-selection"
                          label=""
                        />
                      )}
                    </TableCell>
                  )}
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
                      case "badgeList": cellProps.list = value; break;
                      case "inputText":
                      case "inputNumber":
                      case "inputTextArea":
                      case "inputSelect":
                        cellProps = { ...cellProps, ...(typeof value === "object" ? value : { value }) };
                        break;
                      case "custom":
                        cellProps.content = value;
                        break;
                    }
                    return (
                      <SelectTypeCell key={colIndex} {...cellProps}>
                        {colIndex === 0 && !isSelected && index < 9 && (
                          <ShortcutHint shortcutKey={String(index + 1)} position="absolute" left={1} smLeft={-3} top="1/2" className="-translate-y-1/2 opacity-0 group-hover:opacity-100 xl:opacity-100 transition-opacity" scope={shortcutScope || "table"} />
                        )}
                      </SelectTypeCell>
                    );
                  })}
                  {actions && (
                    <TableCell className="text-center px-4 py-3">
                      <Flex justify="center" align="center" gap={1}>
                        {/* If user has manually nested actions (like HorizontalDots), respect that structure */}
                        {(actions || []).some(a => a.actions && a.actions.length > 0) ? (
                          (actions || []).map((action, i) => (
                            <ActionButton
                              key={i}
                              action={{ ...action, iconOnly: true }}
                              context={row}
                              isSelected={isSelected}
                              id={`action-btn-${index}-${i}`}
                              shortcutScope={shortcutScope || "table"}
                              variant={resolveVariant(action)}
                              size="sm"
                              {...colorProps}
                              onActionExecuted={() => setSelectedRowIndex(null)}
                            />
                          ))
                        ) : flatActions.length <= INLINE_THRESHOLD ? (
                          flatActions.map((action, i) => (
                            <ActionButton
                              key={i}
                              action={{ ...action, iconOnly: true }}
                              context={row}
                              isSelected={isSelected}
                              id={`action-btn-${index}-${i}`}
                              shortcutScope={shortcutScope || "table"}
                              variant={resolveVariant(action)}
                              size="sm"
                              {...colorProps}
                              onActionExecuted={() => setSelectedRowIndex(null)}
                            />
                          ))
                        ) : (
                          <>
                            {flatActions.slice(0, MAX_VISIBLE).map((action, i) => (
                              <ActionButton
                                key={i}
                                action={{ ...action, iconOnly: true }}
                                context={row}
                                isSelected={isSelected}
                                id={`action-btn-${index}-${i}`}
                                shortcutScope={shortcutScope || "table"}
                                variant={resolveVariant(action)}
                                size="sm"
                                {...colorProps}
                                onActionExecuted={() => setSelectedRowIndex(null)}
                              />
                            ))}
                            <ActionButton
                              action={{
                                icon: <Icon icon={HorizontaLDots} size={4} />,
                                iconOnly: true,
                                actions: flatActions.slice(MAX_VISIBLE),
                              }}
                              context={row}
                              isSelected={isSelected}
                              id={`action-btn-${index}-more`}
                              shortcutScope={shortcutScope || "table"}
                              variant={fallbackVariant}
                              size="sm"
                              {...colorProps}
                              onActionExecuted={() => setSelectedRowIndex(null)}
                            />
                          </>
                        )}
                      </Flex>
                    </TableCell>
                  )}
                </TableRow>
              );
            })}
            {summaryRow && (
              <TableRow className="bg-brand-50/30 dark:bg-brand-950/20 font-bold border-t-2 border-brand-200 dark:border-brand-800">
                {selectionMode !== "none" && <TableCell />}
                {columns.map((col, colIndex) => {
                  const value = col.render
                    ? col.render(summaryRow)
                    : (getNestedValue(summaryRow, col.key) ?? col.default);
                  let cellProps: any = { type: col.type };
                  switch (col.type) {
                    case "text": cellProps.text = value; break;
                    case "imgText": cellProps = { ...cellProps, ...value }; break;
                    case "multiImg": cellProps.images = value; break;
                    case "status": cellProps = { ...cellProps, ...(typeof value === "object" ? value : { status: value, text: value }) }; break;
                    case "date": cellProps.date = value; break;
                    case "badgeList": cellProps.list = value; break;
                    case "inputText":
                    case "inputNumber":
                    case "inputTextArea":
                    case "inputSelect":
                      cellProps = { ...cellProps, ...(typeof value === "object" ? value : { value }) };
                      break;
                    case "custom":
                      cellProps.content = value;
                      break;
                  }
                  return (
                    <SelectTypeCell key={colIndex} {...cellProps} />
                  );
                })}
                {actions && <TableCell />}
              </TableRow>
            )}
          </TableBody>
        </Table>
        </Box>
      </Box>

      {/* Móvil: tarjetas con scroll horizontal */}
      <Box lgDisplay="hidden" w="full" className="overflow-x-auto">
        <div className="flex flex-row gap-3 p-4 w-max">
          {paginatedData.map((row, index) => {
            const flatActions: ActionConfig[] = (actions || []).flatMap((a) =>
              a.onAction ? [a] : (a.actions || [])
            );
            const INLINE_THRESHOLD = 4;
            const MAX_VISIBLE = 3;
            const fallbackVariant = flatActions.find((a) => a.variant)?.variant ?? "outline";
            const resolveVariant = (a: ActionConfig) => a.variant ?? fallbackVariant;
            const hasExplicitVariant = flatActions.some((a) => a.variant);
            const cardColorProps = hasExplicitVariant ? {} : {
              textColor: "brand-600",
              hoverColor: "brand-800",
              darkColor: "brand-400",
              darkHoverColor: "brand-300",
            };
            return (
              <div
                key={index}
                className={`flex-shrink-0 w-64 rounded-xl border ${isRowSelected(row, index) ? "border-brand-500 bg-brand-50/50 dark:bg-brand-900/20" : "border-gray-200 dark:border-white/[0.05] bg-white dark:bg-gray-900"} p-4 flex flex-col gap-3 shadow-theme-xs ${selectionMode !== "none" ? "cursor-pointer hover:border-brand-300 transition-colors" : ""}`}
                onClick={(e) => {
                  if ((e.target as HTMLElement).closest("input, button, a")) return;
                  if (selectionMode === "none") return;
                  const currentlySelected = isRowSelected(row, index);
                  if (selectionMode === "single") {
                    if (!currentlySelected) handleSelectRow(row, index, true);
                  } else {
                    handleSelectRow(row, index, !currentlySelected);
                  }
                }}
              >
                {/* Selection */}
                {selectionMode !== "none" && (
                  <div>
                    {selectionMode === "multiple" ? (
                      <Checkbox
                        checked={isRowSelected(row, index)}
                        onChange={(checked) => handleSelectRow(row, index, checked)}
                        id={`mobile-select-row-${index}`}
                        label="Seleccionar"
                      />
                    ) : (
                      <Radio
                        checked={isRowSelected(row, index)}
                        onChange={() => handleSelectRow(row, index, true)}
                        value={String(getRowId(row, index))}
                        id={`mobile-select-row-${index}`}
                        name="table-selection"
                        label="Seleccionar"
                      />
                    )}
                  </div>
                )}

                {/* Fields */}
                <div className="flex flex-col gap-2 flex-1">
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
                      case "badgeList": cellProps.list = value; break;
                      case "inputText":
                      case "inputNumber":
                      case "inputTextArea":
                      case "inputSelect":
                        cellProps = { ...cellProps, ...(typeof value === "object" ? value : { value }) };
                        break;
                      case "custom":
                        cellProps.content = value;
                        break;
                    }
                    return (
                      <div key={colIndex}>
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-0.5">
                          {col.label}
                        </p>
                        <SelectTypeCell {...cellProps} tag="div" />
                      </div>
                    );
                  })}
                </div>

                {/* Actions */}
                {actions && (
                  <div className="pt-3 border-t border-gray-100 dark:border-white/[0.04] flex justify-end gap-1">
                    {flatActions.length <= INLINE_THRESHOLD ? (
                      flatActions.map((action, i) => (
                        <ActionButton
                          key={i}
                          action={{ ...action, iconOnly: true }}
                          context={row}
                          id={`mobile-action-btn-${index}-${i}`}
                          shortcutScope={shortcutScope || "table"}
                          variant={resolveVariant(action)}
                          size="sm"
                          {...cardColorProps}
                          onActionExecuted={() => setSelectedRowIndex(null)}
                        />
                      ))
                    ) : (
                      <>
                        {flatActions.slice(0, MAX_VISIBLE).map((action, i) => (
                          <ActionButton
                            key={i}
                            action={{ ...action, iconOnly: true }}
                            context={row}
                            id={`mobile-action-btn-${index}-${i}`}
                            shortcutScope={shortcutScope || "table"}
                            variant={resolveVariant(action)}
                            size="sm"
                            {...cardColorProps}
                            onActionExecuted={() => setSelectedRowIndex(null)}
                          />
                        ))}
                        <ActionButton
                          action={{
                            icon: <Icon icon={HorizontaLDots} size={4} />,
                            iconOnly: true,
                            actions: flatActions.slice(MAX_VISIBLE),
                          }}
                          context={row}
                          id={`mobile-action-btn-${index}-more`}
                          shortcutScope={shortcutScope || "table"}
                          variant={fallbackVariant}
                          size="sm"
                          {...cardColorProps}
                          onActionExecuted={() => setSelectedRowIndex(null)}
                        />
                      </>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Box>
      {pagination && totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 sm:px-6 py-4 border-t border-gray-100 dark:border-white/[0.05]">
          {/* Contador - oculto en móvil muy pequeño, centrado en sm */}
          <p className="hidden sm:block text-sm text-gray-500 dark:text-gray-400 shrink-0">
            Mostrando{" "}
            <span className="font-medium text-gray-700 dark:text-gray-300">{(currentPage * itemsPerPage) + 1}</span>
            {" "}a{" "}
            <span className="font-medium text-gray-700 dark:text-gray-300">{Math.min((currentPage + 1) * itemsPerPage, data.length)}</span>
            {" "}de{" "}
            <span className="font-medium text-gray-700 dark:text-gray-300">{data.length}</span>
            {" "}registros
          </p>

          {/* Controles de página */}
          <div className="flex items-center gap-1 flex-wrap justify-center">
            {/* Primera página */}
            <Button variant="outline" size="sm" px={2} disabled={currentPage === 0} onClick={() => setCurrentPage(0)}>
              <Flex gap={-1} align="center">
                <Icon icon={AngleLeftIcon} size={4} />
                <Icon icon={AngleLeftIcon} size={4} className="-ml-2" />
              </Flex>
            </Button>
            {/* Página anterior */}
            <Button variant="outline" size="sm" px={2} disabled={currentPage === 0} onClick={() => setCurrentPage(currentPage - 1)}>
              <Icon icon={AngleLeftIcon} size={4} />
            </Button>

            <div className="flex gap-1">
              {(() => {
                const maxVisible = 3;
                let startPage = Math.max(0, currentPage - Math.floor(maxVisible / 2));
                let endPage = Math.min(totalPages - 1, startPage + maxVisible - 1);
                if (endPage - startPage < maxVisible - 1) startPage = Math.max(0, endPage - maxVisible + 1);
                const pages = [];
                for (let i = startPage; i <= endPage; i++) {
                  pages.push(
                    <Button key={i} variant={currentPage === i ? "primary" : "outline"} size="sm" px={3} py={1} onClick={() => setCurrentPage(i)}>
                      {i + 1}
                    </Button>
                  );
                }
                return pages;
              })()}
            </div>

            {/* Página siguiente */}
            <Button variant="outline" size="sm" px={2} disabled={currentPage === totalPages - 1} onClick={() => setCurrentPage(currentPage + 1)}>
              <Icon icon={AngleRightIcon} size={4} />
            </Button>
            {/* Última página */}
            <Button variant="outline" size="sm" px={2} disabled={currentPage === totalPages - 1} onClick={() => setCurrentPage(totalPages - 1)}>
              <Flex gap={-1} align="center">
                <Icon icon={AngleRightIcon} size={4} />
                <Icon icon={AngleRightIcon} size={4} className="-ml-2" />
              </Flex>
            </Button>
          </div>
        </div>
      )}
    </Surface>
  );
};


export default TableComponent;