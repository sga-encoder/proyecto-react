import React from "react";
import { BadgeProps, BadgeColor } from "../../../models/Components/ui/badge/Badge";
export type { BadgeColor };
import { BADGE_VARIANTS } from "../utils/variants";

/**
 * Badge: Componente de etiqueta para mostrar estados o categorías.
 * Utiliza BADGE_VARIANTS para centralizar los estilos de color y tamaño.
 */
const Badge: React.FC<BadgeProps> = ({
  variant = "light",
  color = "primary",
  size = "md",
  startIcon,
  endIcon,
  children,
}) => {
  const sizeClass = BADGE_VARIANTS.size[size];
  const colorStyles = (BADGE_VARIANTS[variant] as any)[color];

  return (
    <span className={`${BADGE_VARIANTS.base} ${sizeClass} ${colorStyles}`}>
      {startIcon && <span className="mr-1">{startIcon}</span>}
      {children}
      {endIcon && <span className="ml-1">{endIcon}</span>}
    </span>
  );
};

export default Badge;
