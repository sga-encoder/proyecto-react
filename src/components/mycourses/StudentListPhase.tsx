import React, { useMemo } from "react";
import FilterSection from "../form/composite/FilterSection";
import Surface from "../ui/layout/Surface";
import { useKeyboardContext } from "../../context/KeyboardContext";
import { cn } from "../ui/utils/propMapper";

import { getStudentColumns } from "../../constants/mycourses/gradeConfig";
import { GradePhaseProps } from "../../models/Components/mycourses/GradePhaseProps";
import { SelectedRowHeader } from "../common/SelectedRowHeader";

export const StudentListPhase: React.FC<GradePhaseProps> = ({ manager, shortcutScope = "phase-3" }) => {
  const { state, setState, groupStudents } = manager;
  const { activeScope, isShortcutMode } = useKeyboardContext();
  const isActive = isShortcutMode && activeScope === shortcutScope;
  
  const studentColumns = useMemo(() => getStudentColumns(state, setState), [state, setState]);

  if (!state.selectedEvaluationId || !state.detailedRubric) return null;

  return (
    <Surface 
      variant="card" 
      className={cn(
        "p-0 overflow-hidden transition-all duration-200",
        isActive && "ring-2 ring-brand-500 dark:ring-brand-400 border-brand-500 dark:border-brand-400 shadow-md shadow-brand-500/10"
      )}
    >
      <FilterSection
        id="student-list-phase-filter"
        isAlwaysOpen={true}
        hideClearButton={true}
        onClear={() => setState({ selectedStudent: null })}
        filterFields={[
          {
            type: "table",
            name: "student_id",
            label: !state.selectedStudent ? "Seleccione un estudiante para comenzar a calificar" : undefined,
            subType: "radio",
            rowKey: "id",
            data: groupStudents,
            columns: studentColumns as any,
            filterConfig: {
                searchPlaceholder: "Buscar estudiante por nombre, código o identificación...",
                searchFields: [(u: any) => `${u.profile?.first_name ?? ""} ${u.profile?.last_name ?? ""}`, "code", "email", (u: any) => u.profile?.identification ?? ""],
            },
            pagination: true,
            maxRows: 5,
            shortcutScope: shortcutScope,
            renderSelected: (row: any, onClear: () => void) => {
                const currentIndex = groupStudents.findIndex(s => String(s.id) === String(row.id));
                const hasPrevious = currentIndex > 0;
                const hasNext = currentIndex >= 0 && currentIndex < groupStudents.length - 1;

                return (
                  <SelectedRowHeader
                    title={`${row.profile?.first_name} ${row.profile?.last_name}`}
                    subtitle={`Código: ${row.code}`}
                    userAvatar={{ email: row.email }}
                    details={[
                        { label: "Correo electrónico", value: row.email },
                        ...(row.profile?.identification ? [{ label: "Identificación", value: row.profile.identification }] : [])
                    ]}
                    onClear={onClear}
                    clearText="Cambiar"
                    clearOnEscape={true}
                    navigation={{
                      onPrev: () => {
                        if (hasPrevious) setState({ selectedStudent: groupStudents[currentIndex - 1] });
                      },
                      onNext: () => {
                        if (hasNext) setState({ selectedStudent: groupStudents[currentIndex + 1] });
                      },
                      hasPrev: hasPrevious,
                      hasNext: hasNext,
                    }}
                  />
                );
            }
          } as any
        ]}
        filterValues={{ student_id: state.selectedStudent?.id ?? "" }}
        onFilterChange={(name, value) => {
          if (name === "student_id") {
             const student = groupStudents.find(s => String(s.id) === String(value));
             if (student) setState({ selectedStudent: student });
             else setState({ selectedStudent: null });
          }
        }}
      />
    </Surface>
  );
};
