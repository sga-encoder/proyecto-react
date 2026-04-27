import React from "react";
import { FormGrid } from "./StepForm";
import SelectTypeInputs, { SelectTypeInputsProps } from "../composite/SelectTypeInputs";

/**
 * A field descriptor for FormSection.
 * Since FormSection can be used inside FormComponent, we support 
 * all SelectTypeInputsProps.
 */
export type FormSectionField = SelectTypeInputsProps;

/** A row of fields that will be placed inside a FormGrid */
export type FormSectionRow = FormSectionField[];

interface FormSectionProps {
  /** Array of rows, where each row is an array of field configurations */
  sections: FormSectionRow[];
  /** Optional title for the entire section */
  title?: string;
  /** Optional description or hint below the title */
  description?: string;
  /** Optional wrapper className */
  className?: string;
}

/**
 * FormSection: A reusable component to render groups of inputs.
 * 
 * It organizes fields into rows using FormGrid.
 * It's perfect for nested forms (like inside DynamicFormSwitcher) 
 * or for refactoring FormComponent.
 */
const FormSection: React.FC<FormSectionProps> = ({
  sections,
  title,
  description,
  className = "",
}) => {
  return (
    <div className={`space-y-6 ${className}`}>
      {/* Optional Header */}
      {(title || description) && (
        <div className="space-y-1">
          {title && (
            <h4 className="text-sm font-medium text-gray-800 dark:text-white/90">
              {title}
            </h4>
          )}
          {description && (
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {description}
            </p>
          )}
        </div>
      )}

      {/* Render Rows */}
      {sections.map((row, rowIndex) => {
        const visibleRow = row.filter((f) => !f.hidden);
        if (visibleRow.length === 0) return null;

        return (
          <FormGrid key={rowIndex}>
            {visibleRow.map((field, fieldIndex) => {
              // Full-width logic: 
              // 1. If it's the only VISIBLE field in the row
              // 2. Or if it's a type that normally needs full width
              const isAlone = visibleRow.length === 1;
              const fullWidth = isAlone || ["textarea", "dropzone", "switcher", "phone"].includes(field.type);
              
              return (
                <div 
                  key={fieldIndex} 
                  className={fullWidth ? "md:col-span-2" : ""}
                >
                  <SelectTypeInputs {...(field as any)} />
                </div>
              );
            })}
          </FormGrid>
        );
      })}
    </div>
  );
};

export default FormSection;
