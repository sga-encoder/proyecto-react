import { useMemo, useReducer } from "react";
import { subjectService } from "../../services/Academic/SubjectService";
import { PlusIcon, AlertIcon } from "../../icons";
import CreateUpdateSubjectModal from "../../components/modal/academic/CreateUpdateSubjectModal";
import { subjectReducer, initialSubjectState } from "../../Reducer/Academic/subjectReducer";
import { useCrud } from "../../hooks/useCrud";
import InfoList from "../../components/ui/InfoList";
import CrudPageLayout from "../../components/layout/CrudPageLayout";
import { getColumnsSubject, getActionsSubject } from "../../constants/academic/subjectTableConfig";
import { ActionConfig } from "../../models/Components/common/ActionButton";
import StatusIcon from "../../components/ui/StatusIcon";
import { Icon } from "../../components/ui/Icon";

export default function AcademicSubjects() {
  const [state, dispatch] = useReducer(subjectReducer, initialSubjectState);
  const { createModal } = state;

  const entityName = "Asignatura";

  const {
    fetchData,
    handleCreate,
    handleUpdate,
    handleStatus: handleDisable,
    handleView,
    confirmStatusChange
  } = useCrud({
    service: subjectService,
    dispatch,
    state,
    entityName: entityName,
    onLoad: true,
  });

  const columns = useMemo(() => getColumnsSubject(), []);

  const actions = useMemo<ActionConfig[]>(() => 
    getActionsSubject(handleUpdate, handleDisable, handleView), 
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
          icon: <Icon icon={PlusIcon} size={4} />,
          onAction: handleCreate,
          shortcut: "A",
          variant: "primary",
        },
      ]}
      createModal={
        <CreateUpdateSubjectModal
          isOpen={createModal.isOpen}
          onClose={() => dispatch({ type: "CLOSE_CREATE_MODAL" })}
          onSuccess={fetchData}
          data={createModal.selectedItem}
        />
      }
      entityName={entityName}
      onConfirmStatus={confirmStatusChange}
      crudModalIcon={(item) => (
        <StatusIcon isActive={item?.is_active} icon={<Icon icon={AlertIcon} />} />
      )}
      renderItemInfo={(item) => (
        <InfoList items={[
          { label: "Nombre", value: item?.name },
          { label: "Código", value: item?.code },
          { label: "Créditos", value: item?.credits }
        ]} />
      )}
    />
  );
}