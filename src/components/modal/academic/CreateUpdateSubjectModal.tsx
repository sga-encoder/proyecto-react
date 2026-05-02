import React from "react";
import { Modal } from "../../ui/modal";
import CreateUpdateSubjectForm from "../../form/academic/CreateUpdateSubjectForm";

interface CreateUpdateSubjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  data?: any;
}

const CreateUpdateSubjectModal: React.FC<CreateUpdateSubjectModalProps> = ({ isOpen, onClose, onSuccess, data }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} className="max-w-3xl">
      <div className="p-6 sm:p-8">
        <CreateUpdateSubjectForm 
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

export default CreateUpdateSubjectModal;