import React from "react";
import { Modal } from "../ui/modal";

export interface CreateUpdateFormProps<T = any> {
  data?: T;
  onSuccess: () => void;
  onCancel: () => void;
}

export interface CreateUpdateModalProps<T = any> {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  data?: T;
  FormComponent: React.ComponentType<CreateUpdateFormProps<T>>;
  className?: string;
}

// Interfaz para los modales específicos (sin FormComponent)
export interface SpecificCreateUpdateModalProps<T = any> {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  data?: T;
  className?: string;
}

/**
 * Componente base reutilizable para modales de crear/actualizar
 * Simplifica la lógica común de abrir/cerrar y manejo de éxito
 */
const CreateUpdateModal: React.FC<CreateUpdateModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  data,
  FormComponent,
  className = "max-w-3xl",
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} className={className}>
      <div className="p-6 sm:p-8">
        <FormComponent
          data={data}
          onSuccess={() => {
            onSuccess?.();
            onClose();
          }}
          onCancel={onClose}
        />
      </div>
    </Modal>
  );
};

export default CreateUpdateModal;
