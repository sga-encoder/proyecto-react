import React from "react";
import { Modal } from "../../ui/modal";
import CreateUpdateSemesterForm from "../../form/academic/CreateUpdateSemesterForm";

interface CreateUpdateSemesterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  data?: any;
}

const CreateUpdateSemesterModal: React.FC<CreateUpdateSemesterModalProps> = ({ isOpen, onClose, onSuccess, data }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} className="max-w-3xl">
      <div className="p-6 sm:p-8">
        <CreateUpdateSemesterForm 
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

export default CreateUpdateSemesterModal;