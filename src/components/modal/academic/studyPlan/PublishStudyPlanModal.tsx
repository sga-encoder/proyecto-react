import React from "react";
import { Modal } from "../../../ui/modal";
import { toast } from "../../../ui/toast/Toaster";
import PublishStudyPlanForm from "../../../form/academic/StudyPlan/PublishStudyPlanForm";
import { studyPlanService } from "../../../../services/Academic/StudyPlanServices";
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
  careerId,
  currentPlanName,
  years = [],
  selectedYear,
  isPublished = false,
  selectedVersion = null,
}) => {
  const handleFormSubmit = async (values: { publishYear: string }) => {
    if (!selectedVersion || selectedYear === null) return;
    try {
      const publishYearNum = parseInt(values.publishYear);
      const newPublishState = typeof isPublished === 'boolean' ? !isPublished : true;

      await studyPlanService.updateIsPublished(
        careerId,
        currentPlanName,
        publishYearNum,
        newPublishState,
        selectedVersion,
        selectedYear
      );

      toast.success(`Plan ${newPublishState ? 'publicado' : 'despublicado'} correctamente`);
      onSuccess?.();
      onClose();
    } catch (error) {
      console.error(error);
      toast.error("Error al publicar el plan");
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxW="sm">
      <Box p={6}>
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
