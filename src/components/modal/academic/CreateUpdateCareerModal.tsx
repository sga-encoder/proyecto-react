import React from "react";
import CreateUpdateModal, { SpecificCreateUpdateModalProps } from "../CreateUpdateModal";
import CreateUpdateCareerForm from "../../form/academic/CreateUpdateCareerForm";

/**
 * CreateUpdateCareerModal: Modal para la gestión de carreras.
 * Tamaño "md" (448px) — formulario de campo simple.
 */
const CreateUpdateCareerModal: React.FC<SpecificCreateUpdateModalProps> = (props) => (
  <CreateUpdateModal
    {...props}
    FormComponent={CreateUpdateCareerForm}
    size="md"
  />
);

export default CreateUpdateCareerModal;
