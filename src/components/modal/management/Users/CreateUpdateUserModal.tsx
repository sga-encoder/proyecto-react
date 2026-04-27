import React from "react";
import { Modal } from "../../../ui/modal";
import CreateUpdateUserForm from "../../../form/management/Users/CreateUpdateUserForm";

interface CreateUpdateUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  data?: any;
}

const CreateUpdateUserModal: React.FC<CreateUpdateUserModalProps> = ({ isOpen, onClose, onSuccess, data }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} className="max-w-3xl">
      <div className="p-6 sm:p-8">
        <CreateUpdateUserForm 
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

export default CreateUpdateUserModal;
