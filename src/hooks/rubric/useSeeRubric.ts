import { useReducer, useEffect, useMemo } from "react";
import { groupService } from "../../services/Academic/GroupService";
import { subjectService } from "../../services/Academic/SubjectService";
import { evaluationService } from "../../services/Evaluation/EvaluationService";
import { enrollmentsService } from "../../services/Management/EnrollmentsService";
import { criterionService } from "../../services/Rubric/CriterionService";
import { scaleService } from "../../services/Rubric/ScaleService";
import securityService from "../../services/securityService";
import { SeeRubricState } from "../../models/Pages/Rubric/SeeRubric";

type Action = { type: "SET_STATE"; payload: Partial<SeeRubricState> };

const initialState: SeeRubricState = {
  loading: true,
  myGroups: [],
  evaluations: [],
  selectedGroupId: "",
  selectedEvaluationId: "",
  detailedRubric: null,
};

function reducer(state: SeeRubricState, action: Action): SeeRubricState {
  switch (action.type) {
    case "SET_STATE":
      return { ...state, ...action.payload };
    default:
      return state;
  }
}

export const useSeeRubric = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const setState = (payload: Partial<SeeRubricState>) =>
    dispatch({ type: "SET_STATE", payload });

  // Load groups where the student is enrolled
  useEffect(() => {
    const fetchData = async () => {
      setState({ loading: true });
      try {
        const user = securityService.getUser() as any;
        const profileId = user?.profile?.id;
        if (!profileId) return;

        const [allGroups, allSubjects, allEvaluations, enrollments] = await Promise.all([
          groupService.get(),
          subjectService.get(),
          evaluationService.get(),
          enrollmentsService.searchByStudentId(profileId),
        ]);

        const enrolledGroupIds = new Set((enrollments || []).map((e: any) => String(e.group_id)));
        const subjectMap = new Map(allSubjects.map((s: any) => [String(s.id), s]));

        const myGroups = allGroups
          .filter((g: any) => enrolledGroupIds.has(String(g.id)))
          .map((g: any) => ({
            ...g,
            subjectName: subjectMap.get(String(g.subject_id))?.name ?? "—",
            subjectCode: subjectMap.get(String(g.subject_id))?.code ?? "—",
          }));

        setState({ myGroups, evaluations: allEvaluations, loading: false });
      } catch (err) {
        console.error("Error loading SeeRubric data:", err);
        setState({ loading: false });
      }
    };
    fetchData();
  }, []);

  // Evaluations filtered by selected group
  const groupEvaluations = useMemo(() => {
    if (!state.selectedGroupId) return [];
    return state.evaluations.filter(
      (e: any) => String(e.group_id) === String(state.selectedGroupId)
    );
  }, [state.evaluations, state.selectedGroupId]);

  // Load rubric criteria + scales when evaluation changes
  useEffect(() => {
    setState({ detailedRubric: null });
    if (!state.selectedEvaluationId) return;

    const evalItem = state.evaluations.find((e: any) => String(e.id) === String(state.selectedEvaluationId));
    if (!evalItem?.rubric_id) return;

    const loadRubric = async () => {
      try {
        const criteria = await criterionService.getCriterionByRubricId(evalItem.rubric_id);
        const criteriaWithScales = await Promise.all(
          criteria.map(async (c: any) => {
            const scales = await scaleService.getScalesByCriterionId(c.id);
            return { ...c, scales };
          })
        );
        const selectedEval = state.evaluations.find((e: any) => String(e.id) === String(state.selectedEvaluationId));
        setState({
          detailedRubric: {
            name: selectedEval?.name ?? "",
            description: selectedEval?.description ?? "",
            criteria: criteriaWithScales,
          },
        });
      } catch (err) {
        console.error("Error loading rubric for SeeRubric:", err);
      }
    };
    loadRubric();
  }, [state.selectedEvaluationId, state.evaluations]);

  return { state, setState, groupEvaluations };
};
