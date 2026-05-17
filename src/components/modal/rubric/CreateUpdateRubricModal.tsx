import React from "react";
import CreateUpdateModal, { SpecificCreateUpdateModalProps } from "../CreateUpdateModal";
import CreateUpdateRubricForm from "../../form/rubric/CreateUpdateRubricForm";

/**
 * CreateUpdateRubricModal: Modal para la gestión de rubrics.
 */
const CreateUpdateRubricModal: React.FC<SpecificCreateUpdateModalProps> = (props) => (
  <CreateUpdateModal
    {...props}
    FormComponent={CreateUpdateRubricForm}
    maxW="md"
  />
);

export default CreateUpdateRubricModal;
