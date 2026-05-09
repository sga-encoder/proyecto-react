import React from "react";
import CreateUpdateModal, { SpecificCreateUpdateModalProps } from "../CreateUpdateModal";
import CreateUpdateCareerForm from "../../form/academic/CreateUpdateCareerForm";

/**
 * CreateUpdateCareerModal: Modal para la gestión de carreras.
 * Utiliza el componente base CreateUpdateModal para estandarización.
 */
const CreateUpdateCareerModal: React.FC<SpecificCreateUpdateModalProps> = (props) => (
  <CreateUpdateModal
    {...props}
    FormComponent={CreateUpdateCareerForm}
    maxW="xl"
  />
);

export default CreateUpdateCareerModal;