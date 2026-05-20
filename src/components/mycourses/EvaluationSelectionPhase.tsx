import React, { useMemo } from "react";
import FilterSection from "../form/composite/FilterSection";
import Surface from "../ui/layout/Surface";
import { SelectedRowHeader } from "../common/SelectedRowHeader";
import { GradePhaseProps } from "../../models/Components/mycourses/GradePhaseProps";
import { ColumnConfig } from "../../models/Components/tables/TableComponent";
import { useKeyboardContext } from "../../context/KeyboardContext";
import { cn } from "../ui/utils/propMapper";

import { getEvaluationSelectionColumns } from "../../constants/mycourses/gradeConfig";

export const EvaluationSelectionPhase: React.FC<GradePhaseProps> = ({ manager, shortcutScope = "phase-2" }) => {
  const { state, setState, groupEvaluations } = manager;
  const { activeScope, isShortcutMode } = useKeyboardContext();
  const isActive = isShortcutMode && activeScope === shortcutScope;

  const evaluationColumns = useMemo<ColumnConfig[]>(() => getEvaluationSelectionColumns(state), [state]);

  if (!state.selectedGroup) return null;

  return (
    <Surface 
      variant="card" 
      className={cn(
        "p-0 overflow-hidden mt-4 transition-all duration-200",
        isActive && "ring-2 ring-brand-500 dark:ring-brand-400 border-brand-500 dark:border-brand-400 shadow-md shadow-brand-500/10"
      )}
    >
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
            pagination: true,
            maxRows: 5,
            shortcutScope: shortcutScope,
            renderSelected: (row: any, onClear: () => void) => {
                const currentIndex = groupEvaluations.findIndex((e) => String(e.id) === String(row.id));
                const hasPrevious = currentIndex > 0;
                const hasNext = currentIndex >= 0 && currentIndex < groupEvaluations.length - 1;

                return (
                  <SelectedRowHeader
                    title={row.name}
                    subtitle={row.description}
                    avatar={{ seed: String(row.id), mode: "evaluation" }}
                    details={[{ label: "Peso", value: `${row.weight}%` }]}
                    onClear={() => {
                      setState({ selectedEvaluationId: "", selectedStudent: null });
                      onClear();
                    }}
                    clearText="Cambiar"
                    clearOnEscape={true}
                    navigation={{
                      onPrev: () => {
                        if (hasPrevious) setState({ selectedEvaluationId: groupEvaluations[currentIndex - 1].id });
                      },
                      onNext: () => {
                        if (hasNext) setState({ selectedEvaluationId: groupEvaluations[currentIndex + 1].id });
                      },
                      hasPrev: hasPrevious,
                      hasNext: hasNext,
                    }}
                  />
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
