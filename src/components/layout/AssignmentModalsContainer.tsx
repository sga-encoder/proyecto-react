import ActionModal from "../modal/ActionModal";

import { AssignmentModalsContainerProps } from "../../models/Components/layout/AssignmentModalsContainer";

/**
 * Contenedor genérico para modales de asignación (CRUD).
 * Maneja automáticamente los modales de confirmación de eliminación y cambio de estado.
 */
export const AssignmentModalsContainer = <T extends any>({
    deleteConfig,
    onCloseDelete,
    statusConfig,
    onCloseStatus,
    children
}: AssignmentModalsContainerProps<T>) => {
    return (
        <>
            {deleteConfig && onCloseDelete && (
                <ActionModal
                    isOpen={deleteConfig.isOpen}
                    onClose={onCloseDelete}
                    onConfirm={() => {
                        deleteConfig.onConfirm(deleteConfig.item || null);
                    }}
                    title={deleteConfig.title || "Confirmar eliminación"}
                    question={deleteConfig.question || "¿Estás seguro de eliminar este elemento?"}
                    description={
                        deleteConfig.item && deleteConfig.getDescription 
                            ? deleteConfig.getDescription(deleteConfig.item) 
                            : deleteConfig.description || ""
                    }
                    confirmLabel={deleteConfig.confirmLabel || "Eliminar"}
                    variant="danger"
                    icon={deleteConfig.icon}
                />
            )}

            {statusConfig && onCloseStatus && (
                <ActionModal
                    isOpen={statusConfig.isOpen}
                    onClose={onCloseStatus}
                    onConfirm={() => {
                        statusConfig.onConfirm(statusConfig.item || null);
                    }}
                    title={statusConfig.title || "Confirmar acción"}
                    question={statusConfig.question || "¿Estás seguro de continuar?"}
                    description={
                        statusConfig.item && statusConfig.getDescription 
                            ? statusConfig.getDescription(statusConfig.item) 
                            : statusConfig.description || ""
                    }
                    confirmLabel={statusConfig.confirmLabel || "Confirmar"}
                    variant="warning"
                    icon={statusConfig.icon}
                />
            )}

            {children}
        </>
    );
};

export default AssignmentModalsContainer;
