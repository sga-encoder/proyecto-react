import React, { useMemo } from "react";
import Surface from "../../../components/ui/layout/Surface";
import FilterSection from "../../../components/form/composite/FilterSection";
import { StudentGroupSelected } from "../StudentGroupSelected";
import { ColumnConfig } from "../../../models/Components/tables/TableComponent";

const groupColumns: ColumnConfig[] = [
  { label: "Grupo", key: "name", type: "text" },
  { label: "Código", key: "group_code", type: "text" },
  { label: "Asignatura", key: "subjectName", type: "text" },
  { label: "Cód. Asignatura", key: "subjectCode", type: "text" },
];

import { PhaseManagerProps } from "../../../models/Components/student/StudentComponents";

export const SeeRubricGroupPhase: React.FC<PhaseManagerProps> = ({ manager }) => {
  const { state, setState } = manager;

  const currentGroupIndex = useMemo(
    () => state.myGroups.findIndex((g: any) => String(g.id) === String(state.selectedGroupId)),
    [state.myGroups, state.selectedGroupId]
  );

  return (
    <Surface variant="card" className="p-0 overflow-hidden">
      <FilterSection
        id="see-rubric-group-filter"
        isAlwaysOpen={true}
        hideClearButton={true}
        filterFields={[
          {
            type: "table",
            name: "group_id",
            label: !state.selectedGroupId ? "Selecciona un grupo para ver sus evaluaciones" : undefined,
            subType: "radio",
            rowKey: "id",
            data: state.myGroups,
            columns: groupColumns as any,
            pagination: true,
            maxRows: 5,
            filterConfig: {
              searchPlaceholder: "Buscar grupo o asignatura...",
              searchFields: ["name", "group_code", "subjectName"],
            },
            renderSelected: (row: any, onClear: () => void) => (
              <StudentGroupSelected
                row={row}
                currentGroupIndex={currentGroupIndex}
                totalGroups={state.myGroups.length}
                onClear={onClear}
                onResetState={() => setState({ selectedGroupId: "", selectedEvaluationId: "", detailedRubric: null })}
                onPrev={() => {
                  if (currentGroupIndex > 0)
                    setState({ selectedGroupId: state.myGroups[currentGroupIndex - 1].id, selectedEvaluationId: "", detailedRubric: null });
                }}
                onNext={() => {
                  if (currentGroupIndex < state.myGroups.length - 1)
                    setState({ selectedGroupId: state.myGroups[currentGroupIndex + 1].id, selectedEvaluationId: "", detailedRubric: null });
                }}
              />
            ),
          } as any,
        ]}
        filterValues={{ group_id: state.selectedGroupId }}
        onFilterChange={(name, value) => {
          if (name === "group_id" && value && value !== state.selectedGroupId) {
            setState({ selectedGroupId: value as string, selectedEvaluationId: "", detailedRubric: null });
          }
        }}
      />
    </Surface>
  );
};
