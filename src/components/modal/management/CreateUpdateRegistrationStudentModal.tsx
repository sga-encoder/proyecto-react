import React from "react";
import CreateUpdateModal, { SpecificCreateUpdateModalProps } from "../CreateUpdateModal";
import CreateUpdateRegistrationStudentForm from "../../form/management/CreateUpdateRegistrationStudentForm";
import { Student } from "../../../models/Pages/Management/Users/Student";
import { RegistrationStudent } from "../../../models/Pages/Management/RegistrationStudent";

interface Props extends SpecificCreateUpdateModalProps<RegistrationStudent> {
  students: Student[];
}

/**
 * CreateUpdateRegistrationStudentModal: Modal para la gestión de matriculación.
 * Tamaño "4xl" (896px) — formulario grande con múltiples secciones.
 */
const CreateUpdateRegistrationStudentModal: React.FC<Props> = ({ students, carrers, ...props }) => (
  <CreateUpdateModal
    {...props}
    FormComponent={(formProps) => (
      <CreateUpdateRegistrationStudentForm {...formProps} students={students} careers={carrers} />
    )}
    size="4xl"
  />
);

export default CreateUpdateRegistrationStudentModal;
