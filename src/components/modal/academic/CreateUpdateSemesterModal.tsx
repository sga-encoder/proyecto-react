import React from "react";
import CreateUpdateModal, { SpecificCreateUpdateModalProps } from "../CreateUpdateModal";
import CreateUpdateSemesterForm from "../../form/academic/CreateUpdateSemesterForm";

/**
 * CreateUpdateSemesterModal: Modal para la gestión de semestres.
 * Utiliza el componente base CreateUpdateModal para estandarización.
 */
const CreateUpdateSemesterModal: React.FC<SpecificCreateUpdateModalProps> = (props) => (
  <CreateUpdateModal
    {...props}
    FormComponent={CreateUpdateSemesterForm}
    maxW="md"
  />
);

export default CreateUpdateSemesterModal;