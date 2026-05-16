import { useCallback } from "react";
import { TeacherAssignmentsState, TeacherAssignmentsAction } from "../../../Reducer/Management/teacherAssignmentsReducer";
import { groupService } from "../../../services/Academic/GroupService";
import { Group } from "../../../models/Pages/Academic/Group";

interface UseTeacherAssignmentsActionsProps {
    state: TeacherAssignmentsState;
    dispatch: React.Dispatch<TeacherAssignmentsAction>;
    selectors: {
        availableGroups: Group[];
        ghostTeacherId: string | null;
    };
}

export const useTeacherAssignmentsActions = ({ state, dispatch, selectors }: UseTeacherAssignmentsActionsProps) => {

    const handleTeacherChange = useCallback((teacherId: string) => {
        dispatch({ type: "SET_SELECTED_TEACHER", payload: teacherId });
        console.log(teacherId);
        if (teacherId) {
            // Cuando se selecciona un profesor, sus grupos asignados son los que tienen su ID
            const teacherGroups = state.groups.filter(g => g.teacher_id === teacherId);
            dispatch({ type: "SET_WORKING_GROUPS", payload: teacherGroups });
        } else {
            dispatch({ type: "SET_WORKING_GROUPS", payload: [] });
        }
    }, [state.groups, dispatch]);

    const handleAddGroup = useCallback(async (group: Group) => {
        if (!state.selectedTeacher) return;
        
        try {
            // Actualizamos el grupo para asignarlo al profesor seleccionado
            const updatedGroup = await groupService.update(group.id, { 
                teacher_id: state.selectedTeacher 
            });

            if (updatedGroup) {
                // Actualizamos la lista global de grupos
                const newGroups = state.groups.map(g => 
                    g.id === group.id ? { ...g, teacher_id: state.selectedTeacher } : g
                );
                
                dispatch({ type: "SET_GROUPS", payload: newGroups });
                
                // Actualizamos los grupos de trabajo
                const newWorkingGroups = [...state.workingGroups, { ...group, teacher_id: state.selectedTeacher }];
                dispatch({ type: "SET_WORKING_GROUPS", payload: newWorkingGroups });

                // Actualizamos la lista filtrada (disponibles)
                const newAvailable = selectors.availableGroups.filter(g => g.id !== group.id);
                // Si la búsqueda está activa, esto lo maneja el useEffect de filtros, 
                // pero por consistencia podemos inyectar un cambio.
            }
        } catch (error) {
            console.error("Error al asignar el grupo:", error);
        }
    }, [state.selectedTeacher, state.groups, state.workingGroups, selectors.availableGroups, dispatch]);

    const handleRemoveGroup = useCallback(async (group: Group) => {
        if (!selectors.ghostTeacherId) return;

        try {
            // Para "quitar" el grupo, se lo asignamos de vuelta al profesor fantasma
            const updatedGroup = await groupService.update(group.id, { 
                teacher_id: selectors.ghostTeacherId 
            });

            if (updatedGroup) {
                // Actualizamos la lista global de grupos
                const newGroups = state.groups.map(g => 
                    g.id === group.id ? { ...g, teacher_id: selectors.ghostTeacherId! } : g
                );
                
                dispatch({ type: "SET_GROUPS", payload: newGroups });
                
                // Quitamos el grupo de la lista de trabajo
                const newWorkingGroups = state.workingGroups.filter(g => g.id !== group.id);
                dispatch({ type: "SET_WORKING_GROUPS", payload: newWorkingGroups });
            }
        } catch (error) {
            console.error("Error al remover el grupo:", error);
        }
    }, [selectors.ghostTeacherId, state.groups, state.workingGroups, dispatch]);

    return {
        handleTeacherChange,
        handleAddGroup,
        handleRemoveGroup
    };
};
