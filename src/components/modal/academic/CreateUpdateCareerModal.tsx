import React from "react";
import { Modal } from "../../ui/modal";
import CreateUpdateCareerForm from "../../form/academic/CreateUpdateCareerForm";

interface CreateUpdateCareerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  data?: any;
}

const CreateUpdateCareerModal: React.FC<CreateUpdateCareerModalProps> = ({ isOpen, onClose, onSuccess, data }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} className="max-w-3xl">
      <div className="p-6 sm:p-8">
        <CreateUpdateCareerForm 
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

export default CreateUpdateCareerModal;