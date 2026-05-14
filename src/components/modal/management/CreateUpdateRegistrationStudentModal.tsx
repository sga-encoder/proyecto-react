import React from "react";
import CreateUpdateModal from "../CreateUpdateModal";
import CreateUpdateRegistrationStudentForm from "../../form/management/CreateUpdateRegistrationStudentForm";
import { CreateUpdateRegistrationStudentModalProps } from "../../../models/Components/modal/management/CreateUpdateRegistrationStudentModal";

/**
 * CreateUpdateRegistrationStudentModal: Modal para la gestión de matriculación.
 * Tamaño "4xl" (896px) — formulario grande con múltiples secciones.
 */
const CreateUpdateRegistrationStudentModal: React.FC<CreateUpdateRegistrationStudentModalProps> = ({ students, careers, ...props }) => (
  <CreateUpdateModal
    {...props}
    FormComponent={(formProps) => (
      <CreateUpdateRegistrationStudentForm {...formProps} students={students} careers={careers} />
    )}
    size="4xl"
  />
);

export default CreateUpdateRegistrationStudentModal;
