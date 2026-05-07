import React from "react";
import { Modal } from "../../../ui/modal";
import CreateStudyPlanForm from "../../../form/academic/StudyPlan/CreateStudyPlanForm";

interface CreateNewStudyPlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (name: string, year: string) => void;
}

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
    <Modal isOpen={isOpen} onClose={onClose} className="max-w-sm">
      <div className="p-6">
        <CreateStudyPlanForm
          onSubmit={handleFormSubmit}
          onCancel={onClose}
        />
      </div>
    </Modal>
  );
};
export default CreateNewStudyPlanModal;
