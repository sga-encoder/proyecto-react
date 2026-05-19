import React, { useMemo } from "react";
import Surface from "../../../components/ui/layout/Surface";
import FilterSection from "../../../components/form/composite/FilterSection";
import { StudentEvaluationSelected } from "../StudentEvaluationSelected";
import { ColumnConfig } from "../../../models/Components/tables/TableComponent";

const evaluationColumns: ColumnConfig[] = [
  { label: "Evaluación", key: "name", type: "text" },
  { label: "Descripción", key: "description", type: "text" },
  {
    label: "Peso (%)",
    key: "weight",
    type: "text",
    render: (row: any) => `${row.weight}%`,
  },
];

import { PhaseManagerProps } from "../../../models/Components/student/StudentComponents";

export const SeeRubricEvaluationPhase: React.FC<PhaseManagerProps> = ({ manager }) => {
  const { state, setState, groupEvaluations } = manager;

  const currentEvalIndex = useMemo(
    () => groupEvaluations.findIndex((e: any) => String(e.id) === String(state.selectedEvaluationId)),
    [groupEvaluations, state.selectedEvaluationId]
  );

  if (!state.selectedGroupId) return null;

  return (
    <Surface variant="card" className="p-0 overflow-hidden">
      <FilterSection
        id="see-rubric-evaluation-filter"
        isAlwaysOpen={true}
        hideClearButton={true}
        filterFields={[
          {
            type: "table",
            name: "evaluation_id",
            label: !state.selectedEvaluationId ? "Selecciona una evaluación para ver su rúbrica" : undefined,
            subType: "radio",
            rowKey: "id",
            data: groupEvaluations,
            columns: evaluationColumns as any,
            filterConfig: {
              searchPlaceholder: "Buscar evaluación...",
              searchFields: ["name", "description"],
            },
            renderSelected: (row: any, onClear: () => void) => (
              <StudentEvaluationSelected
                row={row}
                currentEvalIndex={currentEvalIndex}
                totalEvaluations={groupEvaluations.length}
                onClear={onClear}
                onResetState={() => setState({ selectedEvaluationId: "", detailedRubric: null })}
                onPrev={() => {
                  if (currentEvalIndex > 0)
                    setState({ selectedEvaluationId: groupEvaluations[currentEvalIndex - 1].id, detailedRubric: null });
                }}
                onNext={() => {
                  if (currentEvalIndex < groupEvaluations.length - 1)
                    setState({ selectedEvaluationId: groupEvaluations[currentEvalIndex + 1].id, detailedRubric: null });
                }}
              />
            ),
          } as any,
        ]}
        filterValues={{ evaluation_id: state.selectedEvaluationId }}
        onFilterChange={(name, value) => {
          if (name === "evaluation_id") {
            setState({ selectedEvaluationId: value as string, detailedRubric: null });
          }
        }}
      />
    </Surface>
  );
};
