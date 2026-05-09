import React from "react";
import { StepIndicatorProps } from "../../../models/Components/ui/stepIndicator/StepIndicator";

/**
 * StepIndicator: Componente para mostrar números circulares en pasos o procesos.
 */
export const StepIndicator: React.FC<StepIndicatorProps> = ({
  step,
  isActive = false,
  className = ""
}) => {
  return (
    <span 
      className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-medium transition-colors ${
        isActive
          ? "bg-brand-500 text-white"
          : "bg-gray-100 text-gray-500 dark:bg-white/5 dark:text-gray-400"
      } ${className}`}
    >
      {step}
    </span>
  );
};

export default StepIndicator;
