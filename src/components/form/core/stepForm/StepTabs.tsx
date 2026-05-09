import React from "react";
import { StepTabsProps } from "../../../../models/Components/form/core/stepForm/StepTabs";
import Tabs from "../../../ui/tabs/Tabs";
import StepIndicator from "../../../ui/stepIndicator/StepIndicator";

export const StepTabs: React.FC<StepTabsProps> = ({
  tabs,
  activeTab,
  onTabChange,
  allowNavigation = false,
  currentStepIndex
}) => {
  return (
    <Tabs
      options={tabs}
      activeTab={activeTab}
      onChange={onTabChange}
      className="mb-8"
      isOptionDisabled={(_, index) => !(allowNavigation || index <= currentStepIndex)}
      renderLabel={(option, index, isSelected) => (
        <span className="flex items-center gap-2">
          <StepIndicator 
            step={index + 1} 
            isActive={isSelected} 
          />
          {option.label}
        </span>
      )}
    />
  );
};
