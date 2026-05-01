import { useEffect, useMemo, useReducer, useCallback } from "react";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import TableComponent, { ColumnConfig, ActionConfig } from "../../components/tables/TableComponent";
import { Career } from "../../models/Academic/Career";
import { careerService } from "../../services/Academic/CareerService";
import SelectTypeInputs from "../../components/form/composite/SelectTypeInputs";
import Button from "../../components/ui/button/Button";
import { PlusIcon, HorizontaLDots, PencilIcon, BoltIcon, EyeIcon, AlertIcon } from "../../icons";
import FilterSection from "../../components/form/composite/FilterSection";
import CreateUpdateCareerModal from "../../components/modal/academic/CreateUpdateCareerModal";
import ActionModal from "../../components/modal/ActionModal";
import { useKeyboard } from "../../hooks/useKeybord";
import ShortcutHint from "../../components/common/ShortcutHint";
import { careerReducer, initialCareerState } from "../../Reducer/Academic/careerReducer";
import { toast } from "../../components/ui/toast/Toaster";

export default function AcademicCareers() {
  const [state, dispatch] = useReducer(careerReducer, initialCareerState);
  const { data, filters, createModal, statusModal } = state;

  useEffect(() => {
    fetchData();
  }, []);

  // 🔹 Obtiene los datos de los usuarios
  const fetchData = useCallback(async () => {
    const careers = await careerService.get();
    dispatch({ type: "SET_DATA", payload: careers });
  }, []);

  const filteredData = useMemo(() => {
    return data.filter((career) => {
      const matchesSearch =
        !filters.search ||
        `${career.name}`.toLowerCase().includes(filters.search.toLowerCase()) ||
        career.code.toLowerCase().includes(filters.search.toLowerCase());

      const matchesStatus = !filters.status || String(career.is_active) === filters.status;

      return matchesSearch && matchesStatus;
    });
  }, [data, filters]);

  const columns: ColumnConfig[] = useMemo(() => [
    { label: "Código", key: "code", type: "text" },
    {
      label: "Nombre",
      key: "name",
      type: "text"
    },
    {
      label: "Descripción",
      key: "description",
      type: "text",
    },
    {
      label: "Semestres",
      key: "total_semesters",
      type: "text",
    },
    {
      label: "Estado", key: "is_active", type: "status",
      render: (row) => ({
        status: row.is_active,
        textLogic: (s: boolean) => {
          return s ? "Activo" : "Inactivo";
        },
        statusLogic: (s: boolean) => {
          return s ? "success" : "error";
        },
      })
    },
  ], []);

  const optionsStatus = [
    { value: "true", label: "Activo" },
    { value: "false", label: "Inactivo" }
  ];

  const handleCreate = useCallback(() => {
    dispatch({ type: "OPEN_CREATE_MODAL" });
  }, []);

  const handleUpdate = (careerRaw: Career) => {
    let career = {
      ...careerRaw,
    }
    dispatch({ type: "OPEN_CREATE_MODAL", payload: career });
  }

  const handleDisable = (career: Career) => {
    dispatch({ type: "OPEN_STATUS_MODAL", payload: career });
  }

  const confirmStatusChange = useCallback(async () => {
    if (!statusModal.career) return;
    try {
      const newStatus = !statusModal.career.is_active;
      await careerService.update(statusModal.career.id, { is_active: newStatus } as any);
      dispatch({ type: "CLOSE_STATUS_MODAL" });
      toast.success(`Carrera ${newStatus ? "activada" : "desactivada"} correctamente`);
      fetchData();
    } catch (error: any) {
      console.error("Error al cambiar el estado de la carrera:", error);
      const errorMessage = error.response?.data?.message || "Error al cambiar el estado";
      toast.error(errorMessage);
    }
  }, [statusModal.career, fetchData]);

  const handleView = () => {
    console.log(" ver usuario")
  }

  const clearFilters = useCallback(() => {
    dispatch({ type: "RESET_FILTERS" });
  }, []);


  const actions: ActionConfig[] = useMemo(() => [
    {
      shortcut: "e",
      icon: <PencilIcon />,
      onAction: (row) => {
        handleUpdate(row as Career);
      },
    },
    {
      icon: <HorizontaLDots />,
      shortcut: "o",
      actions: [
        {
          name: (row) => row.is_active ? "Desactivar" : "Activar",
          shortcut: "d",
          icon: <BoltIcon />,
          onAction: (row) => {
            handleDisable(row as Career);
          },
        },
        {
          name: "Ver",
          shortcut: "v",
          icon: <EyeIcon />,
          onAction: () => {
            handleView();
          },
        }
      ]
    },
  ], []);

  const userShortcuts = useMemo(() => ({
    "add-user": {
      key: "A",
      mod: true,
      alt: true,
      scope: "global" as const,
      description: "Agregar Carrera",
      handler: handleCreate,
    },
    "clear-filters": {
      key: "L",
      mod: true,
      alt: true,
      scope: "global" as const,
      description: "Limpiar filtros",
      handler: clearFilters,
    },
  }), [handleCreate, clearFilters]);

  useKeyboard({
    shortcuts: userShortcuts,
  });

  return (
    <div>
      <PageMeta
        title="Gestión de Carreras | TailAdmin"
        description="Página de gestión de carreras"
      />
      <PageBreadcrumb pageTitle="Gestión De Carreras" />
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <FilterSection
          searchPlaceholder="Buscar carreras..."
          onSearch={(val) => dispatch({ type: "SET_FILTER", field: "search", value: val })}
          searchShortcutKey="F"
          primaryAction={
            <Button
              onClick={handleCreate}
              variant="primary"
              size="sm"
              startIcon={<PlusIcon className="w-4 h-4" />}
              className="relative"
            >
              Agregar Carrera
              <ShortcutHint shortcutKey="A" scope="global" className="!static !pl-1.5 !m-0" />
            </Button>
          }
        >
          <div className="flex-1 min-w-[200px]">
            <SelectTypeInputs
              type="select"
              label="Estado"
              options={optionsStatus}
              placeholder="Todos los estados"
              value={filters.status}
              onChange={(v) => dispatch({ type: "SET_FILTER", field: "status", value: v })}
              shortcutKey="E"
            />
          </div>
          <div className="flex items-center gap-3 lg:pb-[1px]">
            <Button
              onClick={clearFilters}
              variant="outline"
              size="sm"
              className="w-full lg:w-auto flex items-center justify-center gap-2"
            >
              Limpiar
              <ShortcutHint shortcutKey="L" scope="global" className="!static !pl-1.5 !m-0" />
            </Button>
          </div>
        </FilterSection>

        <div className="p-4 sm:p-6">
          <div className="space-y-6">
            <TableComponent columns={columns} data={filteredData} actions={actions} />
          </div>
        </div>

        <CreateUpdateCareerModal
          isOpen={createModal.isOpen}
          onClose={useCallback(() => dispatch({ type: "CLOSE_CREATE_MODAL" }), [])}
          onSuccess={fetchData}
          data={createModal.selectedCareer}
        />

        <ActionModal
          isOpen={statusModal.isOpen}
          onClose={useCallback(() => dispatch({ type: "CLOSE_STATUS_MODAL" }), [])}
          onConfirm={confirmStatusChange}
          icon={
            <div className={`w-12 h-12 flex items-center justify-center rounded-full ${statusModal.career?.is_active ? 'bg-error-50 text-error-600' : 'bg-warning-50 text-warning-600'}`}>
              <AlertIcon className="w-6 h-6" />
            </div>
          }
          title={statusModal.career?.is_active ? "Desactivar Carrera" : "Activar Carrera"}
          question={`¿Estás seguro de que deseas ${statusModal.career?.is_active ? "desactivar" : "activar"} a esta carrera?`}
          description={statusModal.career?.is_active
            ? "La carrera ya no podrá ser utilizada en la plataforma hasta que sea activada nuevamente."
            : "La carrera podrá ser utilizada en la plataforma inmediatamente."}
          data={
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500 dark:text-gray-400">Nombre</span>
                <span className="font-medium text-gray-800 dark:text-white/90">
                  {statusModal.career?.name}
                </span>
              </div>
            </div>
          }
        />
      </div>
    </div>
  );
}