import { useReducer, useEffect, useMemo } from "react";
import { enrollmentsReducer, initialEnrollmentsState } from "../../../Reducer/Academic/enrollmentsReducer";
import { groupService } from "../../../services/Academic/GroupService";
import { studentService } from "../../../services/Management/Users/studentService";
import { enrollmentsService } from "../../../services/Management/EnrollmentsService";

import { subjectService } from "../../../services/Academic/SubjectService";
import { studyPlanService } from "../../../services/Academic/StudyPlanServices";

export const useEnrollmentsState = (creditLimit: number = 12) => {
    const [state, dispatch] = useReducer(enrollmentsReducer, initialEnrollmentsState);

    useEffect(() => {
        const loadInitialData = async () => {
            const [students, allGroups, subjects] = await Promise.all([
                studentService.getAllActive(),
                groupService.get(),
                subjectService.get()
            ]);

            dispatch({ type: "SET_STUDENTS", payload: students });
            dispatch({ type: "SET_GROUPS", payload: allGroups });
            dispatch({ type: "SET_SUBJECTS", payload: subjects });
        };
        loadInitialData();
    }, []);

    // 1. Cargar inscripciones y planes de estudio para TODAS las carreras del estudiante
    useEffect(() => {
        if (state.selectedStudent) {
            const loadStudentData = async () => {
                const student = state.students.find(s => s.id === state.selectedStudent);
                if (!student) return;

                // Cargar inscripciones existentes
                const allEnrollments = await enrollmentsService.get();
                const studentProfileId = student?.profile?.id;
                const studentEnrollments = allEnrollments.filter(e => e.student_id === studentProfileId);
                dispatch({ type: "SET_WORKING_ENROLLMENTS", payload: studentEnrollments });

                // Obtener todas las carreras del estudiante
                const registrations = (student as any)?.registration || [];
                
                // Inicializar carrera seleccionada si no hay una
                if (!state.selectedCareerId && registrations.length > 0) {
                    dispatch({ type: "SET_SELECTED_CAREER", payload: registrations[0]?.career?.id || "" });
                }

                // Cargar planes de estudio para TODAS sus carreras en paralelo
                const results = await Promise.all(
                    registrations.map(async (reg: any) => {
                        const plans = await studyPlanService.getByCareerId(reg.career?.id);
                        return { career: reg.career, plans };
                    })
                );

                const allStudyPlans = results.flatMap(r => r.plans);
                dispatch({ type: "SET_STUDY_PLANS", payload: allStudyPlans });

                // Mapear materias de todos los planes publicados para saber a qué carrera pertenecen
                const mappingResults = await Promise.all(
                    allStudyPlans.filter(p => p.is_published).map(async p => {
                        const subjects = await studyPlanService.getPlanSubjects(p.id);
                        const career = results.find(r => r.plans.some((pl: any) => pl.id === p.id))?.career;
                        return { 
                            planId: p.id, 
                            planName: p.name,
                            careerId: career?.id,
                            careerName: career?.name,
                            subjects: subjects.map((s: any) => s.id) 
                        };
                    })
                );
                
                dispatch({ type: "SET_PLAN_SUBJECTS_MAPPING", payload: mappingResults });
            };
            loadStudentData();
        } else {
            dispatch({ type: "SET_WORKING_ENROLLMENTS", payload: [] });
            dispatch({ type: "SET_SELECTED_CAREER", payload: "" });
            dispatch({ type: "SET_STUDY_PLANS", payload: [] });
            dispatch({ type: "SET_PLAN_SUBJECTS_MAPPING", payload: [] });
        }
    }, [state.selectedStudent, state.students]);

    // 2. Selectores memorizados para la UI
    const memoizedSelectors = useMemo(() => {
        const {
            groups,
            workingEnrollments,
            selectedStudent,
            subjects,
            selectedCareerId,
            planSubjectsMapping
        } = state;

        const student = state.students.find(s => s.id === selectedStudent);
        if (!student) return { availableGroups: [], enrolledGroups: [] };

        // Cálculo de créditos actuales
        const currentCredits = workingEnrollments.reduce((total, enrollment) => {
            const group = groups.find(g => g.id === enrollment.group_id);
            const subject = subjects.find(s => s.id === group?.subject_id);
            return total + (subject?.credits || 0);
        }, 0);

        // REGLAS PARA GRUPOS DISPONIBLES (Tabla Izquierda)
        // Solo mostramos materias que pertenezcan a la CARRERA SELECCIONADA
        const selectedCareerSubjectIds = new Set(
            planSubjectsMapping
                .filter(m => m.careerId === selectedCareerId)
                .flatMap(m => m.subjects)
        );
        
        const enrolledGroupIds = new Set(workingEnrollments.map(e => e.group_id));

        const availableGroups = groups
            .filter(g => {
                if (!selectedCareerSubjectIds.has(g.subject_id)) return false;
                if (enrolledGroupIds.has(g.id)) return false;
                const groupSubject = subjects.find(s => s.id === g.subject_id);
                const groupCredits = groupSubject?.credits || 0;
                return (currentCredits + groupCredits) <= creditLimit;
            })
            .map(g => {
                // Para los disponibles, filtramos por la carrera seleccionada
                const mappings = planSubjectsMapping
                    .filter(m => m.careerId === selectedCareerId && m.subjects.includes(g.subject_id));

                return {
                    ...g,
                    careers: Array.from(new Set(mappings.map(m => m.careerName))),
                    study_plans: Array.from(new Set(mappings.map(m => m.planName)))
                };
            });

        // REGLAS PARA GRUPOS INSCRITOS (Tabla Derecha)
        const enrolledGroups = workingEnrollments.map(e => {
            const group = groups.find(g => g.id === e.group_id);
            if (!group) return null;
            
            const subject = subjects.find(s => s.id === group.subject_id);
            
            // Aquí mostramos la asociación con TODAS las carreras del estudiante de forma separada
            const mappings = planSubjectsMapping
                .filter(m => m.subjects.includes(group.subject_id));

            return { 
                ...group, 
                subject, 
                enrollment_id: e.id,
                careers: Array.from(new Set(mappings.map(m => m.careerName))),
                study_plans: Array.from(new Set(mappings.map(m => m.planName)))
            };
        }).filter(Boolean);

        return {
            availableGroups,
            enrolledGroups,
            totalCredits: currentCredits
        };
    }, [state.groups, state.workingEnrollments, state.selectedStudent, state.students, state.subjects, state.selectedCareerId, state.planSubjectsMapping, creditLimit]);

    const handleFilteredData = (data: any[]) => dispatch({ type: "SET_FILTERED_DATA", payload: data });
    const handleSearch = (query: string) => dispatch({ type: "SET_FILTER", field: "search", value: query });
    const handleFilterChange = (name: string, value: string) => dispatch({ type: "SET_FILTER", field: name, value: value });
    const handleClear = () => dispatch({ type: "SET_FILTER", field: "search", value: "" });

    return {
        state,
        dispatch,
        selectors: {
            isStudentSelected: !!state.selectedStudent,
            availableGroups: memoizedSelectors.availableGroups,
            enrolledGroups: memoizedSelectors.enrolledGroups,
            totalCredits: memoizedSelectors.totalCredits,
            creditLimit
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
