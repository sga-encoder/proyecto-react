import { useMemo, useReducer } from "react";
import { Semester } from "../../models/Academic/Semester";
import { semesterService } from "../../services/Academic/SemesterService";
import { PlusIcon, HorizontaLDots, PencilIcon, BoltIcon, EyeIcon, AlertIcon, TrashBinIcon } from "../../icons";
import CreateUpdateSemesterModal from "../../components/modal/academic/CreateUpdateSemesterModal";
import { semesterReducer, initialSemesterState } from "../../Reducer/Academic/semesterReducer";
import { useCrud } from "../../hooks/useCrud";
import InfoList from "../../components/ui/InfoList";
import CrudPageLayout from "../../components/layout/CrudPageLayout";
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

  const columns = useMemo(() => [
    { label: "Código", key: "code", type: "text" as const },
    { label: "Nombre", key: "name", type: "text" as const },
    { label: "Fecha Inicio", key: "start_date", type: "date" as const },
    { label: "Fecha Final", key: "end_date", type: "date" as const },
    {
      label: "Estado", key: "is_active", type: "status" as const,
      render: (row: Semester) => ({
        status: row.is_active,
        textLogic: (s: boolean) => s ? "Activo" : "Inactivo",
        statusLogic: (s: boolean) => s ? "success" : "error",
      })
    },
  ], []);

  const actions = useMemo<ActionConfig[]>(() => [
    {
      shortcut: "e",
      icon: <PencilIcon />,
      onAction: (row) => handleUpdate(row),
    },
    {
      icon: <HorizontaLDots />,
      shortcut: "o",
      actions: [
        {
          name: (row) => row.is_active ? "Desactivar" : "Activar",
          shortcut: "d",
          icon: <BoltIcon />,
          onAction: (row) => handleDisable(row),
        },
        {
          name: "Ver",
          shortcut: "v",
          icon: <EyeIcon />,
          onAction: (row) => handleView(row),
        },
        {
          name: "Eliminar",
          shortcut: "x",
          icon: <TrashBinIcon />,
          onAction: (row) => handleDelete(row),
        }
      ]
    },
  ], [handleUpdate, handleDisable, handleView, handleDelete]);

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