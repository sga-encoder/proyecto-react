import React from "react";
import { MultiStepFormProps } from "../../../../models/Components/form/core/stepForm/MultiStepForm";
import { FormStep } from "./FormStep";

export const MultiStepForm: React.FC<MultiStepFormProps> = ({ children, activeTab }) => {
  return (
    <div className="w-full">
      {/* Filtramos los hijos para pasarles la prop activeTab si son FormStep */}
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child) && child.type === FormStep) {
          return React.cloneElement(child as React.ReactElement<any>, { activeTab });
        }
        return child;
      })}
    </div>
  );
};
