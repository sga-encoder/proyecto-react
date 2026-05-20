import { useMemo, useReducer, useEffect } from "react";
import { groupService } from "../../services/Academic/GroupService";
import CreateUpdateGroupModal from "../../components/modal/academic/CreateUpdateGroupModal";
import { groupReducer, initialGroupState } from "../../Reducer/Academic/groupReducer";
import { useCrud } from "../../hooks/useCrud";
import CrudPageLayout from "../../components/layout/CrudPageLayout";
import { 
  entityNameGroup, 
  getColumnsGroup, 
  getActionsGroup, 
  getFilterFieldsGroup, 
  getPagesActionsGroup,
  getCrudModalIconGroup,
  getRenderItemInfoGroup 
} from "../../constants/academic/groupConfig";
import { ActionConfig } from "../../models/Components/common/ActionButton";
import { teacherService } from "../../services/Management/Users/teacherService";
import { subjectService } from "../../services/Academic/SubjectService";
import { semesterService } from "../../services/Academic/SemesterService";

export default function AcademicGroup() {
  const [state, dispatch] = useReducer(groupReducer, initialGroupState);
  const { createModal } = state;

  const {
    fetchData,
    handleCreate,
    handleUpdate,
    handleDelete,
    handleView,
    confirmStatusChange,
    confirmDelete,
    handleSave
  } = useCrud({
    service: groupService,
    dispatch,
    state,
    entityName: entityNameGroup,
    onLoad: true,
    viewPath: "/details/groups",
  });

   useEffect(() => {
      const loadSecondaryData = async () => {
        try {
          const [teachers, subjects, semesters] = await Promise.all([
            teacherService.get(),
            subjectService.get(),
            semesterService.get()

          ]);
          console.log(teachers, subjects, semesters);
          dispatch({ type: "SET_TEACHERS", payload: teachers });
          dispatch({ type: "SET_SUBJECTS", payload: subjects });
          dispatch({ type: "SET_SEMESTERS", payload: semesters });
        } catch (error) {
          console.error("Error loading secondary data:", error);
        }
      };
  
      loadSecondaryData();
    }, []);

  const columns = useMemo(() => getColumnsGroup(state.semesters, state.subjects, state.teachers), [state.semesters, state.subjects, state.teachers]);
  const actions = useMemo<ActionConfig[]>(() => 
    getActionsGroup(handleUpdate, handleDelete,handleView), 
  [handleUpdate, handleDelete, handleView]);
  
  const filterFields = useMemo(() => getFilterFieldsGroup(), []);
  const pageActions = useMemo(() => getPagesActionsGroup(handleCreate), [handleCreate]);

  const crudModalIcon = useMemo(() => getCrudModalIconGroup, []);
  const renderItemInfo = useMemo(() => (item: any) => getRenderItemInfoGroup(item, state.semesters, state.subjects, state.teachers), [state.semesters, state.subjects, state.teachers]);

  return (
    <CrudPageLayout
      title={`Gestión de ${entityNameGroup}`}
      description={`Página de gestión de ${entityNameGroup}`}
      breadcrumb={`Gestión De ${entityNameGroup}`}
      state={state}
      dispatch={dispatch}
      columns={columns}
      actions={actions}
      searchFields={["name"]}
      searchPlaceholder={`Buscar ${entityNameGroup}...`}
      filterFields={filterFields}
      pageActions={pageActions}
      createModal={
        <CreateUpdateGroupModal
          isOpen={createModal.isOpen}
          onClose={() => dispatch({ type: "CLOSE_CREATE_MODAL" })}
          onSuccess={fetchData}
          onSave={handleSave}
          data={createModal.selectedItem}
          subjects={state.subjects}
          semesters={state.semesters}
        />
      }
      entityName={entityNameGroup}
      onConfirmStatus={confirmStatusChange}
      onConfirmDelete={confirmDelete}
      crudModalIcon={crudModalIcon}
      renderItemInfo={renderItemInfo}
    />
  );
}
