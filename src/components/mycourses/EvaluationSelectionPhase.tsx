import React, { useMemo } from "react";
import FilterSection from "../form/composite/FilterSection";
import Surface from "../ui/layout/Surface";
import { SelectedRowHeader } from "../common/SelectedRowHeader";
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
