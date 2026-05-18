import React, { useEffect } from "react";
import FilterSection from "../form/composite/FilterSection";
import Surface from "../ui/layout/Surface";
import Box from "../ui/layout/Box";
import Flex from "../ui/layout/Flex";
import Stack from "../ui/layout/Stack";
import Heading from "../ui/typography/Heading";
import Text from "../ui/typography/Text";
import ActionButton from "../common/ActionButton";
import { Icon } from "../ui/Icon";
import { BoltIcon } from "../../icons";
import SelectTypeInputs from "../form/composite/SelectTypeInputs";
import { getColumnsSubject } from "../../constants/academic/subjectConfig";
import { groupService } from "../../services/Academic/GroupService";
import { subjectService } from "../../services/Academic/SubjectService";
import { semesterService } from "../../services/Academic/SemesterService";
import { teacherService } from "../../services/Management/Users/teacherService";
import { rubricService } from "../../services/Rubric/RubricService";
import securityService from "../../services/securityService";
import { Group } from "../../models/Pages/Academic/Group";
import { Subject } from "../../models/Pages/Academic/Subject";
import { EvaluationState, EvaluationAction } from "../../Reducer/Evaluation/evaluationReducer";

interface EvaluationFiltersProps {
  state: EvaluationState;
  dispatch: React.Dispatch<EvaluationAction>;
}

export const EvaluationFilters: React.FC<EvaluationFiltersProps> = ({ state, dispatch }) => {
  const { subjects, groups, selectedSubject, selectedGroup } = state;

  useEffect(() => {
    const fetchDependencies = async () => {
      try {
        const [grpData, subData, semData, teaData, rubData] = await Promise.all([
          groupService.get(),
          subjectService.get(),
          semesterService.get(),
          teacherService.get(),
          rubricService.get()
        ]);

        const user = securityService.getUser() as any;
        const currentTeacherId = user?.profile?.id || "unknown_teacher";
        const isAdmin = user?.role === "ADMIN";

        // Filtrar grupos
        const teacherGroups = isAdmin ? grpData : grpData.filter((g: Group) => g.teacher_id === currentTeacherId);

        // Extraer IDs de asignaturas únicas donde el profesor tiene grupos
        const teacherSubjectIds = new Set(teacherGroups.map((g: Group) => g.subject_id));
        const teacherSubjects = isAdmin ? subData : subData.filter((s: Subject) => teacherSubjectIds.has(s.id));

        dispatch({
          type: "SET_DEPENDENCIES",
          payload: {
            subjects: teacherSubjects,
            groups: teacherGroups,
            semesters: semData,
            teachers: teaData,
            rubrics: rubData
          }
        });
      } catch (error) {
        console.error("Error fetching dependencies for Evaluation filters", error);
      }
    };
    fetchDependencies();
  }, [dispatch]);

  return (
    <Surface variant="card">
      <FilterSection
        isAlwaysOpen={true}
        hideClearButton={true}
        filterFields={[{
          type: "table",
          name: "subject_id",
          label: !selectedSubject ? "Seleccione una Asignatura para ver y gestionar sus evaluaciones" : undefined,
          data: subjects,
          columns: getColumnsSubject(),
          subType: "radio",
          rowKey: "id",
          pagination: true,
          maxRows: 5,
          filterConfig: {
            searchFields: ["name", "code"],
            searchPlaceholder: "Buscar asignatura..."
          },
          renderSelected: (row: any, onClear: () => void) => {
            const subjectGroups = groups.filter(g => g.subject_id === row.id);
            const groupOptions = subjectGroups.map(g => ({ value: g.id, label: `${g.name} (${g.group_code})` }));

            return (
              <Box px={6} py={5} fullWidth>
                <Flex variant="responsive-split">
                  <Stack spacing={0}>
                    <Heading level={3}>{row.name}</Heading>
                    <Text color="gray-500" size="sm">Código: {row.code}</Text>
                  </Stack>
                  <Flex gap={4} align="center">
                    <Box w="64">
                      <SelectTypeInputs
                        type="select"
                        options={groupOptions}
                        value={selectedGroup}
                        onChange={(val: any) => dispatch({ type: "SET_SELECTED_GROUP", payload: val })}
                        placeholder="Seleccione un Grupo"
                      />
                    </Box>
                    <ActionButton
                      action={{
                        name: "Cambiar Asignatura",
                        variant: "primary",
                        icon: <Icon icon={BoltIcon} size={4} />,
                        onAction: () => {
                          onClear();
                          dispatch({ type: "SET_SELECTED_SUBJECT", payload: "" });
                        },
                      }}
                      context={{}}
                    />
                  </Flex>
                </Flex>
              </Box>
            );
          }
        } as any]}
        filterValues={{ subject_id: selectedSubject }}
        onFilterChange={(_name, value) => {
          dispatch({ type: "SET_SELECTED_SUBJECT", payload: value });
        }}
      />
    </Surface>
  );
};

export default EvaluationFilters;
