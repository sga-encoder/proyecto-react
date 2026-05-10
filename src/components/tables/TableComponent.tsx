/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";
import SelectTypeCell from "../ui/table/SelectTypeCell";
import ShortcutHint from "../common/ShortcutHint";
import { AngleLeftIcon, AngleRightIcon, HorizontaLDots } from "../../icons";
import { useMemo, useState, useEffect } from "react";
import { ActionConfig } from "../../models/Components/common/ActionButton";
import ActionButton from "../common/ActionButton";
import { useKeyboard } from "../../hooks/useKeyboard";
import { TableComponentProps } from "../../models/Components/tables/TableComponent";
import Box from "../ui/layout/Box";
import Flex from "../ui/layout/Flex";
import Surface from "../ui/layout/Surface";
import Stack from "../ui/layout/Stack";
import Grid from "../ui/layout/Grid";
import Text from "../ui/typography/Text";
import { Icon } from "../ui/Icon";
import Button from "../ui/button/Button";

const getNestedValue = (obj: any, path: string) => {
  return path.split('.').reduce((acc, part) => acc && acc[part], obj);
};


const TableComponent: React.FC<TableComponentProps> = ({ columns, data, actions, pagination = false }) => {
  const [selectedRowIndex, setSelectedRowIndex] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 9;

  useEffect(() => {
    setCurrentPage(0);
  }, [data]);

  const paginatedData = useMemo(() => {
    if (!pagination) return data;
    const start = currentPage * itemsPerPage;
    return data.slice(start, start + itemsPerPage);
  }, [data, pagination, currentPage]);

  const totalPages = Math.ceil(data.length / itemsPerPage);

  const tableShortcuts = useMemo(() => {
    const sc: Record<string, any> = {};

    // Select row numbers (1 to 9)
    paginatedData.slice(0, 9).forEach((_, i) => {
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
          return curr < paginatedData.length - 1 ? curr + 1 : curr;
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
    if (selectedRowIndex !== null && actions && paginatedData[selectedRowIndex]) {
      const visited = new Set<ActionConfig>();
      const processAction = (action: ActionConfig, idx: string) => {
        if (visited.has(action)) return;
        visited.add(action);

        const rowData = paginatedData[selectedRowIndex];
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
  }, [paginatedData, actions, selectedRowIndex]);

  const { activateThisScope } = useKeyboard({ activateScope: "table", shortcuts: tableShortcuts });

  return (
    <Surface
      variant="card"
      onClick={activateThisScope}
      onFocus={activateThisScope}
      tabIndex={0}
      role="region"
      aria-label="Data table, click to activate keyboard shortcuts"
    >
      {/* Vista de Escritorio: Tabla */}
      <Box display="hidden" lgDisplay="block" w="full" overflow="auto">
        <Table className="min-w-full">
          <TableHeader>
            <TableRow>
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
              const isSelected = selectedRowIndex === index;
              
              // Responsive Actions Logic
              const expandedActions = actions || [];
              const collapsedActions = actions ? [{
                name: "Acciones",
                icon: <Icon icon={HorizontaLDots} size={4} />,
                iconOnly: true,
                actions: actions.reduce((acc: ActionConfig[], curr) => {
                  if (curr.actions) return [...acc, ...curr.actions];
                  return [...acc, curr];
                }, [])
              }] : [];

              return (
                <TableRow
                  key={index}
                  isSelected={isSelected}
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
                          <ShortcutHint shortcutKey={String(index + 1)} position="absolute" left={1} smLeft={-3} top="1/2" className="-translate-y-1/2 opacity-0 group-hover:opacity-100 xl:opacity-100 transition-opacity" scope="table" />
                        )}
                      </SelectTypeCell>
                    );
                  })}
                  {actions && (
                    <TableCell className="text-center px-4 py-3">
                      <Box className="flex justify-center xl:hidden">
                        {collapsedActions.map((action, actionIdx) => (
                          <ActionButton
                            key={actionIdx}
                            action={action}
                            context={row}
                            isSelected={isSelected}
                            id={`action-btn-collapsed-${index}-${actionIdx}`}
                            shortcutScope="table"
                            onActionExecuted={() => setSelectedRowIndex(null)}
                            variant="primary"
                          />
                        ))}
                      </Box>
                      
                      {/* Full actions for extra large screens */}
                      <Flex className="hidden xl:flex" variant="row-xs" justify="center">
                        {expandedActions.map((action, actionIdx) => {
                          const actionName = typeof action.name === "function" ? action.name(row) : action.name;
                          const shortcutKey = action.shortcut || (actionName && typeof actionName === "string" ? actionName.charAt(0).toLowerCase() : ["a", "b", "c"][actionIdx] || "x");
                          return (
                            <ActionButton
                              key={actionIdx}
                              action={action}
                              context={row}
                              shortcutKey={shortcutKey}
                              isSelected={isSelected}
                              id={`action-btn-expanded-${index}-${actionIdx}`}
                              shortcutScope="table"
                              onActionExecuted={() => setSelectedRowIndex(null)}
                              textColor="blue-600"
                              hoverColor="blue-800"
                              darkColor="blue-400"
                              darkHoverColor="blue-300"
                            />
                          );
                        })}
                      </Flex>
                    </TableCell>
                  )}
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </Box>

      {/* Vista Móvil: Tarjetas */}
      <Stack gap={0} lgDisplay="hidden" className="divide-y divide-gray-100 dark:divide-white/[0.05]">
        {paginatedData.map((row, index) => (
          <Stack key={index} p={4} spacing={3}>
            <Grid cols={1} smCols={2} gapY={3} gapX={4}>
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

                const isProminent = colIndex === 0 || col.type === 'imgText';

                return (
                  <Box key={colIndex} colSpan={isProminent ? 2 : 1}>
                    <Text weight="semibold" transform="uppercase" color="muted" mb={1} tracking="wider" size="10px">
                      {col.label}
                    </Text>
                    <Box size="sm">
                      <SelectTypeCell {...cellProps} tag="div" />
                    </Box>
                  </Box>
                );
              })}
            </Grid>

            <Flex pt={3} align="center" justify="end" gap={2} borderTop borderColor="gray-50" darkBorderColor="white/[0.02]">
              {actions?.map((action, actionIdx) => (
                <ActionButton
                  key={actionIdx}
                  action={action}
                  context={row}
                  id={`action-btn-${index}-${actionIdx}`}
                  textColor="brand-600"
                  hoverColor="brand-800"
                  darkColor="brand-400"
                  darkHoverColor="brand-300"
                />
              ))}
            </Flex>
          </Stack>
        ))}
      </Stack>

      {/* Pagination Controls */}
      {pagination && totalPages > 1 && (
        <Flex align="center" justify="between" px={6} py={4} borderTop borderColor="gray-100" darkBorderColor="white/[0.05]">
          <Flex gap={1}>
            <Text size="sm" color="muted" p={1}>Mostrando</Text>
            <Text weight="medium" color="default" tag="span" p={1}>{(currentPage * itemsPerPage) + 1}</Text>
            <Text size="sm" color="muted" p={1}>a</Text>
            <Text weight="medium" color="default" tag="span" p={1}>{Math.min((currentPage + 1) * itemsPerPage, data.length)}</Text>
            <Text size="sm" color="muted" p={1}>de</Text>
            <Text weight="medium" color="default" tag="span" p={1}>{data.length}</Text>
            <Text size="sm" color="muted" p={1}>registros</Text>
          </Flex>
          <Flex gap={2}>
            {/* First Page */}
            <Button
              variant="outline"
              size="sm"
              px={2}
              disabled={currentPage === 0}
              onClick={() => setCurrentPage(0)}
            >
              <Flex gap={-1} align="center">
                <Icon icon={AngleLeftIcon} size={4} />
                <Icon icon={AngleLeftIcon} size={4} className="-ml-2" />
              </Flex>
            </Button>

            {/* Previous Page */}
            <Button
              variant="outline"
              size="sm"
              px={2}
              disabled={currentPage === 0}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              <Icon icon={AngleLeftIcon} size={4} />
            </Button>

            <Flex gap={1}>
              {(() => {
                const maxVisible = 5;
                let startPage = Math.max(0, currentPage - Math.floor(maxVisible / 2));
                let endPage = Math.min(totalPages - 1, startPage + maxVisible - 1);

                if (endPage - startPage < maxVisible - 1) {
                  startPage = Math.max(0, endPage - maxVisible + 1);
                }

                const pages = [];
                for (let i = startPage; i <= endPage; i++) {
                  pages.push(
                    <Button
                      key={i}
                      variant={currentPage === i ? "primary" : "outline"}
                      size="sm"
                      px={3}
                      py={1}
                      onClick={() => setCurrentPage(i)}
                    >
                      {i + 1}
                    </Button>
                  );
                }
                return pages;
              })()}
            </Flex>

            {/* Next Page */}
            <Button
              variant="outline"
              size="sm"
              px={2}
              disabled={currentPage === totalPages - 1}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              <Icon icon={AngleRightIcon} size={4} />
            </Button>

            {/* Last Page */}
            <Button
              variant="outline"
              size="sm"
              px={2}
              disabled={currentPage === totalPages - 1}
              onClick={() => setCurrentPage(totalPages - 1)}
            >
              <Flex gap={-1} align="center">
                <Icon icon={AngleRightIcon} size={4} />
                <Icon icon={AngleRightIcon} size={4} className="-ml-2" />
              </Flex>
            </Button>
          </Flex>
        </Flex>
      )}
    </Surface>
  );
};


export default TableComponent;