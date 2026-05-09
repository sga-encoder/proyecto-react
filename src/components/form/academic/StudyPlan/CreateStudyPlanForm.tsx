import React, { useMemo } from "react";
import FormComponent from "../../core/FormComponent";
import { CreateStudyPlanFormProps } from "../../../../models/Components/form/academic/StudyPlan/CreateStudyPlanForm";
import { getformCreateStudyPlan } from "../../../../constants/academic/studyPlanConfig";

const CreateStudyPlanForm: React.FC<CreateStudyPlanFormProps> = ({
  onSubmit,
  onCancel,
}) => {
  const pages = useMemo(() => getformCreateStudyPlan(), []);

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
