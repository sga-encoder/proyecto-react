import React, { useMemo } from "react";
import Surface from "../../../components/ui/layout/Surface";
import Text from "../../../components/ui/typography/Text";
import FilterSection from "../../../components/form/composite/FilterSection";
import { StudentEvaluationSelected } from "../StudentEvaluationSelected";
import { ColumnConfig } from "../../../models/Components/tables/TableComponent";
import { PhaseManagerProps } from "../../../models/Components/student/StudentComponents";

const statusLabel: Record<string, { label: string; cls: string }> = {
  SENT:  { label: "Enviada",   cls: "bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300" },
  DRAFT: { label: "Borrador",  cls: "bg-amber-100 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300" },
};

const evaluationColumns: ColumnConfig[] = [
  { label: "Evaluación", key: "name", type: "text" },
  { label: "Descripción", key: "description", type: "text" },
  {
    label: "Peso (%)", key: "weight", type: "text",
    render: (row: any) => `${row.weight}%`,
  },
  {
    label: "Nota", key: "grade", type: "text",
    render: (row: any) =>
      row.grade
        ? <Text weight="bold" className="text-brand-600 dark:text-brand-400">{row.grade.final_score?.toFixed(2) ?? "—"}</Text>
        : <Text color="gray-400" size="sm">Sin calificar</Text>,
  },
  {
    label: "Estado", key: "status", type: "text",
    render: (row: any) => {
      if (!row.grade) return <Text color="gray-400" size="sm">—</Text>;
      const s = statusLabel[row.grade.status] ?? { label: row.grade.status, cls: "bg-gray-100 text-gray-600" };
      return <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${s.cls}`}>{s.label}</span>;
    },
  },
];

export const MyGradesEvaluationPhase: React.FC<PhaseManagerProps> = ({ manager }) => {
  const { state, setState, groupEvaluations } = manager;

  const currentEvalIndex = useMemo(
    () => groupEvaluations.findIndex((e: any) => String(e.id) === String(state.selectedEvaluationId)),
    [groupEvaluations, state.selectedEvaluationId]
  );

  if (!state.selectedGroupId) return null;

  return (
    <Surface variant="card" className="p-0 overflow-hidden">
      <FilterSection
        id="my-grades-evaluation-filter"
        isAlwaysOpen={true}
        hideClearButton={true}
        filterFields={[
          {
            type: "table",
            name: "evaluation_id",
            label: !state.selectedEvaluationId ? "Selecciona una evaluación para ver el detalle de tu nota" : undefined,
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
                onResetState={() => setState({ selectedEvaluationId: "", gradeDetail: null })}
                onPrev={() => {
                  if (currentEvalIndex > 0)
                    setState({ selectedEvaluationId: groupEvaluations[currentEvalIndex - 1].id, gradeDetail: null });
                }}
                onNext={() => {
                  if (currentEvalIndex < groupEvaluations.length - 1)
                    setState({ selectedEvaluationId: groupEvaluations[currentEvalIndex + 1].id, gradeDetail: null });
                }}
                statusLabel={statusLabel}
              />
            ),
          } as any,
        ]}
        filterValues={{ evaluation_id: state.selectedEvaluationId }}
        onFilterChange={(name, value) => {
          if (name === "evaluation_id") {
            setState({ selectedEvaluationId: value as string, gradeDetail: null });
          }
        }}
      />
    </Surface>
  );
};
