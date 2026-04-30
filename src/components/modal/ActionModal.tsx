import React from "react";
import { Modal } from "../ui/modal";
import Button from "../ui/button/Button";

interface ActionModalProps {
  /** Controla si el modal está abierto */
  isOpen: boolean;
  /** Función para cerrar el modal */
  onClose: () => void;
  /** Función que se ejecuta al confirmar la acción */
  onConfirm: () => void;
  /** Título del modal (opcional, aparece en la cabecera del Modal base) */
  title?: string;
  /** Pregunta principal o título destacado dentro del contenido */
  question: string;
  /** Texto descriptivo o explicativo debajo de la pregunta */
  description?: string;
  /** Icono grande que aparece en la parte superior (opcional) */
  icon?: React.ReactNode;
  /** Datos o contenido adicional que aparece debajo del texto (opcional) */
  data?: React.ReactNode;
  /** Texto del botón de confirmación (default: "Aceptar") */
  confirmLabel?: string;
  /** Texto del botón de cancelación (default: "Cancelar") */
  cancelLabel?: string;
  /** Variante del botón de confirmación */
  variant?: "primary" | "danger" | "warning";
  /** Indica si la acción de confirmar está en proceso */
  isLoading?: boolean;
}

import { useKeyboard } from "../../hooks/useKeybord";
import ShortcutHint from "../common/ShortcutHint";

/**
 * ActionModal: Un modal versátil para confirmaciones, advertencias o acciones rápidas.
 * Sigue una estructura vertical: Icono -> Pregunta -> Texto -> Datos -> Botones.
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
  const modalShortcuts = React.useMemo(() => {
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
    <Modal isOpen={isOpen} onClose={onClose} className="max-w-[440px]">
      <div className="flex flex-col items-center justify-center p-6 text-center sm:p-8">
        {/* 0. Título (opcional) */}
        {title && (
          <div className="w-full pb-4 mb-6 border-b border-gray-100 dark:border-white/5">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white/90">
              {title}
            </h2>
          </div>
        )}

        {/* 1. Icono Grande Superior */}
        {icon && (
          <div className="flex items-center justify-center w-20 h-20 mb-6 rounded-full bg-gray-50 dark:bg-white/5">
            <div className="text-gray-800 dark:text-white/90 rounded-full overflow-hidden">
              {icon}
            </div>
          </div>
        )}

        {/* 2. Pregunta Principal */}
        <h3 className="mb-2 text-xl font-semibold text-gray-800 dark:text-white/90">
          {question}
        </h3>

        {/* 3. Texto Descriptivo */}
        {description && (
          <p className="text-sm leading-relaxed text-gray-500 dark:text-gray-400">
            {description}
          </p>
        )}

        {/* 4. Bloque de Datos / Contenido Adicional */}
        {data && (
          <div className="w-full mt-6 text-left">
            <div className="p-4 overflow-hidden border border-gray-100 rounded-xl bg-gray-50/50 dark:bg-white/5 dark:border-white/5">
              {typeof data === "string" ? (
                <p className="text-xs font-mono text-gray-600 dark:text-gray-300 break-words">
                  {data}
                </p>
              ) : (
                data
              )}
            </div>
          </div>
        )}

        {/* 5. Footer de Botones */}
        <div className="flex items-center justify-center w-full gap-3 mt-8">
          <Button
            variant="outline"
            onClick={onClose}
            className="flex-1 flex items-center justify-center gap-2"
            disabled={isLoading}
          >
            {cancelLabel}
            <ShortcutHint shortcutKey="Esc" scope="modal" className="!static !pl-1.5 !m-0" />
          </Button>
          <Button
            variant={variant}
            onClick={onConfirm}
            className="flex-1 flex items-center justify-center gap-2"
            loading={isLoading}
          >
            {confirmLabel}
            <ShortcutHint shortcutKey="Enter" scope="modal" className="!static !pl-1.5 !m-0" />
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default ActionModal;
