import { Group } from "../../../models/Pages/Academic/Group";
import { toast } from "../../../components/ui/toast/Toaster";
import { enrollmentsService } from "../../../services/Management/EnrollmentsService";

import { UseEnrollmentsActionsProps } from "../../../models/hooks/academic/Enrollments/useEnrollmentsActions";

export const useEnrollmentsActions = ({ state, dispatch }: UseEnrollmentsActionsProps) => {

    const handleStudentChange = (studentId: string) => {
        dispatch({ type: "SET_SELECTED_STUDENT", payload: studentId });
    };

    const handleCareerChange = (careerId: string) => {
        dispatch({ type: "SET_SELECTED_CAREER", payload: careerId });
    };

    const handleAddEnrollment = async (group: Group) => {
        const { selectedStudent, workingEnrollments, students } = state;

        if (!selectedStudent) return;

        const student = students.find((s: any) => s.id === selectedStudent);
        if (!student?.profile?.id) return;

        try {
            const newEnrollment = await enrollmentsService.create({
                group_id: group.id,
                student_id: student.profile.id,
                status: 'ACTIVE'
            });

            if (newEnrollment) {
                dispatch({
                    type: "SET_WORKING_ENROLLMENTS",
                    payload: [...workingEnrollments, newEnrollment]
                });
                toast.success("Inscripción agregada correctamente.");
            }
        } catch (error: any) {
            console.error("Error adding enrollment", error);
            const msg = error?.response?.data?.message || error?.message || "Error al agregar la inscripción";
            toast.error(msg);
        }
    };

    const handleRemoveEnrollment = async (enrollmentId: string) => {
        const { workingEnrollments } = state;

        try {
            const success = await enrollmentsService.delete(enrollmentId);
            if (success) {
                dispatch({
                    type: "SET_WORKING_ENROLLMENTS",
                    payload: workingEnrollments.filter((e: any) => e.id !== enrollmentId)
                });
            }
        } catch (error: any) {
            console.error("Error removing enrollment", error);
            const msg = error?.response?.data?.message || error?.message || "Error al eliminar la inscripción";
            toast.error(msg);
        }
    };

    return {
        handleStudentChange,
        handleCareerChange,
        handleAddEnrollment,
        handleRemoveEnrollment,
    };
};
