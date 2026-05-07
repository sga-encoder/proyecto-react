import React, { useState, useMemo, useRef } from "react";
import { Formik, Form, FormikValues, FormikHelpers } from "formik";
import * as Yup from "yup";
import { SelectTypeInputsProps } from "../composite/SelectTypeInputs";
import { useKeyboard } from "../../../hooks/useKeybord";
import ShortcutHint from "../../common/ShortcutHint";

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

/**
 * A field descriptor — same shape as SelectTypeInputsProps.
 * Add a `validation` key with a Yup schema for per-field validation.
 */
export type FieldConfig = SelectTypeInputsProps & {
  /** Yup schema fragment for this field */
  validation?: Yup.Schema;
};

/** A section = one row inside a FormGrid */
export type Section = FieldConfig[];

/** A page has an optional title and one or more sections (rows) */
export interface PageConfig {
  title?: string;
  sections: Section[];
}

interface FormComponentProps {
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

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

/** Collect initial values from all pages / sections / switcher branches */
function buildInitialValues(pages: PageConfig[]): FormikValues {
  const values: FormikValues = {};

  const processField = (field: any) => {
    const key = field.name;
    if (key) {
      if (field.type === "checkbox" || field.type === "switch") {
        values[key] = field.checked ?? false;
      } else if (field.type === "multi-select") {
        values[key] = field.value ?? [];
      } else {
        values[key] = field.value ?? "";
      }
    }

    // Recursively process switcher options
    if (field.type === "switcher" && field.options) {
      field.options.forEach((opt: any) => {
        if (opt.sections) {
          opt.sections.forEach((section: any[]) => {
            section.forEach(processField);
          });
        }
      });
    }
  };

  pages.forEach((page) =>
    page.sections.forEach((section) =>
      section.forEach(processField)
    )
  );
  return values;
}

/** Build a Yup schema for only the fields on this page, including switcher branches */
function buildPageSchema(page: PageConfig): Yup.ObjectSchema<any> {
  const shape: Record<string, Yup.Schema> = {};

  const processField = (field: any) => {
    const key = field.name;
    if (key && (field as any).validation) {
      shape[key] = (field as any).validation;
    }

    // Recursively process switcher options
    if (field.type === "switcher" && field.options) {
      field.options.forEach((opt: any) => {
        if (opt.sections) {
          opt.sections.forEach((section: any[]) => {
            section.forEach(processField);
          });
        }
      });
    }
  };

  page.sections.forEach((section) =>
    section.forEach(processField)
  );

  return Yup.object().shape(shape);
}

import FormSection from "./FormSection";

// ─────────────────────────────────────────────────────────────────────────────
// FormComponent
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Declarative multi-step form component.
 *
 * - Uses Formik + Yup (validation per page/step).
 * - Each field is rendered through SelectTypeInputs, which auto-binds to the
 *   Formik context — no need to wire onChange / value manually.
 * - Supports all SelectTypeInputs types including "switcher" (DynamicFormSwitcher).
 *
 * @example
 * <FormComponent
 *   title="Crear Usuario"
 *   onSubmit={(values) => console.log(values)}
 *   pages={[
 *     {
 *       title: "Datos personales",
 *       sections: [
 *         [
 *           { type: "text",  name: "firstName", label: "Nombre",  validation: Yup.string().required() },
 *           { type: "email", name: "email",     label: "Correo",  validation: Yup.string().email().required() },
 *         ],
 *         [
 *           { type: "switcher", name: "role", label: "Rol", options: [...] },
 *         ],
 *       ],
 *     },
 *   ]}
 * />
 */
const FormComponent: React.FC<FormComponentProps> = ({
  title,
  onSubmit,
  pages,
  className = "",
  submitLabel = "Guardar",
  nextLabel   = "Siguiente",
  backLabel   = "Atrás",
  initialValues: externalValues = {},
  allowPageNavigation = false,
  onCancel,
  children,
}) => {
  const [step, setStep] = useState(0);
  const isLast = step === pages.length - 1;
  const currentPage = pages[step];
  const formRef = useRef<any>(null);

  const { fieldShortcuts, decoratedSections } = useMemo(() => {
    const sc: Record<string, any> = {};
    let shortcutIndex = 0;
    const alphabet = "abcdefghijklmnopqrstuvwxyz";

    const processField = (field: FieldConfig): FieldConfig => {
      let updatedField = { ...field };

      // Si es un switcher, procesar sus opciones recursivamente
      if (updatedField.type === "switcher" && updatedField.options) {
        updatedField.options = updatedField.options.map((opt: any) => {
          if (opt.sections) {
            return {
              ...opt,
              sections: opt.sections.map((section: any[]) =>
                section.map((f: any) => processField(f))
              )
            };
          }
          return opt;
        });
      }

      // Si el campo tiene nombre y no es oculto, le asignamos un atajo
      if (updatedField.name && !updatedField.hidden && shortcutIndex < alphabet.length) {
        const char = alphabet[shortcutIndex++];
        const fieldId = updatedField.id || updatedField.name || `field-${updatedField.name}`;
        
        // Aseguramos que el campo tenga el ID para que document.getElementById funcione
        updatedField.id = fieldId;

        // Solo registramos el manejador genérico si NO es un select, 
        // ya que Select.tsx gestiona su propio foco mediante useRef de forma más segura.
        if (updatedField.type !== 'select') {
          sc[`field-focus-${char}-${updatedField.name}`] = {
            key: char,
            mod: true,
            alt: true,
            scope: "form" as const,
            description: `Enfocar ${updatedField.label || updatedField.name}`,
            handler: () => {
              const el = document.getElementById(fieldId);
              if (el) {
                  (el as HTMLElement).focus();
                  // Si es un date picker (readOnly), disparar el click para abrir el menú/calendario
                  if ((el as HTMLInputElement).readOnly) {
                      el.click();
                  }
              }
            }
          };
        }
        (updatedField as any).shortcutKey = char;
        (updatedField as any).scope = "form";
      }
      return updatedField;
    };

    const sections = currentPage.sections.map(section => 
      section.map(field => processField(field))
    );

    return { fieldShortcuts: sc, decoratedSections: sections };
  }, [currentPage, step]);

  const formShortcuts = useMemo(() => ({
    ...fieldShortcuts,
    "form-next": {
      key: "ArrowRight",
      mod: true,
      scope: "form" as const,
      description: "Siguiente página",
      handler: () => {
        if (!isLast) {
          formRef.current?.submitForm();
        }
      }
    },
    "form-prev": {
      key: "ArrowLeft",
      mod: true,
      scope: "form" as const,
      description: "Página anterior",
      handler: () => {
        if (step > 0) setStep((s) => s - 1);
      }
    },
    "form-submit": {
      key: "Enter",
      mod: true,
      scope: "form" as const,
      description: "Enviar formulario",
      handler: () => {
          formRef.current?.submitForm();
      }
    },
    "form-exit": {
      key: "Escape",
      mod: true,
      alt: true,
      scope: "form" as const,
      description: "Cancelar",
      handler: () => {
        if (onCancel) onCancel();
      }
    }
  }), [isLast, step, fieldShortcuts, onCancel]);

  const { activateThisScope } = useKeyboard({ activateScope: "form", shortcuts: formShortcuts });

  return (
    <Formik
      innerRef={formRef}
      initialValues={{ ...buildInitialValues(pages), ...externalValues }}
      validationSchema={buildPageSchema(currentPage)}
      enableReinitialize={true}
      validateOnChange={false}
      validateOnBlur={true}
      onSubmit={async (values, helpers) => {
        if (!isLast) {
          setStep((s) => s + 1);
          helpers.setSubmitting(false);
        } else {
          await onSubmit(values, helpers);
        }
      }}
    >
      {({ isSubmitting }) => (
        <Form 
          className={`w-full ${className}`} 
          noValidate
        >

          {/* ── Header ── */}
          {(title || pages.length > 1) && (
            <div className="mb-6">
              {title && (
                <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">
                  {title}
                </h2>
              )}

              {pages.length > 1 && (
                <div className="mt-3 flex items-center gap-2">
                  {pages.map((_, i) => (
                    <React.Fragment key={i}>
                      <button
                        type="button"
                        onClick={() => (allowPageNavigation || i < step) && setStep(i)}
                        className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold transition-colors ${
                          i === step
                            ? "bg-brand-500 text-white"
                            : (allowPageNavigation || i < step)
                            ? "bg-brand-100 text-brand-700 dark:bg-brand-900/40 dark:text-brand-400 cursor-pointer hover:bg-brand-200"
                            : "bg-gray-100 text-gray-400 dark:bg-gray-800 cursor-default"
                        }`}
                      >
                        {i + 1}
                      </button>
                      {i < pages.length - 1 && (
                        <div
                          className={`h-0.5 flex-1 rounded transition-colors ${
                            i < step ? "bg-brand-500" : "bg-gray-200 dark:bg-gray-700"
                          }`}
                        />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ── Page title ── */}
          {currentPage.title && (
            <h3 className="mb-5 text-base font-medium text-gray-700 dark:text-gray-300">
              {currentPage.title}
            </h3>
          )}

          {/* ── Content ── */}
          <FormSection sections={decoratedSections} />
          {children}

          {/* ── Navigation ── */}
          <div
            className={`mt-8 flex items-center ${
              step > 0 ? "justify-between" : "justify-end"
            }`}
          >
            {step > 0 && (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="relative inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 shadow-theme-xs transition hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 group"
              >
                <ShortcutHint shortcutKey="⌘+←" className="-top-3 -right-2 opacity-0 group-hover:opacity-100 xl:opacity-100 transition-opacity" scope="form" />
                ← {backLabel}
              </button>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="relative inline-flex items-center gap-2 rounded-lg bg-brand-500 px-6 py-2.5 text-sm font-semibold text-white shadow-theme-xs transition hover:bg-brand-600 disabled:opacity-60 disabled:cursor-not-allowed group"
            >
               <ShortcutHint shortcutKey={isLast ? "⌘+Enter" : "⌘+→"} className="-top-3 -right-2 opacity-0 group-hover:opacity-100 xl:opacity-100 transition-opacity" scope="form" />
              {isLast ? submitLabel : `${nextLabel} →`}
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default FormComponent;
