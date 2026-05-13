import React from "react";
import { Modal } from "../../../ui/modal";
import CreateUpdateStudyPlanForm from "../../../form/academic/StudyPlan/CreateUpdateStudyPlanForm";
import { CreateUpdateStudyPlanModalProps } from "../../../../models/Components/modal/academic/StudyPlanModals";
import Box from "../../../ui/layout/Box";

/**
 * CreateUpdateStudyPlanModal: Modal para crear/actualizar asignaturas en el plan de estudios.
 * Tamaño "3xl" (768px) — formulario compuesto con selección de asignatura y semestre.
 * Elimina el className hardcodeado y usa el prop `size` del sistema de modal.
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
  onFormSubmit,
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="3xl">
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
