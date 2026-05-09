import React, { useMemo } from "react";
import { Modal } from "../../../ui/modal";
import FormComponent from "../../../form/core/FormComponent";
import { RenameStudyPlanModalProps } from "../../../../models/Components/modal/academic/StudyPlanModals";
import Box from "../../../ui/layout/Box";
import { getformRenameStudyPlan } from "../../../../constants/academic/studyPlanConfig";

/**
 * RenameStudyPlanModal: Modal para cambiar el nombre de un plan de estudio.
 * Estandarizado con Box para el manejo de padding interno.
 */
const RenameStudyPlanModal: React.FC<RenameStudyPlanModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  currentPlanName,
}) => {
  const formPages = useMemo(() => getformRenameStudyPlan(currentPlanName), [currentPlanName]);

  const handleSubmit = async (values: any) => {
    if (onSuccess) {
      await onSuccess(values.newName);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxW="md">
      <Box variant="cardBody">
        <FormComponent
          pages={formPages}
          onSubmit={handleSubmit}
          onCancel={onClose}
          submitLabel="Cambiar"
        />
      </Box>
    </Modal>
  );
};

export default RenameStudyPlanModal;
