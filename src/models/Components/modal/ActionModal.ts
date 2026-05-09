import React from "react";

export interface ActionModalProps {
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
