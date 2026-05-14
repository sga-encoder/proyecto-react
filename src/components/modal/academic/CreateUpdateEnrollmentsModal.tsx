import React from "react";
import CreateUpdateModal, { SpecificCreateUpdateModalProps } from "../CreateUpdateModal";
import CreateUpdateEnrollmentsForm from "../../form/academic/CreateUpdateEnrollmentsForm";

/**
 * CreateUpdateEnrollmentsModal: Modal para la gestión de enrollmentss.
 */
const CreateUpdateEnrollmentsModal: React.FC<SpecificCreateUpdateModalProps> = (props) => (
  <CreateUpdateModal
    {...props}
    FormComponent={CreateUpdateEnrollmentsForm}
    maxW="md"
  />
);

export default CreateUpdateEnrollmentsModal;
