import React from "react";
import { Modal } from "../../../ui/modal";
import CreateUpdateStudyPlanForm from "../../../form/academic/StudyPlan/CreateUpdateStudyPlanForm";
import { CreateUpdateStudyPlanModalProps } from "../../../../models/Components/modal/academic/StudyPlanModals";
import Box from "../../../ui/layout/Box";

/**
 * CreateUpdateStudyPlanModal: Modal para crear/actualizar asignaturas en el plan de estudios.
 * Estandarizado con Box para el manejo de padding interno y responsivo.
 */
const CreateUpdateStudyPlanModal: React.FC<CreateUpdateStudyPlanModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  data,
  subjects = [],
  selectedSubject,
  planName,
  year,
  careerId,
  isPublished,
  className = "max-w-3xl",
  onFormSubmit,
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} className={className}>
      <Box p={6} smP={8}>
        <CreateUpdateStudyPlanForm
          data={data}
          onSuccess={() => {
            onSuccess?.();
            onClose();
          }}
          onCancel={onClose}
          subjects={subjects}
          selectedSubject={selectedSubject}
          planName={planName}
          year={year}
          careerId={careerId}
          isPublished={isPublished}
          onFormSubmit={onFormSubmit}
        />
      </Box>
    </Modal>
  );
};

export default CreateUpdateStudyPlanModal;
