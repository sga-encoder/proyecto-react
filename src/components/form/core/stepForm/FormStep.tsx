import React from "react";
import { FormStepProps } from "../../../../models/Components/form/core/stepForm/FormStep";

export const FormStep: React.FC<FormStepProps> = ({ value, activeTab, children }) => {
  if (value !== activeTab) return null;
  return <div className="space-y-6 animate-fadeIn">{children}</div>;
};
