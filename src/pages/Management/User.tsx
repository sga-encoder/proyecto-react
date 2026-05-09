import { useMemo, useReducer } from "react";
import { Student, RegisterStudent } from "../../models/Pages/Users/Student";
import { Teacher, RegisterTeacher } from "../../models/Pages/Users/Teacher";
import { studentService } from "../../services/Users/studentService";
import { teacherService } from "../../services/Users/teacherService";
import UserAvatar from "../../components/common/UserAvatar";
import { PlusIcon } from "../../icons";
import CreateUpdateUserModal from "../../components/modal/management/CreateUpdateUserModal";
import { userService } from "../../services/Users/userService";
import { userReducer, initialUserState } from "../../Reducer/Management/userReducer";
import { useCrud } from "../../hooks/useCrud";
import InfoList from "../../components/ui/InfoList";
import CrudPageLayout from "../../components/layout/CrudPageLayout";
import { getColumnsUser, getActionsUser } from "../../constants/management/userTableConfig";
import { ActionConfig } from "../../models/Components/common/ActionButton";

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

  const columns = useMemo(() => getColumnsUser(), []);

  const actions = useMemo<ActionConfig[]>(() => 
    getActionsUser(handleUpdate, handleDisable, handleView), 
  [handleUpdate, handleDisable, handleView]);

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