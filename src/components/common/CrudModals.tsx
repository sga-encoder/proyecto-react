import React from "react";
import ActionModal from "../modal/ActionModal";

interface CrudModalsProps {
  state: any;
  dispatch: any;
  entityName: string;
  onConfirmStatus: () => void;
  onConfirmDelete?: () => void;
  renderItemInfo?: (item: any) => React.ReactNode;
  icon?: (item: any) => React.ReactNode;
}

/**
 * Componente centralizado para los modales de confirmación de CRUD (Estado y Eliminación)
 */
const CrudModals: React.FC<CrudModalsProps> = ({
  state,
  dispatch,
  entityName,
  onConfirmStatus,
  onConfirmDelete,
  renderItemInfo,
  icon,
}) => {
  const { statusModal, deleteModal } = state;

  return (
    <>
      {/* Modal de Cambio de Estado (Activar/Desactivar) */}
      <ActionModal
        isOpen={statusModal.isOpen}
        onClose={() => dispatch({ type: "CLOSE_STATUS_MODAL" })}
        onConfirm={onConfirmStatus}
        icon={icon ? icon(statusModal.item) : null}
        title={`${statusModal.item?.is_active ? "Desactivar" : "Activar"} ${entityName}`}
        question={`¿Estás seguro de que deseas ${statusModal.item?.is_active ? "desactivar" : "activar"} este ${entityName.toLowerCase()}?`}
        description={
          statusModal.item?.is_active
            ? `El ${entityName.toLowerCase()} quedará inhabilitado en el sistema hasta que sea activado nuevamente.`
            : `El ${entityName.toLowerCase()} recuperará el acceso y funciones normales inmediatamente.`
        }
        data={statusModal.item && renderItemInfo ? renderItemInfo(statusModal.item) : null}
        confirmLabel={statusModal.item?.is_active ? "Desactivar" : "Activar"}
        variant={statusModal.item?.is_active ? "danger" : "primary"}
      />

      {/* Modal de Eliminación (Solo si la página lo requiere) */}
      {deleteModal && (
        <ActionModal
          isOpen={deleteModal.isOpen}
          onClose={() => dispatch({ type: "CLOSE_DELETE_MODAL" })}
          onConfirm={onConfirmDelete || (() => {})}
          title={`Eliminar ${entityName}`}
          question={`¿Estás seguro de que deseas eliminar permanentemente este ${entityName.toLowerCase()}?`}
          description="Esta acción no se puede deshacer. Todos los datos asociados se perderán definitivamente."
          data={deleteModal.item && renderItemInfo ? renderItemInfo(deleteModal.item) : null}
          confirmLabel="Eliminar"
          variant="danger"
        />
      )}
    </>
  );
};

export default CrudModals;
