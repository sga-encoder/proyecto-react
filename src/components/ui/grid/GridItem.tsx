import React from "react";
import { GridItemProps } from "../../../models/Components/ui/grid/GridItem";

/**
 * GridItem: Componente para gestionar el ancho de los elementos dentro de un Grid.
 * Abstrae el uso directo de col-span-* de Tailwind.
 */
export const GridItem: React.FC<GridItemProps> = ({
  children,
  fullWidth = false,
  colSpan,
  className = ""
}) => {
  let spanClass = "";

  if (fullWidth) {
    spanClass = "md:col-span-2"; // Asume un grid base de 2 columnas para el fullWidth estándar
  } else if (colSpan) {
    spanClass = {
      1: "col-span-1",
      2: "col-span-2",
      3: "col-span-3",
      4: "col-span-4",
      5: "col-span-5",
      6: "col-span-6",
    }[colSpan] || "";
  }

  return (
    <div className={`${spanClass} ${className}`.trim()}>
      {children}
    </div>
  );
};

export default GridItem;
