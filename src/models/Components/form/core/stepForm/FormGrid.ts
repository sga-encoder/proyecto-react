import React from "react";

export interface FormGridProps {
  children: React.ReactNode;
  /** Número de columnas en pantallas grandes. Por defecto: 2 */
  cols?: number;
  className?: string;
}
