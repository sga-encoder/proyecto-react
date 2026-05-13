import { useMemo, useReducer } from "react";
import { registrationStudentService } from "../../services/Users/RegistrationStudentService";
import { AlertIcon } from "../../icons";
import CreateUpdateRegistrationStudentModal from "../../components/modal/users/CreateUpdateRegistrationStudentModal";
import { registrationStudentReducer, initialRegistrationStudentState } from "../../Reducer/Users/registrationStudentReducer";
import { useCrud } from "../../hooks/useCrud";
import InfoList from "../../components/ui/InfoList";
import CrudPageLayout from "../../components/layout/CrudPageLayout";
import { 
  entityNameRegistrationStudent, 
  getColumnsRegistrationStudent, 
  getActionsRegistrationStudent, 
  getFilterFieldsRegistrationStudent, 
  getPagesActionsRegistrationStudent 
} from "../../constants/users/registrationStudentConfig";
import { ActionConfig } from "../../models/Components/common/ActionButton";
import StatusIcon from "../../components/ui/StatusIcon";
import { Icon } from "../../components/ui/Icon";

export default function UsersRegistrationStudent() {
  const [state, dispatch] = useReducer(registrationStudentReducer, initialRegistrationStudentState);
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
    service: registrationStudentService,
    dispatch,
    state,
    entityName: entityNameRegistrationStudent,
    onLoad: true,
  });

  const columns = useMemo(() => getColumnsRegistrationStudent(), []);
  const actions = useMemo<ActionConfig[]>(() => 
    getActionsRegistrationStudent(handleUpdate, handleDisable, handleView), 
  [handleUpdate, handleDisable, handleView]);
  
  const filterFields = useMemo(() => getFilterFieldsRegistrationStudent(), []);
  const pageActions = useMemo(() => getPagesActionsRegistrationStudent(handleCreate), [handleCreate]);

  return (
    <CrudPageLayout
      title={`Gestión de ${entityNameRegistrationStudent}`}
      description={`Página de gestión de ${entityNameRegistrationStudent}`}
      breadcrumb={`Gestión De ${entityNameRegistrationStudent}`}
      state={state}
      dispatch={dispatch}
      columns={columns}
      actions={actions}
      searchFields={["name"]}
      searchPlaceholder={`Buscar ${entityNameRegistrationStudent}...`}
      filterFields={filterFields}
      pageActions={pageActions}
      createModal={
        <CreateUpdateRegistrationStudentModal
          isOpen={createModal.isOpen}
          onClose={() => dispatch({ type: "CLOSE_CREATE_MODAL" })}
          onSuccess={fetchData}
          onSave={handleSave}
          data={createModal.selectedItem}
        />
      }
      entityName={entityNameRegistrationStudent}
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
