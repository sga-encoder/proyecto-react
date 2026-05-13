import React from "react";
import CreateUpdateModal, { SpecificCreateUpdateModalProps } from "../CreateUpdateModal";
import CreateUpdateUserForm from "../../form/management/CreateUpdateUserForm";

/**
 * CreateUpdateUserModal: Modal para la gestión de usuarios.
 * Tamaño "xl" (576px) — formulario estándar con varios campos.
 */
const CreateUpdateUserModal: React.FC<SpecificCreateUpdateModalProps> = (props) => (
  <CreateUpdateModal {...props} FormComponent={CreateUpdateUserForm} size="xl" />
);

export default CreateUpdateUserModal;
