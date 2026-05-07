import React from "react";
import * as Yup from "yup";
import FormComponent, { PageConfig } from "../../core/FormComponent";

interface CreateStudyPlanFormProps {
  onSubmit: (values: { name: string; year: string }) => void;
  onCancel?: () => void;
}

const CreateStudyPlanForm: React.FC<CreateStudyPlanFormProps> = ({
  onSubmit,
  onCancel,
}) => {
  const pages: PageConfig[] = [
    {
      sections: [
        [
          {
            type: "text",
            name: "name",
            label: "Nombre del Plan",
            placeholder: "Ej. Plan 2024-1",
            validation: Yup.string().required("Ingresa un nombre para el plan"),
          },
        ],
        [
          {
            type: "number",
            name: "year",
            label: "Año del Plan",
            placeholder: "Ej. 2025",
            validation: Yup.string().required("Selecciona un año"),
          },
        ],
      ],
    },
  ];

  return (
    <FormComponent
      title="Crear Nuevo Plan de Estudio"
      pages={pages}
      onSubmit={(values) => onSubmit(values as { name: string; year: string })}
      onCancel={onCancel}
      submitLabel="Crear Plan"
    />
  );
};

export default CreateStudyPlanForm;
