import React from "react";
import CreateUpdateModal, { SpecificCreateUpdateModalProps } from "../CreateUpdateModal";
import CreateUpdateSemesterForm from "../../form/academic/CreateUpdateSemesterForm";

/**
 * CreateUpdateSemesterModal: Modal para la gestión de semestres.
 * Tamaño "md" (448px) — formulario de campo simple.
 */
const CreateUpdateSemesterModal: React.FC<SpecificCreateUpdateModalProps> = (props) => (
  <CreateUpdateModal
    {...props}
    FormComponent={CreateUpdateSemesterForm}
    size="md"
  />
);

export default CreateUpdateSemesterModal;
