import React, { useMemo } from "react";
import FilterSection from "../form/composite/FilterSection";
import Surface from "../ui/layout/Surface";
import Box from "../ui/layout/Box";
import Flex from "../ui/layout/Flex";
import Stack from "../ui/layout/Stack";
import Heading from "../ui/typography/Heading";
import Text from "../ui/typography/Text";
import ActionButton from "../common/ActionButton";
import { Icon } from "../ui/Icon";
import { BoltIcon, AngleLeftIcon, AngleRightIcon } from "../../icons";
import { GradePhaseProps } from "../../models/Components/mycourses/GradePhaseProps";
import { ColumnConfig } from "../../models/Components/tables/TableComponent";

import { getEvaluationSelectionColumns } from "../../constants/mycourses/gradeConfig";

export const EvaluationSelectionPhase: React.FC<GradePhaseProps> = ({ manager }) => {
  const { state, setState, groupEvaluations } = manager;

  const evaluationColumns = useMemo<ColumnConfig[]>(() => getEvaluationSelectionColumns(state), [state]);

  if (!state.selectedGroup) return null;

  return (
    <Surface variant="card" className="p-0 overflow-hidden mt-4">
      <FilterSection
        id="evaluation-list-phase-filter"
        isAlwaysOpen={true}
        hideClearButton={true}
        onClear={() => setState({ selectedEvaluationId: "", selectedStudent: null })}
        filterFields={[
          {
            type: "table",
            name: "evaluation_id",
            label: !state.selectedEvaluationId ? "Seleccione una Evaluación para calificar" : undefined,
            subType: "radio",
            rowKey: "id",
            data: groupEvaluations,
            columns: evaluationColumns as any,
            filterConfig: {
                searchPlaceholder: "Buscar evaluación por nombre o descripción...",
                searchFields: ["name", "description"],
            },
            renderSelected: (row: any, onClear: () => void) => {
                const currentIndex = groupEvaluations.findIndex((e) => String(e.id) === String(row.id));
                const hasPrevious = currentIndex > 0;
                const hasNext = currentIndex >= 0 && currentIndex < groupEvaluations.length - 1;

                return (
                <Box px={6} py={5} fullWidth>
                    <Flex justify="between" align="center" gap={8} className="flex-wrap">
                        {/* Info de Evaluación */}
                        <Stack spacing={0}>
                            <Heading level={3}>
                                {row.name}
                            </Heading>
                            <Text color="gray-500" size="sm">{row.description}</Text>
                        </Stack>

                        {/* Bloques de info horizontal */}
                        <Flex gap={8} align="center" flex={1} justify="end" className="flex-wrap">
                            <Stack spacing={0} className="items-end">
                                <Text color="gray-400" size="xs">Peso</Text>
                                <Text size="sm" weight="bold" className="text-brand-600">{row.weight}%</Text>
                            </Stack>
                        </Flex>

                        {/* Acciones de Navegación Rápida */}
                        <Flex gap={3} align="center" className="w-full sm:w-auto justify-center sm:justify-end mt-4 sm:mt-0">
                            <ActionButton
                                action={{
                                    name: "Anterior",
                                    variant: "outline",
                                    icon: <Icon icon={AngleLeftIcon} size={4} />,
                                    onAction: () => {
                                        if (hasPrevious) setState({ selectedEvaluationId: groupEvaluations[currentIndex - 1].id });
                                    },
                                    disabled: !hasPrevious,
                                }}
                                context={{}}
                            />
                            <ActionButton
                                action={{
                                    name: "Cambiar",
                                    variant: "primary",
                                    icon: <Icon icon={BoltIcon} size={4} />,
                                    onAction: () => {
                                        setState({ selectedEvaluationId: "", selectedStudent: null });
                                        onClear();
                                    },
                                }}
                                context={{}}
                            />
                            <ActionButton
                                action={{
                                    name: "Siguiente",
                                    variant: "outline",
                                    icon: <Icon icon={AngleRightIcon} size={4} />,
                                    onAction: () => {
                                        if (hasNext) setState({ selectedEvaluationId: groupEvaluations[currentIndex + 1].id });
                                    },
                                    disabled: !hasNext,
                                }}
                                context={{}}
                            />
                        </Flex>
                    </Flex>
                </Box>
                );
            }
          } as any
        ]}
        filterValues={{ evaluation_id: state.selectedEvaluationId }}
        onFilterChange={(name, value) => {
          if (name === "evaluation_id") {
             setState({ selectedEvaluationId: value as string, selectedStudent: null });
          }
        }}
      />
    </Surface>
  );
};
