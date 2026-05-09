import * as Yup from "yup";
import { SelectTypeInputsProps } from "../composite/SelectTypeInputs";
import { FormikValues, FormikHelpers } from "formik";

export type FieldConfig = SelectTypeInputsProps & {
  /** Yup schema fragment for this field */
  validation?: Yup.Schema;
};

/** A section = one row or grouped block inside a FormGrid */
export type SectionConfig = {
  title?: string;
  fields: FieldConfig[];
};

export type Section = FieldConfig[] | SectionConfig;

/** A page has an optional title and one or more sections (rows) */
export interface PageConfig {
  title?: string;
  sections: Section[];
}

export interface FormComponentProps {
  /** Optional form heading */
  title?: string;
  /** Called with Formik values when the last step is submitted */
  onSubmit: (values: FormikValues, helpers: FormikHelpers<FormikValues>) => void | Promise<void>;
  /** Multi-page (step) configuration */
  pages: PageConfig[];
  /** Optional wrapper CSS class */
  className?: string;
  /** Submit button label (last page). Default: "Guardar" */
  submitLabel?: string;
  /** Next button label. Default: "Siguiente" */
  nextLabel?: string;
  /** Back button label. Default: "Atrás" */
  backLabel?: string;
  /** Initial values to override defaults from pages config */
  initialValues?: FormikValues;
  /** If true, user can click on any page number to navigate freely */
  allowPageNavigation?: boolean;
  /** Optional callback when the form is cancelled (e.g. via Escape) */
  onCancel?: () => void;
  /** Custom components to render inside the Formik context */
  children?: React.ReactNode;
}