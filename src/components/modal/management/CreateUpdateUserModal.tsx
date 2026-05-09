import React from "react";
import CreateUpdateModal, { SpecificCreateUpdateModalProps } from "../CreateUpdateModal";
import CreateUpdateUserForm from "../../form/management/CreateUpdateUserForm";

const CreateUpdateUserModal: React.FC<SpecificCreateUpdateModalProps> = (props) => (
  <CreateUpdateModal {...props} FormComponent={CreateUpdateUserForm} maxW="xl" />
);

export default CreateUpdateUserModal;
