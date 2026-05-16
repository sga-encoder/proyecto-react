import { useReducer, useEffect, useMemo, useState } from "react";
import {
    teacherAssignmentsReducer,
    initialTeacherAssignmentsState,
} from "../../../Reducer/Management/teacherAssignmentsReducer";
import { teacherService } from "../../../services/Management/Users/teacherService";
import { groupService } from "../../../services/Academic/GroupService";
import { subjectService } from "../../../services/Academic/SubjectService";
import { ghostTeacherService } from "../../../services/Academic/GhostTeacherService";
import { useFilter } from "../../useFilter";

export const useTeacherAssignmentsState = () => {
    const [state, dispatch] = useReducer(teacherAssignmentsReducer, initialTeacherAssignmentsState);
    const filterProps = useFilter({ dispatch });
    const [ghostTeacherId, setGhostTeacherId] = useState<string | null>(null);

    useEffect(() => {
        const loadInitialData = async () => {
            try {
                const ghostId = await ghostTeacherService.getGhostTeacherId();
                setGhostTeacherId(ghostId);

                const [teachersData, groupsData, subjectsData] = await Promise.all([
                    teacherService.get(),
                    groupService.get(),
                    subjectService.get(),
                ]);

                // Filtrar al profesor fantasma de la lista de profesores seleccionables
                const selectableTeachers = teachersData.filter((t) => t.profile?.id !== ghostId);

                dispatch({ type: "SET_TEACHERS", payload: selectableTeachers });
                dispatch({ type: "SET_GROUPS", payload: groupsData });
                dispatch({ type: "SET_SUBJECTS", payload: subjectsData });

                // Al inicio, no hay profesor seleccionado, mostramos grupos sin docente (limpiados por GroupService)
                const unassignedGroups = groupsData.filter((g) => !g.teacher_id);
                dispatch({ type: "SET_FILTERED_DATA", payload: unassignedGroups });
            } catch (error) {
                console.error("Error cargando los datos iniciales de asignación:", error);
            }
        };

        loadInitialData();
    }, []);

    const selectors = useMemo(() => {
        // Grupos disponibles son los que no tienen docente asignado (teacher_id === "")
        const availableGroups = state.groups.filter((g) => !g.teacher_id);

        return {
            availableGroups,
            ghostTeacherId,
        };
    }, [state.groups, ghostTeacherId]);

    return {
        state,
        dispatch,
        selectors,
        filters: filterProps,
    };
};
