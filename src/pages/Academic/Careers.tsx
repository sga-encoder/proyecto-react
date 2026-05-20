import { useMemo, useReducer } from "react";
import { careerService } from "../../services/Academic/CareerService";
import CreateUpdateCareerModal from "../../components/modal/academic/CreateUpdateCareerModal";
import { careerReducer, initialCareerState } from "../../Reducer/Academic/careerReducer";
import { useCrud } from "../../hooks/useCrud";
import CrudPageLayout from "../../components/layout/CrudPageLayout";
import { 
  entityNameCareer, 
  getColumnsCareer, 
  getActionsCareer, 
  getFilterFieldsCareer, 
  getPagesActionsCareer,
  getCrudModalIconCareer,
  getRenderItemInfoCareer
} from "../../constants/academic/careerConfig";
import { ActionConfig } from "../../models/Components/common/ActionButton";

export default function AcademicCareers() {
  const [state, dispatch] = useReducer(careerReducer, initialCareerState);
  const { createModal } = state;

  const {
    fetchData,
    handleCreate,
    handleUpdate,
    handleStatus: handleDisable,
    handleView,
    confirmStatusChange,
    handleSave
  } = useCrud({
    service: careerService,
    dispatch,
    state,
    entityName: entityNameCareer,
    onLoad: true,
    viewPath: "/details/careers",
  });

  const columns = useMemo(() => getColumnsCareer(), []);
  const actions = useMemo<ActionConfig[]>(() => 
    getActionsCareer(handleUpdate, handleDisable, handleView), 
  [handleUpdate, handleDisable, handleView]);
  
  const filterFields = useMemo(() => getFilterFieldsCareer(), []);
  const pageActions = useMemo(() => getPagesActionsCareer(handleCreate), [handleCreate]);

  const crudModalIcon = useMemo(() => getCrudModalIconCareer, []);
  const renderItemInfo = useMemo(() => getRenderItemInfoCareer, []);

  return (
    <CrudPageLayout
      title={`Gestión de ${entityNameCareer}`}
      description={`Página de gestión de ${entityNameCareer}`}
      breadcrumb={`Gestión De ${entityNameCareer}`}
      state={state}
      dispatch={dispatch}
      columns={columns}
      actions={actions}
      searchFields={["name", "code"]}
      searchPlaceholder={`Buscar ${entityNameCareer}...`}
      filterFields={filterFields}
      pageActions={pageActions}
      createModal={
        <CreateUpdateCareerModal
          isOpen={createModal.isOpen}
          onClose={() => dispatch({ type: "CLOSE_CREATE_MODAL" })}
          onSuccess={fetchData}
          onSave={handleSave}
          data={createModal.selectedItem}
        />
      }
      entityName={entityNameCareer}
      onConfirmStatus={confirmStatusChange}
      crudModalIcon={crudModalIcon}
      renderItemInfo={renderItemInfo}
    />
  );
}