import React, { useMemo, useState, useCallback } from "react";
import Surface from "../ui/layout/Surface";
import Box from "../ui/layout/Box";
import Flex from "../ui/layout/Flex";
import Stack from "../ui/layout/Stack";
import Heading from "../ui/typography/Heading";
import Text from "../ui/typography/Text";
import TableComponent from "../tables/TableComponent";
import ActionButton from "../common/ActionButton";
import { Icon } from "../ui/Icon";
import { AlertIcon } from "../../icons";
import { getCriteriaColumns } from "../../constants/mycourses/gradeConfig";
import { GradePhaseProps } from "../../models/Components/mycourses/GradePhaseProps";
import Modal from "../ui/modal";
import Button from "../ui/button/Button";
import { useKeyboardContext } from "../../context/KeyboardContext";
import { cn } from "../ui/utils/propMapper";

const EMPTY_ARRAY: any[] = [];
const EMPTY_CONTEXT = {};

export const GradeSheetPhase: React.FC<GradePhaseProps> = ({ manager, shortcutScope = "phase-4" }) => {
  const { state, setState, currentFinalScore, handleSaveGrade } = manager;
  const { activeScope, isShortcutMode } = useKeyboardContext();
  const isActive = isShortcutMode && activeScope === shortcutScope;

  const [notification, setNotification] = useState<{
    isOpen: boolean;
    type: "success" | "error";
    message: string;
  }>({
    isOpen: false,
    type: "success",
    message: "",
  });

  const criteriaColumns = useMemo(() => getCriteriaColumns(state, setState), [state, setState]);

  const handleClose = useCallback(() => {
    setState({ selectedStudent: null });
  }, [setState]);

  const closeAction = useMemo(() => ({
    name: "Cerrar Ficha",
    variant: "outline" as const,
    onAction: handleClose,
  }), [handleClose]);

  const handleSave = useCallback(async () => {
    try {
      await handleSaveGrade("DRAFT");
      setNotification({
        isOpen: true,
        type: "success",
        message: "Borrador de calificación guardado con éxito.",
      });
    } catch (error: any) {
      setNotification({
        isOpen: true,
        type: "error",
        message: error.message || "Error al guardar el borrador.",
      });
    }
  }, [handleSaveGrade]);

  const saveAction = useMemo(() => ({
    name: state.saving ? "Guardando..." : "Guardar Borrador",
    variant: "primary" as const,
    onAction: handleSave,
    disabled: state.saving,
  }), [state.saving, handleSave]);

  if (!state.selectedStudent || !state.detailedRubric) return null;

  return (
    <Surface 
      variant="card" 
      className={cn(
        "p-6 border border-brand-100 dark:border-brand-900 shadow-lg transition-all duration-200",
        isActive && "ring-2 ring-brand-500 dark:ring-brand-400 border-brand-500 dark:border-brand-400 shadow-md shadow-brand-500/10"
      )}
    >
      <Stack spacing={6}>
        <Flex align="center" justify="between" className="border-b border-gray-100 dark:border-white/[0.04] pb-4">
          <Stack spacing={1}>
            <Heading level={3}>Ficha Evaluativa</Heading>
            <Text color="gray-500" size="sm">
              Evaluando a: <span className="font-bold text-gray-800 dark:text-gray-100">
                {state.selectedStudent.profile?.first_name} {state.selectedStudent.profile?.last_name}
              </span>
            </Text>
          </Stack>
          <ActionButton
            action={closeAction}
            context={EMPTY_CONTEXT}
          />
        </Flex>

        {state.gradeIsLocked && (
          <div className="bg-error-50 dark:bg-error-950/20 text-error-800 dark:text-error-300 p-4 rounded-xl flex items-center gap-3">
            <Icon icon={AlertIcon} size={5} />
            <Text size="sm" className="font-semibold">
              Esta calificación ha sido registrada en estado definitivo (ENVIADO) y se encuentra Bloqueada. No se permiten más modificaciones.
            </Text>
          </div>
        )}

        {/* Rubric Criteria and Scales Table */}
        <TableComponent
          columns={criteriaColumns as any}
          data={state.detailedRubric.criteria || EMPTY_ARRAY}
          shortcutScope={shortcutScope}
        />

        {/* Overall Observations and Status controls */}
        <Surface variant="card" className="bg-gray-50/50 dark:bg-gray-950/20 p-5 rounded-2xl">
          <Stack spacing={4}>
            <Heading level={4} className="text-gray-800 dark:text-gray-200">Resultados y Observaciones Generales</Heading>

            <Flex className="gap-6" align="start">
              <Box className="flex-1">
                <textarea
                  placeholder="Observaciones generales para el estudiante..."
                  value={state.gradeObservations}
                  onChange={(e) => setState({ gradeObservations: e.target.value })}
                  disabled={state.gradeIsLocked}
                  rows={3}
                  className="w-full px-4 py-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/[0.04] text-sm text-gray-800 dark:text-gray-200 outline-none resize-y min-h-[80px] focus:ring-2 focus:ring-brand-500 rounded-xl"
                />
              </Box>
              <Box className="w-48 bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/[0.04] rounded-xl p-4 flex flex-col items-center justify-center shadow-sm">
                <Text size="xs" className="uppercase font-bold tracking-widest text-gray-500 mb-1">Nota Final</Text>
                <span className={`text-4xl font-black ${currentFinalScore >= 3.0 ? "text-success-600 dark:text-success-400" : "text-error-600 dark:text-error-400"
                  }`}>
                  {currentFinalScore.toFixed(2)}
                </span>
              </Box>
            </Flex>

            <Flex align="center" justify="end" gap={3} className="pt-4 border-t border-gray-200 dark:border-gray-800">
              {!state.gradeIsLocked && (
                <>
                  <ActionButton
                    action={saveAction}
                    context={EMPTY_CONTEXT}
                  />
                </>
              )}
            </Flex>
          </Stack>
        </Surface>

      </Stack>

      {/* Notification Modal */}
      <Modal isOpen={notification.isOpen} onClose={() => setNotification({ ...notification, isOpen: false })} size="sm" className="p-6">
        <Stack spacing={4} align="center" className="text-center">
          <span className={`w-12 h-12 rounded-full flex items-center justify-center ${
            notification.type === "success" 
              ? "bg-success-50 text-success-600 dark:bg-success-950/20 dark:text-success-400"
              : "bg-error-50 text-error-600 dark:bg-error-950/20 dark:text-error-400"
          }`}>
            <Icon icon={AlertIcon} size={6} />
          </span>
          <Heading level={4} className="text-gray-900 dark:text-white">
            {notification.type === "success" ? "¡Operación Exitosa!" : "Hubo un problema"}
          </Heading>
          <Text size="sm" color="gray-500">
            {notification.message}
          </Text>
          <Button 
            variant={notification.type === "success" ? "primary" : "outline"} 
            onClick={() => setNotification({ ...notification, isOpen: false })}
            fullWidth
            className="mt-2"
          >
            Aceptar
          </Button>
        </Stack>
      </Modal>
    </Surface>
  );
};
