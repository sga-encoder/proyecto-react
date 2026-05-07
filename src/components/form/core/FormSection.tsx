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
        // Separate hidden inputs from layout-affecting fields
        const visibleFields = row.filter((f) => !f.hidden && (f as any).type !== "hidden");
        const hiddenInputs = row.filter((f) => !f.hidden && (f as any).type === "hidden");

        if (visibleFields.length === 0 && hiddenInputs.length === 0) return null;

        return (
          <React.Fragment key={rowIndex}>
            {/* Render hidden inputs (no layout impact) */}
            {hiddenInputs.map((field, idx) => (
              <SelectTypeInputs key={`hidden-${idx}`} {...(field as any)} />
            ))}

            {/* Render visible fields in grid */}
            {visibleFields.length > 0 && (
              <FormGrid>
                {visibleFields.map((field, fieldIndex) => {
                  const isAlone = visibleFields.length === 1;
                  const fullWidth = isAlone || ["textarea", "dropzone", "switcher", "phone"].includes((field as any).type);
                  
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
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default FormSection;
