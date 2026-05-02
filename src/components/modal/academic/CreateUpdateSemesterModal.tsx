import React from "react";
import CreateUpdateModal, { SpecificCreateUpdateModalProps } from "../CreateUpdateModal";
import CreateUpdateSemesterForm from "../../form/academic/CreateUpdateSemesterForm";

const CreateUpdateSemesterModal: React.FC<SpecificCreateUpdateModalProps> = (props) => (
  <CreateUpdateModal {...props} FormComponent={CreateUpdateSemesterForm} />
);

export default CreateUpdateSemesterModal;