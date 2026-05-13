import React from "react";
import { Modal } from "../ui/modal";
import { CreateUpdateModalProps } from "../../models/Components/modal/CreateUpdateModal";
import Box from "../ui/layout/Box";

/**
 * CreateUpdateModal: Modal genérico para formularios de creación y edición.
 *
 * Usa el prop `size` para controlar el ancho del modal de forma semántica:
 *   <CreateUpdateModal size="md" ...>     ← formulario pequeño
 *   <CreateUpdateModal size="3xl" ...>    ← formulario grande
 *
 * Nunca pases className="max-w-X" — eso escapa el sistema de diseño.
 */
export const CreateUpdateModal: React.FC<CreateUpdateModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  onSave,
  data,
  FormComponent,
  className,
  size,
  ...rest
}) => {
  const handleSuccess = () => {
    if (onSuccess) onSuccess();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size={size} className={className} {...rest}>
      <Box p={4} smP={6}>
        <FormComponent
          data={data}
          onSuccess={handleSuccess}
          onSave={onSave}
          onCancel={onClose}
        />
      </Box>
    </Modal>
  );
};

export default CreateUpdateModal;
export type { CreateUpdateFormProps, SpecificCreateUpdateModalProps } from "../../models/Components/modal/CreateUpdateModal";
