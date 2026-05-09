import React, { useMemo } from "react";
import FormComponent from "../../core/FormComponent";
import { PublishStudyPlanFormProps } from "../../../../models/Components/form/academic/StudyPlan/PublishStudyPlanForm";
import { getformPublishStudyPlan } from "../../../../constants/academic/studyPlanConfig";

const PublishStudyPlanForm: React.FC<PublishStudyPlanFormProps> = ({
  onSubmit,
  onCancel,
  currentPlanName,
  years,
  isPublished,
  initialValues,
}) => {
  const pages = useMemo(() => 
    getformPublishStudyPlan(currentPlanName, years, isPublished),
  [currentPlanName, years, isPublished]);

  return (
    <FormComponent
      title={!isPublished ? "Publicar Plan" : "Despublicar Plan"}
      pages={pages}
      onSubmit={(values: any) => onSubmit(values as { publishYear: string })}
      onCancel={onCancel}
      submitLabel={!isPublished ? "Publicar" : "Despublicar"}
      initialValues={initialValues}
    />
  );
};

export default PublishStudyPlanForm;
