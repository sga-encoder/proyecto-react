import React from "react";
import { StepTabsProps } from "../../../../models/Components/form/core/stepForm/StepTabs";
import StepIndicator from "../../../ui/stepIndicator/StepIndicator";
import { STEP_TABS_VARIANTS } from "../../../ui/utils/variants";
import { cn } from "../../../ui/utils/propMapper";

export const StepTabs: React.FC<StepTabsProps> = ({
  tabs,
  activeTab,
  onTabChange,
  allowNavigation = false,
  currentStepIndex
}) => {
  return (
    <div className={cn(STEP_TABS_VARIANTS.container, "mb-8")}>
      {tabs.map((tab, index) => {
        const isSelected = activeTab === tab.value;
        const isCompleted = index < currentStepIndex;
        const isDisabled = !(allowNavigation || index <= currentStepIndex);

        return (
          <button
            key={tab.value}
            type="button"
            disabled={isDisabled}
            onClick={() => onTabChange(tab.value)}
            className={cn(
              STEP_TABS_VARIANTS.tab,
              isSelected 
                ? STEP_TABS_VARIANTS.active 
                : isCompleted 
                  ? STEP_TABS_VARIANTS.completed 
                  : STEP_TABS_VARIANTS.inactive,
              isDisabled && "opacity-50 cursor-not-allowed"
            )}
          >
            <StepIndicator 
              step={index + 1} 
              isActive={isSelected} 
              // completed visual could also be handled by StepIndicator if it supported it
            />
            {tab.label}
          </button>
        );
      })}
    </div>
  );
};
