import { useMemo, useReducer, useEffect } from "react";
import { registrationStudentService } from "../../services/Management/RegistrationStudentService";
import CreateUpdateRegistrationStudentModal from "../../components/modal/management/CreateUpdateRegistrationStudentModal";
import { registrationStudentReducer, initialRegistrationStudentState } from "../../Reducer/Management/registrationStudentReducer";
import { useCrud } from "../../hooks/useCrud";
import CrudPageLayout from "../../components/layout/CrudPageLayout";
import {
  entityNameRegistrationStudent,
  getColumnsRegistrationStudent,
  getActionsRegistrationStudent,
  getFilterFieldsRegistrationStudent,
  getPagesActionsRegistrationStudent,
  getCrudModalIconRegistrationStudent,
  getRenderItemInfoRegistrationStudent
} from "../../constants/management/registrationStudentConfig";
import { studentService } from "../../services/Management/Users/studentService";
import { careerService } from "../../services/Academic/CareerService";

export default function ManagementRegistrationStudent() {
  const [state, dispatch] = useReducer(registrationStudentReducer, initialRegistrationStudentState);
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
    service: registrationStudentService,
    dispatch,
    state,
    entityName: entityNameRegistrationStudent,
    onLoad: true,
    viewPath: "/details/registration-students",
  });

  useEffect(() => {
    const loadSecondaryData = async () => {
      try {
        const [careers, students] = await Promise.all([
          careerService.get(),
          studentService.get()
        ]);
        console.log(careers, students);
        dispatch({ type: "SET_CAREERS", payload: careers });
        dispatch({ type: "SET_STUDENTS", payload: students });
      } catch (error) {
        console.error("Error loading secondary data:", error);
      }
    };

    loadSecondaryData();
  }, []);

  const columns = useMemo(() => getColumnsRegistrationStudent(state.careers, state.students), [state.careers, state.students]);
  const actions = useMemo(() =>
    getActionsRegistrationStudent(handleUpdate, handleDisable, handleView),
    [handleUpdate, handleDisable, handleView]);

  const filterFields = useMemo(() => getFilterFieldsRegistrationStudent(), []);
  const pageActions = useMemo(() => getPagesActionsRegistrationStudent(handleCreate), [handleCreate]);

  const crudModalIcon = useMemo(() => getCrudModalIconRegistrationStudent, []);
  const renderItemInfo = useMemo(() => (item: any) => getRenderItemInfoRegistrationStudent(item, state.students), [state.students]);

  return (
    <CrudPageLayout
      title={`Gestión de ${entityNameRegistrationStudent}`}
      description={`Página de gestión de ${entityNameRegistrationStudent}`}
      breadcrumb={`Gestión De ${entityNameRegistrationStudent}`}
      state={state}
      dispatch={dispatch}
      columns={columns}
      actions={actions}
      searchFields={["name"]}
      searchPlaceholder={`Buscar ${entityNameRegistrationStudent}...`}
      filterFields={filterFields}
      pageActions={pageActions}
      createModal={
        <CreateUpdateRegistrationStudentModal
          isOpen={createModal.isOpen}
          onClose={() => dispatch({ type: "CLOSE_CREATE_MODAL" })}
          onSuccess={fetchData}
          onSave={handleSave}
          data={createModal.selectedItem}
          students={state.students}
          careers={state.careers}
        />
      }
      entityName={entityNameRegistrationStudent}
      onConfirmStatus={confirmStatusChange}
      crudModalIcon={crudModalIcon}
      renderItemInfo={renderItemInfo}
    />
  );
}
