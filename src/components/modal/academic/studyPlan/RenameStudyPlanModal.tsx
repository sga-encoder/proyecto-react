import React, { useMemo } from "react";
import * as Yup from "yup";
import { Modal } from "../../../ui/modal";
import FormComponent, { PageConfig } from "../../../form/core/FormComponent";
import { studyPlanService } from "../../../../services/Academic/StudyPlanServices";
import { toast } from "../../../ui/toast/Toaster";

interface RenameStudyPlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  currentName: string;
  careerId: string;
}

const RenameStudyPlanModal: React.FC<RenameStudyPlanModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  currentName,
  careerId,
}) => {
  const formPages: PageConfig[] = useMemo(
    () => [
      {
        title: `Renombrar planes: ${currentName}`,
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
    [currentName]
  );

  const handleSubmit = async (values: any) => {
    try {
      await studyPlanService.updatePlanName(
        careerId,
        currentName,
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
    <Modal isOpen={isOpen} onClose={onClose} className="max-w-md">
      <div className="p-6">
        <FormComponent
          pages={formPages}
          onSubmit={handleSubmit}
          onCancel={onClose}
          submitLabel="Cambiar"
        />
      </div>
    </Modal>
  );
};

export default RenameStudyPlanModal;
