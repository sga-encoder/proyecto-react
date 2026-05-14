import React from "react";
import CreateUpdateModal from "../CreateUpdateModal";
import CreateUpdateGroupForm from "../../form/academic/CreateUpdateGroupForm";

import { CreateUpdateGroupModalProps } from "../../../models/Components/modal/academic/CreateUpdateGroupModal";

/**
 * CreateUpdateGroupModal: Modal para la gestión de groups.
 */
const CreateUpdateGroupModal: React.FC<CreateUpdateGroupModalProps> = ({ subjects, semesters, ...props }) => (
  <CreateUpdateModal
    {...props}
    FormComponent={(formProps) => (
      <CreateUpdateGroupForm {...formProps} subjects={subjects} semesters={semesters} />
    )}
    size="md"
  />
);

export default CreateUpdateGroupModal;
