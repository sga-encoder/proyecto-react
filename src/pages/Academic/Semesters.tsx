import { useMemo, useReducer } from "react";
import { semesterService } from "../../services/Academic/SemesterService";
import { AlertIcon } from "../../icons";
import CreateUpdateSemesterModal from "../../components/modal/academic/CreateUpdateSemesterModal";
import { semesterReducer, initialSemesterState } from "../../Reducer/Academic/semesterReducer";
import { useCrud } from "../../hooks/useCrud";
import InfoList from "../../components/ui/InfoList";
import CrudPageLayout from "../../components/layout/CrudPageLayout";
import { 
  entityNameSemester, 
  getColumnsSemester, 
  getActionsSemester, 
  getFilterFieldsSemester, 
  getPagesActionsSemester 
} from "../../constants/academic/semesterConfig";
import { ActionConfig } from "../../models/Components/common/ActionButton";
import StatusIcon from "../../components/ui/StatusIcon";
import { Icon } from "../../components/ui/Icon";

export default function AcademicSemesters() {
  const [state, dispatch] = useReducer(semesterReducer, initialSemesterState);
  const { createModal } = state;

  const {
    fetchData,
    handleCreate,
    handleUpdate,
    handleStatus: handleDisable,
    handleDelete,
    handleView,
    confirmStatusChange,
    confirmDelete,
    handleSave
  } = useCrud({
    service: semesterService,
    dispatch,
    state,
    entityName: entityNameSemester,
    onLoad: true,
  });

  const columns = useMemo(() => getColumnsSemester(), []);
  const actions = useMemo<ActionConfig[]>(() => 
    getActionsSemester(handleUpdate, handleDisable, handleView, handleDelete), 
  [handleUpdate, handleDisable, handleView, handleDelete]);

  const filterFields = useMemo(() => getFilterFieldsSemester(), []);
  const pageActions = useMemo(() => getPagesActionsSemester(handleCreate), [handleCreate]);

  return (
    <CrudPageLayout
      title={`Gestión de ${entityNameSemester}`}
      description={`Página de gestión de ${entityNameSemester}`}
      breadcrumb={`Gestión De ${entityNameSemester}`}
      state={state}
      dispatch={dispatch}
      columns={columns}
      actions={actions}
      searchFields={["name", "code"]}
      searchPlaceholder={`Buscar ${entityNameSemester}...`}
      filterFields={filterFields}
      pageActions={pageActions}
      createModal={
        <CreateUpdateSemesterModal
          isOpen={createModal.isOpen}
          onClose={() => dispatch({ type: "CLOSE_CREATE_MODAL" })}
          onSuccess={fetchData}
          onSave={handleSave}
          data={createModal.selectedItem}
        />
      }
      entityName={entityNameSemester}
      onConfirmStatus={confirmStatusChange}
      onConfirmDelete={confirmDelete}
      crudModalIcon={(item) => (
        <StatusIcon isActive={item?.is_active} icon={<Icon icon={AlertIcon} />} />
      )}
      renderItemInfo={(item) => (
        <InfoList items={[
          { label: "Nombre", value: item?.name },
          { label: "Código", value: item?.code }
        ]} />
      )}
    />
  );
}