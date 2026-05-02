import { useMemo, useReducer } from "react";
import { Career } from "../../models/Academic/Career";
import { careerService } from "../../services/Academic/CareerService";
import { PlusIcon, HorizontaLDots, PencilIcon, BoltIcon, EyeIcon, AlertIcon } from "../../icons";
import CreateUpdateCareerModal from "../../components/modal/academic/CreateUpdateCareerModal";
import { careerReducer, initialCareerState } from "../../Reducer/Academic/careerReducer";
import { useCrud } from "../../hooks/useCrud";
import InfoList from "../../components/ui/InfoList";
import CrudPageLayout from "../../components/layout/CrudPageLayout";
import { ActionConfig } from "../../components/tables/TableComponent";

export default function AcademicCareers() {
  const [state, dispatch] = useReducer(careerReducer, initialCareerState);
  const { createModal } = state;

  const entityName = "Carrera";

  const {
    fetchData,
    handleCreate,
    handleUpdate,
    handleStatus: handleDisable,
    handleView,
    confirmStatusChange
  } = useCrud({
    service: careerService,
    dispatch,
    state,
    entityName: entityName,
    onLoad: true,
  });

  const columns = useMemo(() => [
    { label: "Código", key: "code", type: "text" as const },
    { label: "Nombre", key: "name", type: "text" as const },
    { label: "Descripción", key: "description", type: "text" as const },
    { label: "Semestres", key: "total_semesters", type: "text" as const },
    {
      label: "Estado", key: "is_active", type: "status" as const,
      render: (row: Career) => ({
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
        }
      ]
    },
  ], [handleUpdate, handleDisable, handleView]);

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
        <CreateUpdateCareerModal
          isOpen={createModal.isOpen}
          onClose={() => dispatch({ type: "CLOSE_CREATE_MODAL" })}
          onSuccess={fetchData}
          data={createModal.selectedItem}
        />
      }
      entityName={entityName}
      onConfirmStatus={confirmStatusChange}
      crudModalIcon={(item) => (
        <div className={`w-12 h-12 flex items-center justify-center rounded-full ${item?.is_active ? 'bg-error-50 text-error-600' : 'bg-warning-50 text-warning-600'}`}>
          <AlertIcon className="w-6 h-6" />
        </div>
      )}
      renderItemInfo={(item) => (
        <InfoList items={[{ label: "Nombre", value: item?.name }]} />
      )}
    />
  );
}