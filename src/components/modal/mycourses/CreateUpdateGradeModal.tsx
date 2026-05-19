import React from "react";
import CreateUpdateModal, { SpecificCreateUpdateModalProps } from "../CreateUpdateModal";
import CreateUpdateGradeForm from "../../form/mycourses/CreateUpdateGradeForm";

/**
 * CreateUpdateGradeModal: Modal para la gestión de grades.
 */
const CreateUpdateGradeModal: React.FC<SpecificCreateUpdateModalProps> = (props) => (
  <CreateUpdateModal
    {...props}
    FormComponent={CreateUpdateGradeForm}
    maxW="md"
  />
);

export default CreateUpdateGradeModal;
