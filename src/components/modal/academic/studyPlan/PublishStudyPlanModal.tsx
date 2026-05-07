import React from "react";
import { Modal } from "../../../ui/modal";
import { toast } from "../../../ui/toast/Toaster";
import PublishStudyPlanForm from "../../../form/academic/StudyPlan/PublishStudyPlanForm";
import { studyPlanService } from "../../../../services/Academic/StudyPlanServices";

interface PublishStudyPlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  careerId: string;
  currentPlanName: string;
  years?: number[];
  selectedYear?: number | null;
  isPublished?: boolean;
  selectedVersion?: { major: number; minor: number } | null;
}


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

  console.log('isPublished', isPublished);

  return (
    <Modal isOpen={isOpen} onClose={onClose} className="max-w-sm">
      <div className="p-6">
        <PublishStudyPlanForm
          currentPlanName={currentPlanName}
          years={years}
          isPublished={isPublished}
          initialValues={{ publishYear: selectedYear?.toString() || "" }}
          onSubmit={handleFormSubmit}
          onCancel={onClose}
        />
      </div>
    </Modal>
  );
};

export default PublishStudyPlanModal;
