import React from "react";

export interface CreateUpdateFormProps<T = any> {
  data?: T;
  onSuccess: () => void;
  onCancel: () => void;
}

export interface CreateUpdateModalProps<T = any> {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  data?: T;
  FormComponent: React.ComponentType<CreateUpdateFormProps<T>>;
  className?: string;
  maxW?: string | number;
}
 
/** Interfaz para los modales específicos que ya tienen el formulario inyectado */
export interface SpecificCreateUpdateModalProps<T = any> {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  data?: T;
  className?: string;
  maxW?: string | number;
}
