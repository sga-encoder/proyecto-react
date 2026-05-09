import React from "react";
import { Modal } from "../../../ui/modal";
import CreateStudyPlanForm from "../../../form/academic/StudyPlan/CreateStudyPlanForm";
import { CreateNewStudyPlanModalProps } from "../../../../models/Components/modal/academic/StudyPlanModals";
import Box from "../../../ui/layout/Box";

/**
 * CreateNewStudyPlanModal: Modal para la creación inicial de un plan de estudio.
 * Estandarizado con Box para el manejo de padding interno.
 */
const CreateNewStudyPlanModal: React.FC<CreateNewStudyPlanModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  const handleFormSubmit = (values: { name: string; year: string }) => {
    onSubmit(values.name, values.year);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxW="md">
      <Box variant="cardBody">
        <CreateStudyPlanForm
          onSubmit={handleFormSubmit}
          onCancel={onClose}
        />
      </Box>
    </Modal>
  );
};

export default CreateNewStudyPlanModal;
