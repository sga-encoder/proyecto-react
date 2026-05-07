import React from "react";
import * as Yup from "yup";
import FormComponent, { PageConfig } from "../../core/FormComponent";

interface PublishStudyPlanFormProps {
  onSubmit: (values: { publishYear: string }) => void;
  onCancel?: () => void;
  currentPlanName: string;
  years: number[];
  isPublished: boolean;
  initialValues?: {
    publishYear?: string;
  };
}

const PublishStudyPlanForm: React.FC<PublishStudyPlanFormProps> = ({
  onSubmit,
  onCancel,
  currentPlanName,
  years,
  isPublished,
  initialValues,
}) => {
  const pages: PageConfig[] = [
    {
      title: `Plan Actual: ${currentPlanName}`,
      sections: [
        [
          {
            type: "select",
            name: "publishYear",
            label: "Selecciona Año a Publicar",
            placeholder: "Selecciona un año",
            options: (() => {
              const currentYear = new Date().getFullYear();
              const maxYear = years.length > 0 ? Math.max(...years) : 0;
              
              const finalYears = [...years];
              if (maxYear < currentYear) {
                finalYears.push(currentYear);
              }
              
              return Array.from(new Set(finalYears))
                .sort((a, b) => b - a)
                .map(y => ({ label: y.toString(), value: y.toString() }));
            })(),
            validation: Yup.string().required("Selecciona un año"),
            hidden: isPublished
          },
        ],
      ],
    },
  ];

  return (
    <FormComponent
      title={!isPublished ? "Publicar Plan" : "Despublicar Plan"}
      pages={pages}
      onSubmit={(values) => onSubmit(values as { publishYear: string })}
      onCancel={onCancel}
      submitLabel={!isPublished ? "Publicar" : "Despublicar"}
      initialValues={initialValues}
    />
  );
};

export default PublishStudyPlanForm;
