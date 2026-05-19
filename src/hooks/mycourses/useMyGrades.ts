import { useReducer, useEffect, useMemo } from "react";
import { groupService } from "../../services/Academic/GroupService";
import { subjectService } from "../../services/Academic/SubjectService";
import { evaluationService } from "../../services/Evaluation/EvaluationService";
import { enrollmentsService } from "../../services/Management/EnrollmentsService";
import { gradeService } from "../../services/MyCourses/GradeService";
import { criterionService } from "../../services/Rubric/CriterionService";
import { scaleService } from "../../services/Rubric/ScaleService";
import securityService from "../../services/securityService";
import { MyGradesState } from "../../models/Pages/MyCourses/MyGrades";

type Action = { type: "SET_STATE"; payload: Partial<MyGradesState> };

const initialState: MyGradesState = {
  loading: true,
  myGroups: [],
  evaluations: [],
  grades: [],
  selectedGroupId: "",
  selectedEvaluationId: "",
  gradeDetail: null,
};

function reducer(state: MyGradesState, action: Action): MyGradesState {
  switch (action.type) {
    case "SET_STATE":
      return { ...state, ...action.payload };
    default:
      return state;
  }
}

export const useMyGrades = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const setState = (payload: Partial<MyGradesState>) =>
    dispatch({ type: "SET_STATE", payload });

  // Load all data for the logged-in student
  useEffect(() => {
    const fetchData = async () => {
      setState({ loading: true });
      try {
        const user = securityService.getUser() as any;
        const profileId = user?.profile?.id;
        if (!profileId) return;

        const [allGroups, allSubjects, allEvaluations, enrollments, allGrades] = await Promise.all([
          groupService.get(),
          subjectService.get(),
          evaluationService.get(),
          enrollmentsService.searchByStudentId(profileId),
          gradeService.get(),
        ]);

        const enrolledGroupIds = new Set((enrollments || []).map((e: any) => String(e.group_id)));
        const enrollmentMap = new Map((enrollments || []).map((e: any) => [String(e.group_id), e]));
        const subjectMap = new Map(allSubjects.map((s: any) => [String(s.id), s]));

        const myGroups = allGroups
          .filter((g: any) => enrolledGroupIds.has(String(g.id)))
          .map((g: any) => ({
            ...g,
            subjectName: subjectMap.get(String(g.subject_id))?.name ?? "—",
            subjectCode: subjectMap.get(String(g.subject_id))?.code ?? "—",
            enrollmentId: enrollmentMap.get(String(g.id))?.id ?? null,
          }));

        // Only keep grades that belong to this student's enrollments
        const enrollmentIds = new Set((enrollments || []).map((e: any) => String(e.id)));
        const myGrades = allGrades.filter((g: any) => enrollmentIds.has(String(g.enrollment_id)));

        setState({ myGroups, evaluations: allEvaluations, grades: myGrades, loading: false });
      } catch (err) {
        console.error("Error loading MyGrades data:", err);
        setState({ loading: false });
      }
    };
    fetchData();
  }, []);

  // Evaluations for selected group, enriched with the student's grade for each
  const groupEvaluations = useMemo(() => {
    if (!state.selectedGroupId) return [];
    const group = state.myGroups.find((g: any) => String(g.id) === String(state.selectedGroupId));
    const enrollmentId = group?.enrollmentId;

    return state.evaluations
      .filter((e: any) => String(e.group_id) === String(state.selectedGroupId))
      .map((e: any) => {
        const grade = state.grades.find((g: any) => {
          const { evaluationId } = gradeService.decodeObservations(g.observations);
          return String(g.enrollment_id) === String(enrollmentId) && evaluationId === String(e.id);
        });
        return { ...e, grade: grade ?? null };
      });
  }, [state.evaluations, state.grades, state.selectedGroupId, state.myGroups]);

  // Load criterion+scale detail for selected evaluation's grade
  useEffect(() => {
    setState({ gradeDetail: null });
    if (!state.selectedEvaluationId) return;

    const evalItem = state.evaluations.find((e: any) => String(e.id) === String(state.selectedEvaluationId));
    if (!evalItem?.rubric_id) return;

    const group = state.myGroups.find((g: any) => String(g.id) === String(state.selectedGroupId));
    const enrollmentId = group?.enrollmentId;

    const grade = state.grades.find((g: any) => {
      const { evaluationId } = gradeService.decodeObservations(g.observations);
      return String(g.enrollment_id) === String(enrollmentId) && evaluationId === String(state.selectedEvaluationId);
    });

    const loadDetail = async () => {
      try {
        const criteria = await criterionService.getCriterionByRubricId(evalItem.rubric_id);
        const criteriaWithScales = await Promise.all(
          criteria.map(async (c: any) => {
            const scales = await scaleService.getScalesByCriterionId(c.id);
            // Find the scale selected for this criterion in the grade details
            const selectedDetail = grade?.details?.find((d: any) =>
              scales.some((s: any) => String(s.id) === String(d.scale_id))
            );
            const selectedScale = selectedDetail
              ? scales.find((s: any) => String(s.id) === String(selectedDetail.scale_id))
              : null;
            return {
              ...c,
              scales,
              selectedScale,
              comment: selectedDetail?.comment ?? "",
            };
          })
        );

        setState({
          gradeDetail: {
            grade,
            criteria: criteriaWithScales,
            evalName: evalItem.name,
          },
        });
      } catch (err) {
        console.error("Error loading grade detail:", err);
      }
    };
    loadDetail();
  }, [state.selectedEvaluationId, state.evaluations, state.grades, state.selectedGroupId, state.myGroups]);

  return { state, setState, groupEvaluations };
};
