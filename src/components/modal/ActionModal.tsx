import React from "react";
import { Modal } from "../ui/modal";
import Button from "../ui/button/Button";
import { useKeyboard } from "../../hooks/useKeyboard";
import { ShortcutConfig } from "../../models/hooks/useKeyboard";
import ShortcutHint from "../common/ShortcutHint";
import { ActionModalProps } from "../../models/Components/modal/ActionModal";
import Box from "../ui/layout/Box";
import Flex from "../ui/layout/Flex";
import Stack from "../ui/layout/Stack";
import Heading from "../ui/typography/Heading";
import Text from "../ui/typography/Text";
import Surface from "../ui/layout/Surface";
import { cn } from "../ui/utils/propMapper";

/**
 * ActionModal: Un modal versátil para confirmaciones, advertencias o acciones rápidas.
 * Estandarizado con componentes atómicos. Utiliza Surface para visuales y Box/Stack para layout.
 */
const ActionModal: React.FC<ActionModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  question,
  description,
  icon,
  data,
  confirmLabel = "Aceptar",
  cancelLabel = "Cancelar",
  variant = "primary",
  isLoading = false,
}) => {
  const modalShortcuts = React.useMemo((): Record<string, ShortcutConfig> => {
    if (!isOpen) return {};
    return {
      "modal-confirm": {
        key: "Enter",
        mod: true,
        scope: "modal" as const,
        description: "Confirmar acción",
        handler: onConfirm,
      },
      "modal-cancel": {
        key: "Escape",
        mod: true,
        alt: true,
        scope: "modal" as const,
        description: "Cancelar",
        handler: onClose,
      },
    };
  }, [isOpen, onConfirm, onClose]);

  useKeyboard({
    activateScope: isOpen ? "modal" : undefined,
    shortcuts: modalShortcuts,
  });

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxW={440}>
      <Box p={6} smP={8}>
        <Stack align="center" spacing={6} alignText="center">
          {/* 0. Título (opcional) */}
          {title && (
            <Surface w="full" borderBottom pb={4} mb={6}>
              <Heading level={2} size="md" weight="semibold">
                {title}
              </Heading>
            </Surface>
          )}

          {/* 1. Icono Grande Superior */}
          {icon && (
            <Flex align="center" justify="center" w={20} h={20}>
              <Surface
                rounded="full"
                bg="gray-50"
                darkBg="white/5"
                display="flex"
                align="center"
                justify="center"
                fullWidth
                fullHeight
              >
                <Surface rounded="full" overflow="hidden">
                  {icon}
                </Surface>
              </Surface>
            </Flex>
          )}

          {/* 2. Pregunta y Descripción */}
          <Stack spacing={2}>
            <Heading level={3} size="xl" weight="semibold">
              {question}
            </Heading>
            {description && (
              <Text variant="muted">
                {description}
              </Text>
            )}
          </Stack>

          {/* 3. Bloque de Datos / Contenido Adicional */}
          {data && (
            <Box w="full" alignText="left">
              <Surface
                p={4}
                rounded="xl"
                border
                bg="gray-50/50"
                darkBg="white/5"
              >
                {typeof data === "string" ? (
                  <Text variant="small" weight="medium" mono wrap="break-words">
                    {data}
                  </Text>
                ) : (
                  data
                )}
              </Surface>
            </Box>
          )}

          {/* 4. Footer de Botones */}
          <Flex align="center" justify="center" w="full" gap={3} mt={2}>
            <Button
              variant="outline"
              onClick={onClose}
              fullWidth
              className={cn("flex items-center justify-center gap-2")}
              disabled={isLoading}
            >
              {cancelLabel}
              <ShortcutHint shortcutKey="Esc" scope="modal" variant="inline" />
            </Button>
            <Button
              variant={variant}
              onClick={onConfirm}
              fullWidth
              className={cn("flex items-center justify-center gap-2")}
              loading={isLoading}
            >
              {confirmLabel}
              <ShortcutHint shortcutKey="Enter" scope="modal" variant="inline" />
            </Button>
          </Flex>
        </Stack>
      </Box>
    </Modal>
  );
};

export default ActionModal;
