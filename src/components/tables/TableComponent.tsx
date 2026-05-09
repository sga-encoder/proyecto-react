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
import { useMemo, useState } from "react";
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

const getNestedValue = (obj: any, path: string) => {
  return path.split('.').reduce((acc, part) => acc && acc[part], obj);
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
    <Surface
      variant="card"
      onClick={activateThisScope}
      onFocus={activateThisScope}
      tabIndex={0}
      role="region"
      aria-label="Data table, click to activate keyboard shortcuts"
    >
      {/* Vista de Escritorio: Tabla */}
      <Box display="hidden" lgDisplay="block" maxW="full" overflow="auto">
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map((col, index) => (
                <TableCell
                  key={index}
                  isHeader
                >
                  {col.label}
                </TableCell>
              ))}
              {actions && (
                <TableCell
                  isHeader
                >
                  Actions
                </TableCell>
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((row, index) => {
              const isSelected = selectedRowIndex === index;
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
                    <TableCell>
                    <Flex align="center" gap={2}>
                        {actions?.map((action, actionIdx) => {
                          const actionName = typeof action.name === "function" ? action.name(row) : action.name;
                          const shortcutKey = action.shortcut || (actionName && typeof actionName === "string" ? actionName.charAt(0).toLowerCase() : ["a", "b", "c"][actionIdx] || "x");
                          return (
                            <ActionButton
                              key={actionIdx}
                              action={action}
                              context={row}
                              shortcutKey={shortcutKey}
                              isSelected={isSelected}
                              id={`action-btn-${index}-${actionIdx}`}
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
        {data.map((row, index) => (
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
    </Surface>
  );
};


export default TableComponent;