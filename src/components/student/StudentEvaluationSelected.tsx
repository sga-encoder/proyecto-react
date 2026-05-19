import { StudentEvaluationSelectedProps } from "../../models/Components/student/StudentComponents";
import { SelectedRowHeader } from "../common/SelectedRowHeader";
import { SelectedRowDetail } from "../../models/Components/common/SelectedRowHeader";

export const StudentEvaluationSelected: React.FC<StudentEvaluationSelectedProps> = ({ 
  row, currentEvalIndex, totalEvaluations, onClear, onResetState, onPrev, onNext, statusLabel
}) => {
  const s = statusLabel && row.grade ? statusLabel[row.grade.status] : null;

  const details: SelectedRowDetail[] = [
    { label: "Peso", value: `${row.weight}%` }
  ];

  if (row.grade !== undefined) {
    details.push({
      label: "Nota",
      value: row.grade ? (row.grade.final_score?.toFixed(2) ?? "—") : "—",
      color: "brand"
    });
  }

  if (s) {
    details.push({
      label: "Estado",
      value: <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${s.cls}`}>{s.label}</span>
    });
  }

  return (
    <SelectedRowHeader
      title={row.name}
      subtitle={row.description}
      avatar={{ seed: String(row.id), mode: "evaluation" }}
      details={details}
      onClear={() => {
        onResetState();
        onClear();
      }}
      clearText="Cambiar"
      navigation={{
        onPrev,
        onNext,
        hasPrev: currentEvalIndex > 0,
        hasNext: currentEvalIndex < totalEvaluations - 1,
      }}
    />
  );
};
