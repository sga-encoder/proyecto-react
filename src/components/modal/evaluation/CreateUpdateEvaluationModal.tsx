import React from "react";
import CreateUpdateModal from "../CreateUpdateModal";
import CreateUpdateEvaluationForm from "../../form/evaluation/CreateUpdateEvaluationForm";
import { EvaluationModalProps } from "../../../models/Components/modal/evaluation/CreateUpdateEvaluationModal";

/**
 * CreateUpdateEvaluationModal: Modal para la gestión de evaluations.
 */
const CreateUpdateEvaluationModal: React.FC<EvaluationModalProps> = ({ evaluations, rubrics, loading, isLockedFields, ...props }) => {
  // Memoize the wrapper to prevent remounts
  const FormWithProps = React.useCallback(
    (formProps: any) => <CreateUpdateEvaluationForm {...formProps} evaluations={evaluations} rubrics={rubrics} loading={loading} isLockedFields={isLockedFields} />,
    [evaluations, rubrics, loading, isLockedFields]
  );

  return (
    <CreateUpdateModal
      {...props}
      FormComponent={FormWithProps}
      maxW="xl"
    />
  );
};

export default CreateUpdateEvaluationModal;
