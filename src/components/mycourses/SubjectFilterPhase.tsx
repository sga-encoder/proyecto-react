import React from "react";
import Surface from "../ui/layout/Surface";
import Box from "../ui/layout/Box";
import SelectTypeInputs from "../form/composite/SelectTypeInputs";

import { getColumnsSubject } from "../../constants/academic/subjectConfig";
import FilterSection from "../form/composite/FilterSection";
import { GradePhaseProps } from "../../models/Components/mycourses/GradePhaseProps";
import { SelectedRowHeader } from "../common/SelectedRowHeader";
import { useKeyboardContext } from "../../context/KeyboardContext";
import { cn } from "../ui/utils/propMapper";

export const SubjectFilterPhase: React.FC<GradePhaseProps> = ({ manager, shortcutScope = "phase-1" }) => {
  const { state, setState } = manager;
  const { activeScope, isShortcutMode } = useKeyboardContext();
  const isActive = isShortcutMode && activeScope === shortcutScope;

  return (
    <Surface 
      variant="card"
      className={cn(
        "transition-all duration-200",
        isActive && "ring-2 ring-brand-500 dark:ring-brand-400 border-brand-500 dark:border-brand-400 shadow-md shadow-brand-500/10"
      )}
    >
      <FilterSection
        isAlwaysOpen={true}
        hideClearButton={true}
        filterFields={[
          {
            type: "table",
            name: "subject_id",
            label: !state.selectedSubject ? "Seleccione una Asignatura para empezar a calificar" : undefined,
            data: state.subjects,
            columns: getColumnsSubject(),
            subType: "radio",
            rowKey: "id",
            pagination: true,
            maxRows: 5,
            filterConfig: {
              searchFields: ["name", "code"],
              searchPlaceholder: "Buscar asignatura...",
            },
            shortcutScope: shortcutScope,
            renderSelected: (row: any, onClear: () => void) => {
              const subjectGroups = state.groups.filter((g) => String(g.subject_id) === String(row.id));
              const groupOptions = subjectGroups.map((g) => ({
                value: g.id,
                label: `${g.name} (${g.group_code})`,
              }));

              const selectedGroupObj = state.groups.find((g) => String(g.id) === String(state.selectedGroup));

              const title = selectedGroupObj 
                ? `${row.name} — ${selectedGroupObj.name}` 
                : row.name;

              const subtitle = selectedGroupObj
                ? `Código: ${row.code} — ${selectedGroupObj.group_code}`
                : `Código: ${row.code}`;

              const avatar = selectedGroupObj
                ? { seed: String(selectedGroupObj.id), mode: "group" as const }
                : { seed: String(row.id), mode: "subject" as const };

              return (
                <SelectedRowHeader
                  title={title}
                  subtitle={subtitle}
                  avatar={avatar}
                  onClear={() => {
                    setState({ selectedSubject: "", selectedGroup: "", selectedEvaluationId: "", selectedStudent: null });
                    onClear();
                  }}
                  clearText="Cambiar Asignatura"
                  clearOnEscape={true}
                  customChildren={
                    <Box w="64">
                      <SelectTypeInputs
                        type="select"
                        options={groupOptions}
                        value={state.selectedGroup}
                        onChange={(val: any) => {
                          setState({ selectedGroup: val, selectedEvaluationId: "", selectedStudent: null });
                        }}
                        placeholder="Seleccione un Grupo"
                        shortcutKey="g"
                      />
                    </Box>
                  }
                />
              );
            },
          },
        ]}
        filterValues={{ subject_id: state.selectedSubject }}
        onFilterChange={(name, value) => {
          if (name === "subject_id" && value && value !== state.selectedSubject) {
            setState({ selectedSubject: value as string, selectedGroup: "", selectedEvaluationId: "", selectedStudent: null });
          }
        }}
      />
    </Surface>
  );
};
