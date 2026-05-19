import { StudentGroupSelectedProps } from "../../models/Components/student/StudentComponents";
import { SelectedRowHeader } from "../common/SelectedRowHeader";

export const StudentGroupSelected: React.FC<StudentGroupSelectedProps> = ({ 
  row, 
  currentGroupIndex, 
  totalGroups, 
  onClear, 
  onResetState, 
  onPrev, 
  onNext 
}) => {
  const hasNav = currentGroupIndex !== undefined && totalGroups !== undefined;

  return (
    <SelectedRowHeader
      title={`${row.name} — ${row.group_code}`}
      subtitle={`Asignatura: ${row.subjectName}${row.subjectCode ? ` (${row.subjectCode})` : ""}`}
      avatar={{ seed: String(row.id), mode: "group" }}
      onClear={() => {
        onResetState();
        onClear();
      }}
      clearText="Cambiar Grupo"
      navigation={hasNav && onPrev && onNext ? {
        onPrev,
        onNext,
        hasPrev: currentGroupIndex > 0,
        hasNext: currentGroupIndex < totalGroups - 1,
      } : undefined}
    />
  );
};
