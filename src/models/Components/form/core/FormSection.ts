import { SelectTypeInputsProps } from "../composite/SelectTypeInputs";

export type FormSectionField = SelectTypeInputsProps;

/** A row of fields that will be placed inside a FormGrid */
export type FormSectionRow = FormSectionField[];

export interface FormSectionProps {
  /** Array of rows, where each row is an array of field configurations */
  sections: FormSectionRow[];
  /** Optional title for the entire section */
  title?: string;
  /** Optional description or hint below the title */
  description?: string;
  /** Optional wrapper className */
  className?: string;
}