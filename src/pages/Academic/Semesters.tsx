import { useMemo, useReducer } from "react";
import { semesterService } from "../../services/Academic/SemesterService";
import { PlusIcon, AlertIcon } from "../../icons";
import CreateUpdateSemesterModal from "../../components/modal/academic/CreateUpdateSemesterModal";
import { semesterReducer, initialSemesterState } from "../../Reducer/Academic/semesterReducer";
import { useCrud } from "../../hooks/useCrud";
import InfoList from "../../components/ui/InfoList";
import CrudPageLayout from "../../components/layout/CrudPageLayout";
import { getColumnsSemester, getActionsSemester } from "../../constants/academic/semesterTableConfig";
import { ActionConfig } from "../../models/Components/common/ActionButton";
import StatusIcon from "../../components/ui/StatusIcon";
import { Icon } from "../../components/ui/Icon";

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
          icon: <Icon icon={PlusIcon} size={4} />,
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
        <StatusIcon isActive={item?.is_active} icon={<Icon icon={AlertIcon} />} />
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