import { useEffect, useMemo, useReducer, useCallback } from "react";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import TableComponent, { ColumnConfig, ActionConfig } from "../../components/tables/TableComponent";
import { Student, RegisterStudent } from "../../models/Users/Student";
import { Teacher, RegisterTeacher } from "../../models/Users/Teacher";
import { studentService } from "../../services/Users/studentService";
import { teacherService } from "../../services/Users/teacherService";
import UserAvatar from "../../components/common/UserAvatar";
import SelectTypeInputs from "../../components/form/composite/SelectTypeInputs";
import Button from "../../components/ui/button/Button";
import { PlusIcon, HorizontaLDots, PencilIcon, BoltIcon, EyeIcon } from "../../icons";
import FilterSection from "../../components/form/composite/FilterSection";
import CreateUpdateUserModal from "../../components/modal/management/Users/CreateUpdateUserModal";
import ActionModal from "../../components/modal/ActionModal";
import { userService } from "../../services/Users/userService";
import { useKeyboard } from "../../hooks/useKeybord";
import ShortcutHint from "../../components/common/ShortcutHint";
import { userReducer, initialUserState } from "../../Reducer/Management/userReducer";
import { toast } from "../../components/ui/toast/Toaster";

export default function ManagementUser() {
  const [state, dispatch] = useReducer(userReducer, initialUserState);
  const { data, filters, createModal, statusModal } = state;

  useEffect(() => {
    fetchData();
  }, []);

  // 🔹 Obtiene los datos de los usuarios
  const fetchData = useCallback(async () => {
    const students = await studentService.get();
    const teachers = await teacherService.get();
    dispatch({ type: "SET_DATA", payload: [...students, ...teachers] });
  }, []);

  const filteredData = useMemo(() => {
    return data.filter((user) => {
      const matchesSearch = 
        !filters.search || 
        `${user.profile.first_name} ${user.profile.last_name}`.toLowerCase().includes(filters.search.toLowerCase()) ||
        user.email.toLowerCase().includes(filters.search.toLowerCase()) ||
        user.code.toLowerCase().includes(filters.search.toLowerCase());
      
      const matchesRole = !filters.role || user.role === filters.role;
      const matchesStatus = !filters.status || String(user.is_active) === filters.status;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [data, filters]);

  const columns: ColumnConfig[] = useMemo(() => [
    { label: "Código", key: "code", type: "text" },
    {
      label: "Usuario",
      key: "user",
      type: "imgText",
      render: (row) => ({
        imgSrc: <UserAvatar seed={row.email} />,
        text: `${row.profile.first_name} ${row.profile.last_name}`
      })
    },
    { label: "Email", key: "email", type: "text" },
    {
      label: "Rol",
      key: "role",
      type: "status",
      render: (row) => ({
        status: row.role,
        textLogic: (s: string) => {
          return s === "STUDENT" ? "Estudiante" : s === "TEACHER" ? "Profesor" : s;
        },
        statusLogic: (s: string) => {
          return s === "STUDENT" ? "success" : s === "TEACHER" ? "warning" : "error";
        },
      })
    },
    {
      label: "Fecha de Creacion",
      key: "created_at",
      type: "date"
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

  const optionsRole = [
    { value: "STUDENT", label: "Estudiante" },
    { value: "TEACHER", label: "Profesor" }
  ];

  const optionsStatus = [
    { value: "true", label: "Activo" },
    { value: "false", label: "Inactivo" }
  ];

  const handleCreate = useCallback(() => {
    dispatch({ type: "OPEN_CREATE_MODAL" });
  }, []);

  const handleUpdate = (userRaw: Student | Teacher) => {
    let user: RegisterStudent | RegisterTeacher = {
      ...userRaw,
      first_name: userRaw.profile.first_name,
      last_name: userRaw.profile.last_name,
      identification: userRaw.profile.identification,
    } as RegisterStudent | RegisterTeacher;
    if (userRaw.role === "TEACHER") {
      user = user as RegisterTeacher;
      user.specialty = userRaw.profile.specialty || "";
      user.phone = userRaw.profile.phone || "";
    }
    dispatch({ type: "OPEN_CREATE_MODAL", payload: user });
  }

  const handleDisable = (user: Student | Teacher) => {
    dispatch({ type: "OPEN_STATUS_MODAL", payload: user });
  }

  const confirmStatusChange = useCallback(async () => {
    if (!statusModal.user) return;
    try {
      const newStatus = !statusModal.user.is_active;
      await userService.update(statusModal.user.id, { is_active: newStatus } as any);
      dispatch({ type: "CLOSE_STATUS_MODAL" });
      toast.success(`Usuario ${newStatus ? "activado" : "desactivado"} correctamente`);
      fetchData();
    } catch (error: any) {
      console.error("Error al cambiar el estado del usuario:", error);
      const errorMessage = error.response?.data?.message || "Error al cambiar el estado del usuario";
      toast.error(errorMessage);
    }
  }, [statusModal.user, fetchData]);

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
        handleUpdate(row as Student | Teacher);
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
            handleDisable(row as Student | Teacher);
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
      description: "Agregar Usuario",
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
        title="Gestión de Usuarios | TailAdmin"
        description="Página de gestión de usuarios"
      />
      <PageBreadcrumb pageTitle="Gestión De Usuarios" />
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <FilterSection
          searchPlaceholder="Buscar usuarios..."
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
              Agregar Usuario
              <ShortcutHint shortcutKey="A" scope="global" className="!static !pl-1.5 !m-0" />
            </Button>
          }
        >
          <div className="flex-1 min-w-[200px]">
            <SelectTypeInputs
              type="select"
              label="Rol"
              options={optionsRole}
              placeholder="Todos los roles"
              value={filters.role}
              onChange={(v) => dispatch({ type: "SET_FILTER", field: "role", value: v })}
              shortcutKey="R"
            />
          </div>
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

        <CreateUpdateUserModal
          isOpen={createModal.isOpen}
          onClose={useCallback(() => dispatch({ type: "CLOSE_CREATE_MODAL" }), [])}
          onSuccess={fetchData}
          data={createModal.selectedUser}
        />

        <ActionModal
          isOpen={statusModal.isOpen}
          onClose={useCallback(() => dispatch({ type: "CLOSE_STATUS_MODAL" }), [])}
          onConfirm={confirmStatusChange}
          icon={<UserAvatar seed={statusModal.user?.email || ""} />}
          title={statusModal.user?.is_active ? "Desactivar Usuario" : "Activar Usuario"}
          question={`¿Estás seguro de que deseas ${statusModal.user?.is_active ? "desactivar" : "activar"} a este usuario?`}
          description={statusModal.user?.is_active 
            ? "El usuario ya no podrá iniciar sesión en la plataforma hasta que sea activado nuevamente."
            : "El usuario recuperará el acceso a la plataforma inmediatamente."}
          data={
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500 dark:text-gray-400">Usuario</span>
                <span className="font-medium text-gray-800 dark:text-white/90">
                  {statusModal.user?.profile.first_name} {statusModal.user?.profile.last_name}
                </span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500 dark:text-gray-400">Rol</span>
                <span className="font-medium text-gray-800 dark:text-white/90 capitalize">
                  {statusModal.user?.role.toLowerCase()}
                </span>
              </div>
            </div>
          }
          confirmLabel={statusModal.user?.is_active ? "Desactivar" : "Activar"}
          variant={statusModal.user?.is_active ? "danger" : "primary"}
        />
      </div>
    </div>
  );
}