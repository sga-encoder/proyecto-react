import React from "react";
import CreateUpdateModal, { SpecificCreateUpdateModalProps } from "../CreateUpdateModal";
import CreateUpdateSubjectForm from "../../form/academic/CreateUpdateSubjectForm";

/**
 * CreateUpdateSubjectModal: Modal para la gestión de asignaturas.
 * Tamaño "lg" (512px) — formulario de campo simple.
 */
const CreateUpdateSubjectModal: React.FC<SpecificCreateUpdateModalProps> = (props) => (
  <CreateUpdateModal
    {...props}
    FormComponent={CreateUpdateSubjectForm}
    size="lg"
  />
);

export default CreateUpdateSubjectModal;
