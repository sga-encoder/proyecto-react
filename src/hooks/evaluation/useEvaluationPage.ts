import { useMemo, useReducer } from "react";
import { evaluationService } from "../../services/Evaluation/EvaluationService";
import { evaluationReducer, initialEvaluationState } from "../../Reducer/Evaluation/evaluationReducer";
import { useCrud } from "../useCrud";
import { useFilter } from "../useFilter";
import { ActionConfig } from "../../models/Components/common/ActionButton";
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

  const {
    fetchData,
    handleUpdate,
    handleStatus: handleDisable,
    handleView,
    confirmStatusChange,
    handleSave
  } = useCrud({
    service: evaluationService,
    dispatch,
    state,
    entityName: entityNameEvaluation,
    onLoad: true,
  });

  const {handleFilterChange, handleClear } = useFilter({ dispatch });

  const columns = useMemo(() => getColumnsEvaluation(rubrics), [rubrics]);
  const actions = useMemo<ActionConfig[]>(() => 
    getActionsEvaluation(handleUpdate, handleDisable, handleView), 
  [handleUpdate, handleDisable, handleView]);
  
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
    rubrics,
    selectedGroup,
    loading,
    fetchData,
    handleSave,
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
  };
}

export default useEvaluationPage;
