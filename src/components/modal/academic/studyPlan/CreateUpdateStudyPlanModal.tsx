import React from "react";
import { Modal } from "../../../ui/modal";
import CreateUpdateStudyPlanForm from "../../../form/academic/StudyPlan/CreateUpdateStudyPlanForm";
import { StudyPlan } from "../../../../models/Academic/StudyPlan";
import { Subject } from "../../../../models/Academic/Subject";

interface CreateUpdateStudyPlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  data?: StudyPlan['subject'][number];
  subjects?: Subject[]; // Lista de asignaturas disponibles
  selectedSubject?: Subject; // Asignatura seleccionada de la tabla (para crear)
  planName?: string; // Nombre del plan de estudio
  year?: number; // Año seleccionado
  careerId?: string; // ID de la carrera seleccionada
  isPublished?: boolean; // Estado de publicación
  className?: string;
  onFormSubmit?: (values: any) => void;
}

/**
 * Modal para crear/actualizar asignaturas en el plan de estudios
 * Incluye soporte para pasar la asignatura seleccionada de la tabla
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
      <div className="p-6 sm:p-8">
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
      </div>
    </Modal>
  );
};

export default CreateUpdateStudyPlanModal;
