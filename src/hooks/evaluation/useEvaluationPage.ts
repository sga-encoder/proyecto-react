import { useMemo, useReducer, useState, useEffect, useCallback } from "react";
import { evaluationService } from "../../services/Evaluation/EvaluationService";
import { evaluationReducer, initialEvaluationState } from "../../Reducer/Evaluation/evaluationReducer";
import { useCrud } from "../useCrud";
import { useFilter } from "../useFilter";
import { ActionConfig } from "../../models/Components/common/ActionButton";
import { gradeService } from "../../services/MyCourses/GradeService";
import { 
  entityNameEvaluation, 
  getColumnsEvaluation, 
  getActionsEvaluation, 
  getFilterFieldsEvaluation, 
  getPagesActionsEvaluation,
  getCrudModalIconEvaluation,
  getRenderItemInfoEvaluation 
} from "../../constants/evaluation/evaluationConfig";

export function useEvaluationPage() {
  const [state, dispatch] = useReducer(evaluationReducer, initialEvaluationState);
  const { createModal, filteredData, filters, data: crudData, rubrics, selectedGroup, loading } = state;

  const [grades, setGrades] = useState<any[]>([]);

  const fetchGrades = useCallback(async () => {
    try {
      const gradesData = await gradeService.get();
      setGrades(gradesData);
    } catch (e) {
      console.error("Failed to load grades in evaluation page", e);
    }
  }, []);

  useEffect(() => {
    if (selectedGroup) {
      fetchGrades();
    }
  }, [selectedGroup, fetchGrades]);

  const evaluationHasSentGrade = useCallback((evaluationId: string) => {
    return grades.some((g) => {
      if (g.status !== "SENT") return false;
      const { evaluationId: decodedEvalId } = gradeService.decodeObservations(g.observations);
      return decodedEvalId === evaluationId;
    });
  }, [grades]);

  const isLockedFields = useMemo(() => {
    if (!createModal.selectedItem?.id) return false;
    return evaluationHasSentGrade(createModal.selectedItem.id);
  }, [createModal.selectedItem, evaluationHasSentGrade]);

  const {
    fetchData,
    handleUpdate,
    handleView,
    confirmStatusChange,
    handleSave
  } = useCrud({
    service: evaluationService,
    dispatch,
    state,
    entityName: entityNameEvaluation,
    onLoad: true,
    viewPath: "/details/evaluations",
  });

  const handleSaveWithRubricRefresh = async (data: any) => {
    await handleSave(data);
    // Refetch rubrics after save to ensure cloned rubrics are available to the UI
    try {
      const { rubricService } = await import("../../services/Rubric/RubricService");
      const updatedRubrics = await rubricService.getAllIncludingClones();
      dispatch({
        type: "SET_DEPENDENCIES",
        payload: {
          subjects: state.subjects,
          groups: state.groups,
          semesters: state.semesters,
          teachers: state.teachers,
          rubrics: updatedRubrics,
        }
      });
    } catch (e) {
      console.error("Failed to refresh rubrics", e);
    }
  };

  const {handleFilterChange, handleClear } = useFilter({ dispatch });

  // For the dropdown, only show original rubrics + the currently selected one
  const modalRubrics = useMemo(() => {
    const selectedId = createModal.selectedItem?.rubric_id;
    const selectedRubric = rubrics.find(r => r.id === selectedId);
    
    return rubrics.filter((r) => {
      // If it's the currently selected rubric for this evaluation, include it
      if (r.id === selectedId) return true;
      
      // Si la rúbrica seleccionada actualmente es un clon, ocultar su versión original
      // para evitar que el usuario vea la misma rúbrica dos veces en el dropdown
      if (selectedRubric?.evaluationId && !r.evaluationId && r.title === selectedRubric.title) {
          return false;
      }
      
      // Otherwise, only include public, non-archived, ORIGINAL rubrics (not clones)
      return r.is_public && !r.is_archived && !r.evaluationId;
    });
  }, [rubrics, createModal.selectedItem]);

  const columns = useMemo(() => getColumnsEvaluation(rubrics), [rubrics]);
  const actions = useMemo<ActionConfig[]>(() => 
    getActionsEvaluation(handleUpdate, handleView), 
  [handleUpdate, handleView]);
  
  const filterFields = useMemo(() => getFilterFieldsEvaluation(), []);
  
  const handleCreateWithGroup = () => {
    dispatch({ 
        type: "OPEN_CREATE_MODAL", 
        payload: { 
            subject_id: state.selectedSubject,
            group_id: selectedGroup 
        } 
    });
  };
  const pageActions = useMemo(() => getPagesActionsEvaluation(handleCreateWithGroup), [handleCreateWithGroup]);

  const crudModalIcon = useMemo(() => getCrudModalIconEvaluation, []);
  const renderItemInfo = useMemo(() => getRenderItemInfoEvaluation, []);

  const evaluationsForSelectedGroup = useMemo(() => {
    return crudData.filter(e => e.group_id === selectedGroup);
  }, [crudData, selectedGroup]);

  return {
    state,
    dispatch,
    createModal,
    filteredData,
    filters,
    rubrics: modalRubrics,
    selectedGroup,
    loading,
    fetchData,
    handleSave: handleSaveWithRubricRefresh,
    confirmStatusChange,
    handleFilterChange,
    handleClear,
    columns,
    actions,
    filterFields,
    pageActions,
    crudModalIcon,
    renderItemInfo,
    evaluationsForSelectedGroup,
    entityNameEvaluation,
    isLockedFields,
  };
}

export default useEvaluationPage;
