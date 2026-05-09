import React, { useState, useMemo, useRef } from "react";
import { Formik, Form, FormikValues } from "formik";
import * as Yup from "yup";
import { useKeyboard } from "../../../hooks/useKeyboard";
import ShortcutHint from "../../common/ShortcutHint";
import { FormComponentProps, FieldConfig } from "../../../models/Components/form/core/FormComponent";
import Box from "../../ui/layout/Box";
import Flex from "../../ui/layout/Flex";
import Heading from "../../ui/typography/Heading";
import Button from "../../ui/button/Button";
import { cn } from "../../ui/utils/propMapper";
import FormSection from "./FormSection";

/** Collect initial values from all pages / sections / switcher branches */
function buildInitialValues(pages: any[]): FormikValues {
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
    page.sections.forEach((section: any[]) =>
      section.forEach(processField)
    )
  );
  return values;
}

/** Build a Yup schema for only the fields on this page, including switcher branches */
function buildPageSchema(page: any): Yup.ObjectSchema<any> {
  const shape: Record<string, Yup.Schema> = {};

  const processField = (field: any) => {
    const key = field.name;
    if (key && (field as any).validation) {
      shape[key] = (field as any).validation;
    }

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

  page.sections.forEach((section: any[]) =>
    section.forEach(processField)
  );

  return Yup.object().shape(shape);
}

/**
 * Declarative multi-step form component.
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

      if (updatedField.name && !updatedField.hidden && shortcutIndex < alphabet.length) {
        const char = alphabet[shortcutIndex++];
        const fieldId = updatedField.id || updatedField.name || `field-${updatedField.name}`;
        
        updatedField.id = fieldId;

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

    const sections = currentPage.sections.map(section => {
      const fields = Array.isArray(section) ? section : (section as any).fields;
      return fields.map((field: any) => processField(field));
    });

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

  useKeyboard({ activateScope: "form", shortcuts: formShortcuts });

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
          className={cn("w-full", className)} 
          noValidate
        >
          {/* ── Header ── */}
          {(title || pages.length > 1) && (
            <Box mb={6}>
              {title && (
                <Heading level={2} size="xl" weight="semibold">
                  {title}
                </Heading>
              )}

              {pages.length > 1 && (
                <Flex mt={3} align="center" gap={2}>
                  {pages.map((_, i) => (
                    <React.Fragment key={i}>
                      <Box
                        as="button"
                        type="button"
                        onClick={() => (allowPageNavigation || i < step) && setStep(i)}
                        display="flex"
                        h={8}
                        w={8}
                        align="center"
                        justify="center"
                        rounded="full"
                        size="xs"
                        weight="semibold"
                        transition="colors"
                        bg={i === step ? "brand-500" : (allowPageNavigation || i < step) ? "brand-100" : "gray-100"}
                        color={i === step ? "white" : (allowPageNavigation || i < step) ? "brand-700" : "gray-400"}
                        darkBg={i === step ? "brand-500" : (allowPageNavigation || i < step) ? "brand-900/40" : "gray-800"}
                        darkColor={i === step ? "white" : (allowPageNavigation || i < step) ? "brand-400" : "gray-400"}
                        cursor={(allowPageNavigation || i < step) ? "pointer" : "default"}
                        className={cn((allowPageNavigation || i < step) && "hover:bg-brand-200")}
                      >
                        {i + 1}
                      </Box>
                      {i < pages.length - 1 && (
                        <Box
                          h={0.5}
                          flex={1}
                          rounded="full"
                          transition="colors"
                          bg={i < step ? "brand-500" : "gray-200"}
                          darkBg={i < step ? "brand-500" : "gray-700"}
                        />
                      )}
                    </React.Fragment>
                  ))}
                </Flex>
              )}
            </Box>
          )}

          {/* ── Page title ── */}
          {currentPage.title && (
            <Heading level={3} size="base" weight="medium" color="muted" mb={5}>
              {currentPage.title}
            </Heading>
          )}

          {/* ── Content ── */}
          <FormSection sections={decoratedSections} />
          {children}

          {/* ── Navigation ── */}
          <Flex
            mt={8}
            variant="spread"
          >
            {step > 0 ? (
              <Button
                variant="outline"
                onClick={() => setStep((s) => s - 1)}
                className="group relative"
              >
                <ShortcutHint shortcutKey="⌘+←" className="-top-3 -right-2 opacity-0 group-hover:opacity-100 xl:opacity-100 transition-opacity" scope="form" />
                ← {backLabel}
              </Button>
            ) : <div />}

            <Flex align="center" gap={3}>
              {onCancel && step === 0 && (
                <Button
                  variant="outline"
                  onClick={onCancel}
                  type="button"
                  className="group relative"
                >
                  <ShortcutHint shortcutKey="Esc" className="-top-3 -right-2 opacity-0 group-hover:opacity-100 xl:opacity-100 transition-opacity" scope="form" />
                  Cancelar
                </Button>
              )}
              <Button
                type="submit"
                disabled={isSubmitting}
                className="group relative"
              >
                <ShortcutHint shortcutKey={isLast ? "⌘+Enter" : "⌘+→"} className="-top-3 -right-2 opacity-0 group-hover:opacity-100 xl:opacity-100 transition-opacity" scope="form" />
                {isLast ? submitLabel : `${nextLabel} →`}
              </Button>
            </Flex>
          </Flex>
        </Form>
      )}
    </Formik>
  );
};

export default FormComponent;
