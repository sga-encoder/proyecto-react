import React from "react";
import CreateUpdateModal, { SpecificCreateUpdateModalProps } from "../CreateUpdateModal";
import CreateUpdateSubjectForm from "../../form/academic/CreateUpdateSubjectForm";

/**
 * CreateUpdateSubjectModal: Modal para la gestión de asignaturas.
 * Utiliza el componente base CreateUpdateModal para estandarización.
 */
const CreateUpdateSubjectModal: React.FC<SpecificCreateUpdateModalProps> = (props) => (
  <CreateUpdateModal 
    {...props} 
    FormComponent={CreateUpdateSubjectForm} 
    className="max-w-3xl" 
  />
);

export default CreateUpdateSubjectModal;