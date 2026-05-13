import React from "react";
import { LayoutProps } from "../ui/CommonProps";
import { ModalSize } from "../ui/modal/Modal";

export interface CreateUpdateFormProps<T = any> {
  data?: T | null;
  onSuccess: () => void;
  onCancel: () => void;
  onSave?: (values: any) => Promise<void>;
}

export interface CreateUpdateModalProps<T = any> extends LayoutProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  onSave?: (values: any) => Promise<void>;
  data?: T | null;
  FormComponent: React.ComponentType<CreateUpdateFormProps<T>>;
  className?: string;
  /** Tamaño semántico del modal — prefiere este sobre maxW directo */
  size?: ModalSize;
}

/** Interfaz para los modales específicos que ya tienen el formulario inyectado */
export interface SpecificCreateUpdateModalProps<T = any> extends LayoutProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  onSave?: (values: any) => Promise<void>;
  data?: T | null;
  className?: string;
  /** Tamaño semántico del modal — prefiere este sobre maxW directo */
  size?: ModalSize;
}
