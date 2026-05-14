import { useReducer, useEffect, useMemo } from "react";
import { enrollmentsReducer, initialEnrollmentsState } from "../../../Reducer/Academic/enrollmentsReducer";
import { groupService } from "../../../services/Academic/GroupService";
import { studentService } from "../../../services/Management/Users/studentService";
import { enrollmentsService } from "../../../services/Management/EnrollmentsService";

import { subjectService } from "../../../services/Academic/SubjectService";

export const useEnrollmentsState = (creditLimit: number = 12) => {
    const [state, dispatch] = useReducer(enrollmentsReducer, initialEnrollmentsState);

    useEffect(() => {
        const loadInitialData = async () => {
            const [students, allGroups, subjects] = await Promise.all([
                studentService.getAllWithAllData(),
                groupService.get(),
                subjectService.get()
            ]);

            dispatch({ type: "SET_STUDENTS", payload: students });
            dispatch({ type: "SET_GROUPS", payload: allGroups });
            dispatch({ type: "SET_SUBJECTS", payload: subjects });
        };
        loadInitialData();
    }, []);

    useEffect(() => {
        if (state.selectedStudent) {
            const loadStudentEnrollments = async () => {
                const allEnrollments = await enrollmentsService.get();
                const student = state.students.find(s => s.id === state.selectedStudent);
                const studentProfileId = student?.profile?.id;

                const studentEnrollments = allEnrollments.filter(e => e.student_id === studentProfileId);
                dispatch({ type: "SET_WORKING_ENROLLMENTS", payload: studentEnrollments });
            };
            loadStudentEnrollments();
        } else {
            dispatch({ type: "SET_WORKING_ENROLLMENTS", payload: [] });
        }
    }, [state.selectedStudent, state.students]);

    const handleFilteredData = (data: any[]) => dispatch({ type: "SET_FILTERED_DATA", payload: data });
    const handleSearch = (query: string) => dispatch({ type: "SET_FILTER", field: "search", value: query });
    const handleFilterChange = (name: string, value: string) => dispatch({ type: "SET_FILTER", field: name, value: value });
    const handleClear = () => dispatch({ type: "SET_FILTER", field: "search", value: "" });

    const availableGroups = useMemo(() => {
        const { groups, workingEnrollments, selectedStudent, students, subjects } = state;
        if (!selectedStudent) return [];

        const student = students.find(s => s.id === selectedStudent);
        const currentCredits = (student as any)?.enrollment?.total_credits || 0;
        const enrolledGroupIds = new Set(workingEnrollments.map(e => e.group_id));

        return groups.filter(g => {
            // Ya está inscrito?
            if (enrolledGroupIds.has(g.id)) return false;

            // Límite de créditos
            const groupSubject = subjects.find(s => s.id === g.subject_id);
            const groupCredits = groupSubject?.credits || 0;
            return (currentCredits + groupCredits) <= creditLimit;
        });
    }, [state.groups, state.workingEnrollments, state.selectedStudent, state.students, state.subjects, creditLimit]);

    return {
        state,
        dispatch,
        selectors: {
            isStudentSelected: !!state.selectedStudent,
            availableGroups
        },
        filters: {
            handleFilteredData,
            handleSearch,
            handleFilterChange,
            handleClear,
            filteredData: state.filteredData,
            filters: state.filters
        }
    };
};
