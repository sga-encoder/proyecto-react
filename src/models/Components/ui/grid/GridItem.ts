import React from "react";

export interface GridItemProps {
  children: React.ReactNode;
  /** Si es true, ocupa todas las columnas disponibles (ej. md:col-span-2) */
  fullWidth?: boolean;
  /** Permite especificar explícitamente cuántas columnas debe ocupar */
  colSpan?: 1 | 2 | 3 | 4 | 5 | 6;
  className?: string;
}
