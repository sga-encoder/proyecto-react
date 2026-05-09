import React from "react";
import { Modal } from "../../../ui/modal";
import PublishStudyPlanForm from "../../../form/academic/StudyPlan/PublishStudyPlanForm";
import { PublishStudyPlanModalProps } from "../../../../models/Components/modal/academic/StudyPlanModals";
import Box from "../../../ui/layout/Box";

/**
 * PublishStudyPlanModal: Modal especializado para publicar/despublicar planes de estudio.
 * Estandarizado con Box para el manejo de padding interno.
 */
const PublishStudyPlanModal: React.FC<PublishStudyPlanModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  currentPlanName,
  years = [],
  selectedYear,
  isPublished = false,
}) => {
  const handleFormSubmit = async (values: { publishYear: string }) => {
    if (onSuccess) {
      await onSuccess(values.publishYear);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxW="md">
      <Box variant="cardBody">
        <PublishStudyPlanForm
          currentPlanName={currentPlanName}
          years={years}
          isPublished={isPublished}
          initialValues={{ publishYear: selectedYear?.toString() || "" }}
          onSubmit={handleFormSubmit}
          onCancel={onClose}
        />
      </Box>
    </Modal>
  );
};

export default PublishStudyPlanModal;
