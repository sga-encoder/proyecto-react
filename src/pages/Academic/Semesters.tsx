import { useMemo, useReducer } from "react";
import { semesterService } from "../../services/Academic/SemesterService";
import { PlusIcon, AlertIcon } from "../../icons";
import CreateUpdateSemesterModal from "../../components/modal/academic/CreateUpdateSemesterModal";
import { semesterReducer, initialSemesterState } from "../../Reducer/Academic/semesterReducer";
import { useCrud } from "../../hooks/useCrud";
import InfoList from "../../components/ui/InfoList";
import CrudPageLayout from "../../components/layout/CrudPageLayout";
import { getColumnsSemester, getActionsSemester } from "../../constants/academic/semesterTableConfig";
import { ActionConfig } from "../../components/tables/TableComponent";

export default function AcademicSemesters() {
  const [state, dispatch] = useReducer(semesterReducer, initialSemesterState);
  const { createModal } = state;

  const entityName = "Semestre";


  const {
    fetchData,
    handleCreate,
    handleUpdate,
    handleStatus: handleDisable,
    handleDelete,
    handleView,
    confirmStatusChange,
    confirmDelete
  } = useCrud({
    service: semesterService,
    dispatch,
    state,
    entityName: entityName,
    onLoad: true,
  });

  const columns = useMemo(() => getColumnsSemester(), []);

  const actions = useMemo<ActionConfig[]>(() => 
    getActionsSemester(handleUpdate, handleDisable, handleView, handleDelete), 
  [handleUpdate, handleDisable, handleView, handleDelete]);

  return (
    <CrudPageLayout
      title={`Gestión de ${entityName}`}
      description={`Página de gestión de ${entityName}`}
      breadcrumb={`Gestión De ${entityName}`}
      state={state}
      dispatch={dispatch}
      columns={columns}
      actions={actions}
      searchFields={["name", "code"]}
      searchPlaceholder={`Buscar ${entityName}...`}
      filterFields={[
        {
          type: "select",
          name: "status",
          dataKey: "is_active",
          label: "Estado",
          options: [
            { value: true, label: "Activo" },
            { value: false, label: "Inactivo" },
          ],
          placeholder: "Todos los estados",
          shortcutKey: "E",
        },
      ]}
      pageActions={[
        {
          name: `Agregar ${entityName}`,
          icon: <PlusIcon className="w-4 h-4" />,
          onAction: handleCreate,
          shortcut: "A",
          variant: "primary",
        },
      ]}
      createModal={
        <CreateUpdateSemesterModal
          isOpen={createModal.isOpen}
          onClose={() => dispatch({ type: "CLOSE_CREATE_MODAL" })}
          onSuccess={fetchData}
          data={createModal.selectedItem}
        />
      }
      entityName={entityName}
      onConfirmStatus={confirmStatusChange}
      onConfirmDelete={confirmDelete}
      crudModalIcon={(item) => (
        <div className={`w-12 h-12 flex items-center justify-center rounded-full ${item?.is_active ? 'bg-error-50 text-error-600' : 'bg-warning-50 text-warning-600'}`}>
          <AlertIcon className="w-6 h-6" />
        </div>
      )}
      renderItemInfo={(item) => (
        <InfoList items={[
          { label: "Nombre", value: item?.name },
          { label: "Código", value: item?.code },
        ]} />
      )}
    />
  );
}