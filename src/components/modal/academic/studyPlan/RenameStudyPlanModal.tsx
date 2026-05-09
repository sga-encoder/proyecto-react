import React, { useMemo } from "react";
import * as Yup from "yup";
import { Modal } from "../../../ui/modal";
import FormComponent from "../../../form/core/FormComponent";
import { PageConfig } from "../../../../models/Components/form/core/FormComponent";
import { studyPlanService } from "../../../../services/Academic/StudyPlanServices";
import { toast } from "../../../ui/toast/Toaster";
import { RenameStudyPlanModalProps } from "../../../../models/Components/modal/academic/StudyPlanModals";
import Box from "../../../ui/layout/Box";

/**
 * RenameStudyPlanModal: Modal para cambiar el nombre de un plan de estudio.
 * Estandarizado con Box para el manejo de padding interno.
 */
const RenameStudyPlanModal: React.FC<RenameStudyPlanModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  currentPlanName,
  careerId,
}) => {
  const formPages: PageConfig[] = useMemo(
    () => [
      {
        title: `Renombrar planes: ${currentPlanName}`,
        sections: [
          [
            {
              type: "text",
              name: "newName",
              label: "Nuevo Nombre",
              placeholder: "Ingresa el nuevo nombre...",
              validation: Yup.string()
                .required("El nuevo nombre es requerido")
                .min(3, "El nombre debe tener al menos 3 caracteres"),
            },
          ],
        ],
      },
    ],
    [currentPlanName]
  );

  const handleSubmit = async (values: any) => {
    try {
      await studyPlanService.updatePlanName(
        careerId,
        currentPlanName,
        values.newName,
      );

      toast.success("Planes de estudio actualizados correctamente");
      onSuccess?.();
      onClose();
    } catch (error) {
      console.error(error);
      toast.error("Error al actualizar los planes");
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxW="md">
      <Box p={6}>
        <FormComponent
          pages={formPages}
          onSubmit={handleSubmit}
          onCancel={onClose}
          submitLabel="Cambiar"
        />
      </Box>
    </Modal>
  );
};

export default RenameStudyPlanModal;
