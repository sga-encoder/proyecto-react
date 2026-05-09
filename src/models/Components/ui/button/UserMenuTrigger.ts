import React from "react";

export interface UserMenuTriggerProps {
  /** Texto visible junto al avatar (nombre, código de usuario, etc.) */
  label: string;
  /** Indica si el menú está abierto para rotar el chevron */
  isOpen: boolean;
  onClick: () => void;
  /** Cualquier elemento que represente el avatar del usuario */
  avatarComponent: React.ReactNode;
}
