import React from "react";
import Surface from "../ui/layout/Surface";
import Box from "../ui/layout/Box";
import Flex from "../ui/layout/Flex";
import Heading from "../ui/typography/Heading";
import Text from "../ui/typography/Text";
import SelectTypeInputs from "../form/composite/SelectTypeInputs";
import ActionButton from "../common/ActionButton";

import { getColumnsSubject } from "../../constants/academic/subjectConfig";
import FilterSection from "../form/composite/FilterSection";
import ShapeAvatar from "../common/ShapeAvatar";
import { GradePhaseProps } from "../../models/Components/mycourses/GradePhaseProps";

export const SubjectFilterPhase: React.FC<GradePhaseProps> = ({ manager }) => {
  const { state, setState } = manager;

  return (
    <Surface variant="card">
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
            renderSelected: (row: any, onClear: () => void) => {
              const subjectGroups = state.groups.filter((g) => String(g.subject_id) === String(row.id));
              const groupOptions = subjectGroups.map((g) => ({
                value: g.id,
                label: `${g.name} (${g.group_code})`,
              }));

              return (
                <Flex align="center" justify="between" className="bg-brand-50/50 dark:bg-brand-950/20 p-4 rounded-xl border border-brand-100 dark:border-brand-900/30">
                  <Flex align="center" gap={3}>
                    <ShapeAvatar seed={row.name} mode="subject" size={14} />
                    <Box>
                      <Heading level={5} className="text-brand-900 dark:text-brand-100">{row.name}</Heading>
                      <Text size="sm" color="brand-600 dark:text-brand-400">Código: {row.code}</Text>
                    </Box>
                  </Flex>
                  <Flex align="center" gap={4}>
                    <Box w="64">
                      <SelectTypeInputs
                        type="select"
                        options={groupOptions}
                        value={state.selectedGroup}
                        onChange={(val: any) => {
                          setState({ selectedGroup: val, selectedEvaluationId: "", selectedStudent: null });
                        }}
                        placeholder="Seleccione un Grupo"
                      />
                    </Box>
                    <ActionButton
                      action={{
                        name: "Cambiar Asignatura",
                        variant: "outline",
                        onAction: () => {
                          setState({ selectedSubject: "", selectedGroup: "", selectedEvaluationId: "", selectedStudent: null });
                          onClear();
                        },
                      }}
                      context={{}}
                    />
                  </Flex>
                </Flex>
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
