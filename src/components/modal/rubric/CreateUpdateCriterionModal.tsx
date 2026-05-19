import React from "react";
import CreateUpdateModal from "../CreateUpdateModal";
import CreateUpdateCriterionForm from "../../form/rubric/CreateUpdateCriterionForm";

import { CreateUpdateCriterionModalProps } from "../../../models/Components/modal/rubric/CreateUpdateCriterionModal";

/**
 * CreateUpdateCriterionModal: Modal para crear/editar criterios de una rúbrica.
 */
const CreateUpdateCriterionModal: React.FC<CreateUpdateCriterionModalProps> = ({
    isOpen,
    onClose,
    onSuccess,
    onSave,
    data,
    rubricId,
    criteria,
}) => (
    <CreateUpdateModal
        isOpen={isOpen}
        onClose={onClose}
        onSuccess={onSuccess}
        onSave={onSave}
        data={data}
        FormComponent={(props) => (
            <CreateUpdateCriterionForm {...props} rubricId={rubricId} criteria={criteria} />
        )}
        size="xl"
    />
);

export default CreateUpdateCriterionModal;
