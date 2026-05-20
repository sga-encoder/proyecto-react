import { useMemo, useReducer } from "react";
import { Student, RegisterStudent } from "../../models/Pages/Management/Users/Student";
import { Teacher, RegisterTeacher } from "../../models/Pages/Management/Users/Teacher";
import { studentService } from "../../services/Management/Users/studentService";
import { teacherService } from "../../services/Management/Users/teacherService";
import CreateUpdateUserModal from "../../components/modal/management/CreateUpdateUserModal";
import { userService } from "../../services/Management/Users/userService";
import { userReducer, initialUserState } from "../../Reducer/Management/userReducer";
import { useCrud } from "../../hooks/useCrud";
import CrudPageLayout from "../../components/layout/CrudPageLayout";
import { 
  entityNameUser, 
  getColumnsUser, 
  getActionsUser, 
  getFilterFieldsUser, 
  getPagesActionsUser,
  getCrudModalIconUser,
  getRenderItemInfoUser
} from "../../constants/management/userConfig";

export default function ManagementUser() {
  const [state, dispatch] = useReducer(userReducer, initialUserState);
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
    service: userService,
    dispatch,
    state,
    entityName: entityNameUser,
    onLoad: true,
    customFetch: async () => {
      const students = await studentService.get();
      const teachers = await teacherService.get();
      const allUsers = [...students, ...teachers];
      
      // Filtrar usuarios especiales (NWU-###, GHOST-TCH)
      const regularUsers = allUsers.filter((user: any) => 
        user.code && 
        !user.code.startsWith("NWU-") && 
        user.code !== "GHOST-TCH"
      );
      
      dispatch({ type: "SET_DATA", payload: regularUsers });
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
    },
    viewPath: "/details/users",
  });

  const filterFields = useMemo(() => getFilterFieldsUser(), []);
  const pageActions = useMemo(() => getPagesActionsUser(handleCreate), [handleCreate]);

  const columns = useMemo(() => getColumnsUser(), []);
  const actions = useMemo(() =>
    getActionsUser(handleUpdate, handleDisable, handleView),
    [handleUpdate, handleDisable, handleView]);

  const crudModalIcon = useMemo(() => getCrudModalIconUser, []);
  const renderItemInfo = useMemo(() => getRenderItemInfoUser, []);

  return (
    <CrudPageLayout
      title={`Gestión de ${entityNameUser}`}
      description={`Página de gestión de ${entityNameUser}`}
      breadcrumb={`Gestión De ${entityNameUser}`}
      state={state}
      dispatch={dispatch}
      columns={columns}
      actions={actions}
      searchFields={[
        "email",
        "code",
        (u: Student | Teacher) => `${u.profile.first_name} ${u.profile.last_name}`,
      ]}
      searchPlaceholder={`Buscar ${entityNameUser}...`}
      filterFields={filterFields}
      pageActions={pageActions}
      createModal={
        <CreateUpdateUserModal
          isOpen={createModal.isOpen}
          onClose={() => dispatch({ type: "CLOSE_CREATE_MODAL" })}
          onSuccess={fetchData}
          onSave={handleSave}
          data={createModal.selectedItem}
        />
      }
      entityName={entityNameUser}
      onConfirmStatus={confirmStatusChange}
      crudModalIcon={crudModalIcon}
      renderItemInfo={renderItemInfo}
    />
  );
}