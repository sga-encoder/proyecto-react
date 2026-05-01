import { useEffect, useMemo, useReducer, useCallback } from "react";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import TableComponent, { ColumnConfig, ActionConfig } from "../../components/tables/TableComponent";
import { Semester } from "../../models/Academic/Semester";
import { semesterService } from "../../services/Academic/SemesterService";
import SelectTypeInputs from "../../components/form/composite/SelectTypeInputs";
import Button from "../../components/ui/button/Button";
import { PlusIcon, HorizontaLDots, PencilIcon, BoltIcon, EyeIcon, AlertIcon, TrashBinIcon } from "../../icons";
import FilterSection from "../../components/form/composite/FilterSection";
import CreateUpdateSemesterModal from "../../components/modal/academic/CreateUpdateSemesterModal";
import ActionModal from "../../components/modal/ActionModal";
import { useKeyboard } from "../../hooks/useKeybord";
import ShortcutHint from "../../components/common/ShortcutHint";
import { semesterReducer, initialSemesterState } from "../../Reducer/Academic/semesterReducer";
import { toast } from "../../components/ui/toast/Toaster";

export default function AcademicSemesters() {
    const [state, dispatch] = useReducer(semesterReducer, initialSemesterState);
    const { data, filters, createModal, statusModal, deleteModal } = state;

    useEffect(() => {
        fetchData();
    }, []);

    // 🔹 Obtiene los datos de los usuarios
    const fetchData = useCallback(async () => {
        const semesters = await semesterService.get();
        dispatch({ type: "SET_DATA", payload: semesters });
    }, []);

    const filteredData = useMemo(() => {
        return data.filter((semester) => {
            const matchesSearch =
                !filters.search ||
                `${semester.name}`.toLowerCase().includes(filters.search.toLowerCase()) ||
                semester.code.toLowerCase().includes(filters.search.toLowerCase());

            const matchesStatus = !filters.status || String(semester.is_active) === filters.status;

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
        // {
        //     label: "Carrera",
        //     key: "career",
        //     type: "text",
        //     // render: (row) => row.career?.name || "Sin carrera",
        // },
        {
            label: "Fecha Inicio",
            key: "start_date",
            type: "date",
        },
        {
            label: "Fecha Final",
            key: "end_date",
            type: "date",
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

    const handleUpdate = (semesterRaw: Semester) => {
        let semester = {
            ...semesterRaw,
        }
        dispatch({ type: "OPEN_CREATE_MODAL", payload: semester });
    }

    const handleDisable = (semester: Semester) => {
        dispatch({ type: "OPEN_STATUS_MODAL", payload: semester });
    }

    const handleDelete = (semester: Semester) => {
        dispatch({ type: "OPEN_DELETE_MODAL", payload: semester });
    }

    const confirmStatusChange = useCallback(async () => {
        if (!statusModal.semester) return;
        try {
            const newStatus = !statusModal.semester.is_active;
            await semesterService.update(statusModal.semester.id, { is_active: newStatus } as any);
            dispatch({ type: "CLOSE_STATUS_MODAL" });
            toast.success(`Semestre ${newStatus ? "activado" : "desactivado"} correctamente`);
            fetchData();
        } catch (error: any) {
            console.error("Error al cambiar el estado del semestre:", error);
            const errorMessage = error.response?.data?.message || "Error al cambiar el estado";
            toast.error(errorMessage);
        }
    }, [statusModal.semester, fetchData]);

    const confirmDelete = useCallback(async () => {
        if (!deleteModal.semester) return;
        try {
            await semesterService.delete(deleteModal.semester.id);
            dispatch({ type: "CLOSE_DELETE_MODAL" });
            toast.success("Semestre eliminado correctamente");
            fetchData();
        } catch (error: any) {
            console.error("Error al eliminar el semestre:", error);
            const errorMessage = error.response?.data?.message || "Error al eliminar";
            toast.error(errorMessage);
        }
    }, [deleteModal.semester, fetchData]);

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
                handleUpdate(row as Semester);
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
                        handleDisable(row as Semester);
                    },
                },
                {
                    name: "Ver",
                    shortcut: "v",
                    icon: <EyeIcon />,
                    onAction: () => {
                        handleView();
                    },
                },
                {
                    name: "Eliminar",
                    shortcut: "x",
                    icon: <TrashBinIcon />,
                    onAction: (row) => {
                        handleDelete(row as Semester);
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
            description: "Agregar Semestre",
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
                title="Gestión de Semestres | TailAdmin"
                description="Página de gestión de semestres"
            />
            <PageBreadcrumb pageTitle="Gestión De Semestres" />
            <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
                <FilterSection
                    searchPlaceholder="Buscar semestres..."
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
                            Agregar Semestre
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

                <CreateUpdateSemesterModal
                    isOpen={createModal.isOpen}
                    onClose={useCallback(() => dispatch({ type: "CLOSE_CREATE_MODAL" }), [])}
                    onSuccess={fetchData}
                    data={createModal.selectedSemester}
                />

                <ActionModal
                    isOpen={statusModal.isOpen}
                    onClose={useCallback(() => dispatch({ type: "CLOSE_STATUS_MODAL" }), [])}
                    onConfirm={confirmStatusChange}
                    icon={
                        <div className={`w-12 h-12 flex items-center justify-center rounded-full ${statusModal.semester?.is_active ? 'bg-error-50 text-error-600' : 'bg-warning-50 text-warning-600'}`}>
                        <AlertIcon className="w-6 h-6" />
                        </div>
                    }
                    title={statusModal.semester?.is_active ? "Desactivar Semestre" : "Activar Semestre"}
                    question={`¿Estás seguro de que deseas ${statusModal.semester?.is_active ? "desactivar" : "activar"} este semestre?`}
                    description={statusModal.semester?.is_active
                        ? "El semestre ya no podrá ser utilizado en la plataforma hasta que sea activado nuevamente."
                        : "El semestre podrá ser utilizado en la plataforma inmediatamente."}
                    data={
                        <div className="space-y-3">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-gray-500 dark:text-gray-400">Nombre</span>
                                <span className="font-medium text-gray-800 dark:text-white/90">
                                    {statusModal.semester?.name}
                                </span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-gray-500 dark:text-gray-400">Código</span>
                                <span className="font-medium text-gray-800 dark:text-white/90">
                                    {statusModal.semester?.code}
                                </span>
                            </div>
                        </div>
                    }
                    confirmLabel={statusModal.semester?.is_active ? "Desactivar" : "Activar"}
                    variant={statusModal.semester?.is_active ? "danger" : "primary"}
                />

                <ActionModal
                    isOpen={deleteModal.isOpen}
                    onClose={useCallback(() => dispatch({ type: "CLOSE_DELETE_MODAL" }), [])}
                    onConfirm={confirmDelete}
                    icon={
                        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-error-50 text-error-600">
                            <TrashBinIcon className="w-6 h-6" />
                        </div>
                    }
                    title="Eliminar Semestre"
                    question={`¿Estás seguro de que deseas eliminar el semestre "${deleteModal.semester?.name}"?`}
                    description="Esta acción no se puede deshacer y se eliminarán todos los datos asociados."
                    confirmLabel="Eliminar"
                    variant="danger"
                />
            </div>
        </div>
    );
}