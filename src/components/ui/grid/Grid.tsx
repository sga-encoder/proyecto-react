import React from "react";
import { GridProps } from "../../../models/Components/ui/grid/Grid";

/**
 * Grid: Componente base de UI para manejar rejillas de forma consistente.
 */
export const Grid: React.FC<GridProps> = ({
  children,
  cols = 2,
  gap,
  gapX,
  gapY,
  className = ""
}) => {
  // Mapeo de columnas a clases de Tailwind (breakpoints estándar)
  const colClasses = {
    1: "grid-cols-1",
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
    5: "grid-cols-2 lg:grid-cols-5",
    6: "grid-cols-2 md:grid-cols-3 lg:grid-cols-6",
  }[cols] || "grid-cols-1 sm:grid-cols-2";

  // Manejo de gaps
  const gapClass = gap !== undefined ? `gap-${gap}` : "";
  const gapXClass = gapX !== undefined ? `gap-x-${gapX}` : "";
  const gapYClass = gapY !== undefined ? `gap-y-${gapY}` : "";

  // Si no se especifica ningún gap, usamos el valor por defecto del sistema (5)
  const finalGapClasses = (!gap && !gapX && !gapY) ? "gap-x-6 gap-y-5" : `${gapClass} ${gapXClass} ${gapYClass}`;

  return (
    <div className={`grid ${colClasses} ${finalGapClasses} ${className}`}>
      {children}
    </div>
  );
};

export default Grid;
