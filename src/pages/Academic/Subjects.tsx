import { useMemo, useReducer } from "react";
import { subjectService } from "../../services/Academic/SubjectService";
import CreateUpdateSubjectModal from "../../components/modal/academic/CreateUpdateSubjectModal";
import { subjectReducer, initialSubjectState } from "../../Reducer/Academic/subjectReducer";
import { useCrud } from "../../hooks/useCrud";
import CrudPageLayout from "../../components/layout/CrudPageLayout";
import { 
  entityNameSubject, 
  getColumnsSubject, 
  getActionsSubject, 
  getFilterFieldsSubject, 
  getPagesActionsSubject,
  getCrudModalIconSubject,
  getRenderItemInfoSubject
} from "../../constants/academic/subjectConfig";

export default function AcademicSubjects() {
  const [state, dispatch] = useReducer(subjectReducer, initialSubjectState);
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
    service: subjectService,
    dispatch,
    state,
    entityName: entityNameSubject,
    onLoad: true,
    viewPath: "/details/subjects",
  });

  const columns = useMemo(() => getColumnsSubject(), []);
  const actions = useMemo(() => 
    getActionsSubject(handleUpdate, handleDisable, handleView), 
  [handleUpdate, handleDisable, handleView]);

  const filterFields = useMemo(() => getFilterFieldsSubject(), []);
  const pageActions = useMemo(() => getPagesActionsSubject(handleCreate), [handleCreate]);

  const crudModalIcon = useMemo(() => getCrudModalIconSubject, []);
  const renderItemInfo = useMemo(() => getRenderItemInfoSubject, []);

  return (
    <CrudPageLayout
      title={`Gestión de ${entityNameSubject}`}
      description={`Página de gestión de ${entityNameSubject}`}
      breadcrumb={`Gestión De ${entityNameSubject}`}
      state={state}
      dispatch={dispatch}
      columns={columns}
      actions={actions}
      searchFields={["name", "code"]}
      searchPlaceholder={`Buscar ${entityNameSubject}...`}
      filterFields={filterFields}
      pageActions={pageActions}
      createModal={
        <CreateUpdateSubjectModal
          isOpen={createModal.isOpen}
          onClose={() => dispatch({ type: "CLOSE_CREATE_MODAL" })}
          onSuccess={fetchData}
          onSave={handleSave}
          data={createModal.selectedItem}
        />
      }
      entityName={entityNameSubject}
      onConfirmStatus={confirmStatusChange}
      crudModalIcon={crudModalIcon}
      renderItemInfo={renderItemInfo}
    />
  );
}