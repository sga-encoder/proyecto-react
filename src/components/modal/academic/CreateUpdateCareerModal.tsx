import React from "react";
import CreateUpdateModal, { SpecificCreateUpdateModalProps } from "../CreateUpdateModal";
import CreateUpdateCareerForm from "../../form/academic/CreateUpdateCareerForm";

const CreateUpdateCareerModal: React.FC<SpecificCreateUpdateModalProps> = (props) => (
  <CreateUpdateModal {...props} FormComponent={CreateUpdateCareerForm} />
);

export default CreateUpdateCareerModal;