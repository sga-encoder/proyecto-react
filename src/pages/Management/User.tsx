import { useMemo, useReducer } from "react";
import { Student, RegisterStudent } from "../../models/Users/Student";
import { Teacher, RegisterTeacher } from "../../models/Users/Teacher";
import { studentService } from "../../services/Users/studentService";
import { teacherService } from "../../services/Users/teacherService";
import UserAvatar from "../../components/common/UserAvatar";
import { PlusIcon, HorizontaLDots, PencilIcon, BoltIcon, EyeIcon } from "../../icons";
import CreateUpdateUserModal from "../../components/modal/management/CreateUpdateUserModal";
import { userService } from "../../services/Users/userService";
import { userReducer, initialUserState } from "../../Reducer/Management/userReducer";
import { useCrud } from "../../hooks/useCrud";
import InfoList from "../../components/ui/InfoList";
import CrudPageLayout from "../../components/layout/CrudPageLayout";
import { ActionConfig } from "../../components/tables/TableComponent";

export default function ManagementUser() {
  const [state, dispatch] = useReducer(userReducer, initialUserState);
  const { createModal } = state;

  const entityName = "Usuario";

  const {
    fetchData,
    handleCreate,
    handleUpdate,
    handleStatus: handleDisable,
    handleView,
    confirmStatusChange
  } = useCrud({
    service: userService,
    dispatch,
    state,
    entityName: entityName,
    onLoad: true,
    customFetch: async () => {
      const students = await studentService.get();
      const teachers = await teacherService.get();
      dispatch({ type: "SET_DATA", payload: [...students, ...teachers] });
    },
    transformUpdateData: (userRaw) => {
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
      return user;
    }
  });

  const columns = useMemo(() => [
    { label: "Código", key: "code", type: "text" as const },
    {
      label: "Usuario",
      key: "user",
      type: "imgText" as const,
      render: (row: Student | Teacher) => ({
        imgSrc: <UserAvatar seed={row.email} />,
        text: `${row.profile.first_name} ${row.profile.last_name}`
      })
    },
    { label: "Email", key: "email", type: "text" as const },
    {
      label: "Rol",
      key: "role",
      type: "status" as const,
      render: (row: Student | Teacher) => ({
        status: row.role,
        textLogic: (s: string) => s === "STUDENT" ? "Estudiante" : s === "TEACHER" ? "Profesor" : s,
        statusLogic: (s: string) => s === "STUDENT" ? "success" : s === "TEACHER" ? "warning" : "error",
      })
    },
    { label: "Fecha de Creación", key: "created_at", type: "date" as const },
    {
      label: "Estado", key: "is_active", type: "status" as const,
      render: (row: Student | Teacher) => ({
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
      searchFields={[
        "email",
        "code",
        (u: Student | Teacher) => `${u.profile.first_name} ${u.profile.last_name}`,
      ]}
      searchPlaceholder={`Buscar ${entityName}...`}
      filterFields={[
        {
          type: "select",
          name: "role",
          label: "Rol",
          options: [
            { value: "STUDENT", label: "Estudiante" },
            { value: "TEACHER", label: "Profesor" },
          ],
          placeholder: "Todos los roles",
          shortcutKey: "R",
        },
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
        <CreateUpdateUserModal
          isOpen={createModal.isOpen}
          onClose={() => dispatch({ type: "CLOSE_CREATE_MODAL" })}
          onSuccess={fetchData}
          data={createModal.selectedItem}
        />
      }
      entityName={entityName}
      onConfirmStatus={confirmStatusChange}
      crudModalIcon={(item) => <UserAvatar seed={item?.email || ""} />}
      renderItemInfo={(item) => (
        <InfoList items={[
          { label: "Usuario", value: `${item?.profile.first_name} ${item?.profile.last_name}` },
          { label: "Rol", value: item?.role?.toLowerCase(), capitalize: true },
        ]} />
      )}
    />
  );
}