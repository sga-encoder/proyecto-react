import { Group } from "../../../models/Pages/Academic/Group";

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
            }
        } catch (error) {
            console.error("Error adding enrollment", error);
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
        } catch (error) {
            console.error("Error removing enrollment", error);
        }
    };

    return {
        handleStudentChange,
        handleCareerChange,
        handleAddEnrollment,
        handleRemoveEnrollment,
    };
};
