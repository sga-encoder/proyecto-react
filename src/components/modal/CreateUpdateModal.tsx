import React from "react";
import { Modal } from "../ui/modal";
import { CreateUpdateModalProps } from "../../models/Components/modal/CreateUpdateModal";
import Box from "../ui/layout/Box";

/**
 * CreateUpdateModal: Modal genérico para formularios de creación y edición.
 * Encapsula la lógica de apertura y el contenedor estilizado.
 */
export const CreateUpdateModal: React.FC<CreateUpdateModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  onSave,
  data,
  FormComponent,
  className = "",
  maxW = "xl",
}) => {
  const handleSuccess = () => {
    if (onSuccess) onSuccess();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} className={className} maxW={maxW}>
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
