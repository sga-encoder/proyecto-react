import React from "react";

export interface GridProps {
  children: React.ReactNode;
  /** Número de columnas para diferentes breakpoints */
  cols?: 1 | 2 | 3 | 4 | 5 | 6;
  /** Espaciado entre elementos (Tailwind gap size). Por defecto: 5 (1.25rem) */
  gap?: number | string;
  /** Espaciado horizontal específico */
  gapX?: number | string;
  /** Espaciado vertical específico */
  gapY?: number | string;
  className?: string;
}
