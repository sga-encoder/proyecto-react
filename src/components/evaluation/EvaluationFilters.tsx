import React, { useEffect } from "react";
import FilterSection from "../form/composite/FilterSection";
import Surface from "../ui/layout/Surface";
import Box from "../ui/layout/Box";
import { SelectedRowHeader } from "../common/SelectedRowHeader";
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

import { EvaluationFiltersProps } from "../../models/Components/evaluation/EvaluationFilters";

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
          rubricService.getAllIncludingClones()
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
          shortcutScope: "filter-table",
          renderSelected: (row: any, onClear: () => void) => {
            const subjectGroups = groups.filter(g => g.subject_id === row.id);
            const groupOptions = subjectGroups.map(g => ({ value: g.id, label: `${g.name} (${g.group_code})` }));

            return (
              <SelectedRowHeader
                title={row.name}
                subtitle={`Código: ${row.code}`}
                avatar={{ seed: String(row.id), mode: "subject" }}
                onClear={() => {
                  onClear();
                  dispatch({ type: "SET_SELECTED_SUBJECT", payload: "" });
                }}
                clearText="Cambiar Asignatura"
                clearOnEscape={true}
                customChildren={
                  <Box w="64">
                    <SelectTypeInputs
                      type="select"
                      options={groupOptions}
                      value={selectedGroup}
                      onChange={(val: any) => dispatch({ type: "SET_SELECTED_GROUP", payload: val })}
                      placeholder="Seleccione un Grupo"
                      shortcutKey="g"
                    />
                  </Box>
                }
              />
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
