import React, { useReducer, useEffect, useMemo } from "react";
import { groupService } from "../../services/Academic/GroupService";
import { subjectService } from "../../services/Academic/SubjectService";
import { evaluationService } from "../../services/Evaluation/EvaluationService";
import { studentService } from "../../services/Management/Users/studentService";
import { rubricService } from "../../services/Rubric/RubricService";
import { criterionService } from "../../services/Rubric/CriterionService";
import { scaleService } from "../../services/Rubric/ScaleService";
import { gradeService } from "../../services/MyCourses/GradeService";
import securityService from "../../services/securityService";
import { GradeManagerState } from "../../models/Pages/MyCourses/GradeManagerState";
import { semesterService } from "../../services/Academic/SemesterService";



const initialState: GradeManagerState = {
  subjects: [],
  groups: [],
  evaluations: [],
  students: [],
  rubrics: [],
  gradesList: [],
  semesters: [],

  selectedSubject: "",
  selectedGroup: "",
  selectedEvaluationId: "",
  selectedStudent: null,

  loading: true,
  saving: false,
  detailedRubric: null,

  gradeId: "",
  gradeStatus: "DRAFT",
  gradeObservations: "",
  selectedScales: {},
  gradeComments: {},
  gradeIsLocked: false,
};

type GradeAction = 
  | { type: "SET_STATE"; payload: Partial<GradeManagerState> }
  | { type: "RESET_GRADE_FORM" };

function gradeReducer(state: GradeManagerState, action: GradeAction): GradeManagerState {
  switch (action.type) {
    case "SET_STATE":
      return { ...state, ...action.payload };
    case "RESET_GRADE_FORM":
      return {
        ...state,
        gradeId: "",
        gradeStatus: "DRAFT",
        gradeObservations: "",
        gradeIsLocked: false,
        selectedScales: {},
        gradeComments: {},
      };
    default:
      return state;
  }
}

export const useGradeManager = () => {
  const [state, dispatch] = useReducer(gradeReducer, initialState);

  const setState = React.useCallback((payload: Partial<GradeManagerState>) => {
    dispatch({ type: "SET_STATE", payload });
  }, []);

  // Fetch initial data
  useEffect(() => {
    const fetchAllData = async () => {
      try {
        setState({ loading: true });
        const [grpData, subData, evalData, stuData, rubData, grdData, semData] = await Promise.all([
          groupService.get(),
          subjectService.get(),
          evaluationService.get(),
          studentService.getAllWithAllData(),
          rubricService.getAllIncludingClones(),
          gradeService.get(),
          semesterService.get(),
        ]);

        const user = securityService.getUser() as any;
        const currentTeacherId = user?.profile?.id || "unknown_teacher";
        const isAdmin = user?.role === "ADMIN";

        const teacherGroups = isAdmin ? grpData : grpData.filter((g: any) => g.teacher_id === currentTeacherId);
        const teacherSubjectIds = new Set(teacherGroups.map((g: any) => g.subject_id));
        const teacherSubjects = isAdmin ? subData : subData.filter((s: any) => teacherSubjectIds.has(s.id));

        setState({
          groups: teacherGroups,
          subjects: teacherSubjects,
          evaluations: evalData,
          students: stuData || [],
          rubrics: rubData || [],
          gradesList: grdData || [],
          semesters: semData || [],
        });
      } catch (error) {
        console.error("Error loading Grade page dependencies", error);
      } finally {
        setState({ loading: false });
      }
    };
    fetchAllData();
  }, []);

  // Filter evaluations and students depending on selected group
  const groupEvaluations = useMemo(() => {
    if (!state.selectedGroup) return [];
    return state.evaluations.filter((e) => e.group_id === state.selectedGroup);
  }, [state.evaluations, state.selectedGroup]);

  const groupStudents = useMemo(() => {
    if (!state.selectedGroup) return [];
    return state.students.filter((s) =>
      s.enrollment?.subjects?.some((sub: any) => sub.group_id === state.selectedGroup)
    );
  }, [state.students, state.selectedGroup]);

  // Load detailed rubric when selected evaluation changes
  useEffect(() => {
    const loadRubric = async () => {
      setState({ detailedRubric: null });
      if (!state.selectedEvaluationId) {
        setState({ selectedStudent: null });
        return;
      }

      const evalItem = state.evaluations.find((e) => e.id === state.selectedEvaluationId);
      if (evalItem?.rubric_id) {
        try {
          const rubricData = await rubricService.getById(evalItem.rubric_id);
          const criteria = await criterionService.getCriterionByRubricId(evalItem.rubric_id);
          
          const criteriaWithScales = await Promise.all(
            criteria.map(async (criterion: any) => {
              const scales = await scaleService.getScalesByCriterionId(criterion.id);
              return { ...criterion, scales };
            })
          );

          setState({
            detailedRubric: {
              ...rubricData,
              criteria: criteriaWithScales
            }
          });
        } catch (error) {
          console.error("Error loading rubric details", error);
        }
      }
    };
    loadRubric();
  }, [state.selectedEvaluationId, state.evaluations]);

  // Load existing grade details when a student is selected
  useEffect(() => {
    if (!state.selectedStudent || !state.selectedGroup || !state.selectedEvaluationId || !state.detailedRubric) {
      return;
    }

    const studentEnrollment = state.selectedStudent.enrollment?.subjects?.find(
      (sub: any) => sub.group_id === state.selectedGroup
    );
    const enrollmentId = studentEnrollment?.enrollment_id;
    const rubricId = state.detailedRubric.id;

    if (enrollmentId && rubricId) {
      const existingGrade = state.gradesList.find(
        (g) => gradeService.gradeMatchesEvaluation(g, state.selectedEvaluationId, enrollmentId, rubricId)
      );

      const group = state.groups.find((g) => g.id === state.selectedGroup);
      const semester = state.semesters?.find((s) => s.id === group?.semester_id);
      const isSemActive = semester ? semester.is_active : true;

      if (existingGrade) {
        const scales: Record<string, string> = {};
        const comments: Record<string, string> = {};

        if (existingGrade.details && Array.isArray(existingGrade.details)) {
          existingGrade.details.forEach((det: any) => {
            const matchingCriterion = state.detailedRubric.criteria?.find((c: any) =>
              c.scales?.some((s: any) => s.id === det.scale_id)
            );
            if (matchingCriterion) {
              scales[matchingCriterion.id] = det.scale_id;
              comments[matchingCriterion.id] = det.comment || "";
            }
          });
        }
        
        setState({
          gradeId: existingGrade.id,
          gradeStatus: existingGrade.status || "DRAFT",
          gradeObservations: gradeService.decodeObservations(existingGrade.observations).observations,
          gradeIsLocked: existingGrade.is_locked || existingGrade.status === "SENT" || !isSemActive,
          selectedScales: scales,
          gradeComments: comments
        });
      } else {
        dispatch({ type: "RESET_GRADE_FORM" });
        if (!isSemActive) {
          setState({ gradeIsLocked: true });
        }
      }
    }
  }, [state.selectedStudent, state.selectedGroup, state.selectedEvaluationId, state.detailedRubric, state.gradesList, state.groups, state.semesters]);

  // Compute final score locally in real time
  const currentFinalScore = useMemo(() => {
    if (!state.detailedRubric || !state.detailedRubric.criteria) return 0;
    let total = 0;
    state.detailedRubric.criteria.forEach((criterion: any) => {
      const selectedScaleId = state.selectedScales[criterion.id];
      if (selectedScaleId) {
        const scale = criterion.scales?.find((s: any) => s.id === selectedScaleId);
        if (scale) {
          total += scale.value * (criterion.weight / 100.0);
        }
      }
    });
    return Number(total.toFixed(2));
  }, [state.detailedRubric, state.selectedScales]);

  const handleSaveGrade = async (statusOverride?: string) => {
    if (!state.selectedStudent || !state.selectedGroup || !state.selectedEvaluationId || !state.detailedRubric) return;

    const effectiveStatus = statusOverride ?? state.gradeStatus;

    const studentEnrollment = state.selectedStudent.enrollment?.subjects?.find(
      (sub: any) => sub.group_id === state.selectedGroup
    );
    const enrollmentId = studentEnrollment?.enrollment_id;

    if (!enrollmentId) {
      throw new Error("No se encontró la inscripción del estudiante para este curso.");
    }

    const allCriteria = state.detailedRubric.criteria || [];
    const missingCriteria = allCriteria.filter((c: any) => !state.selectedScales[c.id]);

    if (effectiveStatus === "SENT" && missingCriteria.length > 0) {
      throw new Error("Debe calificar todos los criterios antes de enviar la calificación como definitiva (ENVIADO).");
    }

    const detailsPayload = Object.entries(state.selectedScales).map(([criterionId, scaleId]) => ({
      scale_id: scaleId,
      comment: state.gradeComments[criterionId] || "",
    }));

    const payload = {
      enrollment_id: enrollmentId,
      evaluation_id: state.selectedEvaluationId,
      status: effectiveStatus,
      observations: gradeService.encodeObservations(state.selectedEvaluationId, state.gradeObservations),
      details: detailsPayload,
    };

    try {
      setState({ saving: true });
      await gradeService.create(payload as any);
      const freshGrades = await gradeService.get();
      setState({ gradesList: freshGrades });
    } catch (error: any) {
      console.error("Error saving grade", error);
      throw new Error(
        error?.response?.data?.message || error?.message || "Error desconocido"
      );
    } finally {
      setState({ saving: false });
    }
  };

  return {
    state,
    setState,
    dispatch,
    groupEvaluations,
    groupStudents,
    currentFinalScore,
    handleSaveGrade
  };
};
