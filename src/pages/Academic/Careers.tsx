import { useMemo, useReducer } from "react";
import { careerService } from "../../services/Academic/CareerService";
import { AlertIcon } from "../../icons";
import CreateUpdateCareerModal from "../../components/modal/academic/CreateUpdateCareerModal";
import { careerReducer, initialCareerState } from "../../Reducer/Academic/careerReducer";
import { useCrud } from "../../hooks/useCrud";
import InfoList from "../../components/ui/InfoList";
import CrudPageLayout from "../../components/layout/CrudPageLayout";
import { 
  entityNameCareer, 
  getColumnsCareer, 
  getActionsCareer, 
  getFilterFieldsCareer, 
  getPagesActionsCareer 
} from "../../constants/academic/careerConfig";
import { ActionConfig } from "../../models/Components/common/ActionButton";
import StatusIcon from "../../components/ui/StatusIcon";
import { Icon } from "../../components/ui/Icon";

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
  });

  const columns = useMemo(() => getColumnsCareer(), []);
  const actions = useMemo<ActionConfig[]>(() => 
    getActionsCareer(handleUpdate, handleDisable, handleView), 
  [handleUpdate, handleDisable, handleView]);
  
  const filterFields = useMemo(() => getFilterFieldsCareer(), []);
  const pageActions = useMemo(() => getPagesActionsCareer(handleCreate), [handleCreate]);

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
      crudModalIcon={(item) => (
        <StatusIcon isActive={item?.is_active} icon={<Icon icon={AlertIcon} />} />
      )}
      renderItemInfo={(item) => (
        <InfoList items={[{ label: "Nombre", value: item?.name }]} />
      )}
    />
  );
}