import React from "react";
import { FormGrid } from "./stepForm/FormGrid";
import SelectTypeInputs from "../composite/SelectTypeInputs";
import { FormSectionProps } from "../../../models/Components/form/core/FormSection";

import Heading from "../../ui/typography/Heading";
import Text from "../../ui/typography/Text";
import Stack from "../../ui/layout/Stack";
import GridItem from "../../ui/grid/GridItem";

import { FORM_SECTION_VARIANTS } from "../../ui/utils/variants";

const FormSection: React.FC<FormSectionProps> = ({
  sections,
  title,
  description,
  className = "",
}) => {
  return (
    <Stack spacing={6} className={className}>
      {/* Optional Header */}
      {(title || description) && (
        <Stack spacing={1}>
          {title && (
            <Heading className={FORM_SECTION_VARIANTS.title}>
              {title}
            </Heading>
          )}
          {description && (
            <Text className={FORM_SECTION_VARIANTS.desc}>
              {description}
            </Text>
          )}
        </Stack>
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
                    <GridItem 
                      key={fieldIndex} 
                      fullWidth={fullWidth}
                    >
                      <SelectTypeInputs {...(field as any)} />
                    </GridItem>
                  );
                })}
              </FormGrid>
            )}
          </React.Fragment>
        );
      })}
    </Stack>
  );
};

export default FormSection;

