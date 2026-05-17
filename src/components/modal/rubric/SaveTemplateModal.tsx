import React, { useMemo } from "react";
import Modal from "../../ui/modal/index";
import FormComponent from "../../form/core/FormComponent";
import { getFormTemplateName } from "../../../constants/rubric/rubricConfig";
import { SaveTemplateModalProps } from "../../../models/Components/modal/rubric/SaveTemplateModal";

export const SaveTemplateModal: React.FC<SaveTemplateModalProps> = ({
  isOpen,
  onClose,
  onSave,
}) => {
  const templateNamePages = useMemo(() => getFormTemplateName(), []);

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="sm">
      <FormComponent
        title="Guardar como Plantilla"
        pages={templateNamePages}
        initialValues={{ templateName: "" }}
        onSubmit={async (values) => await onSave(values.templateName)}
        onCancel={onClose}
        submitLabel="Guardar"
      />
    </Modal>
  );
};

export default SaveTemplateModal;
