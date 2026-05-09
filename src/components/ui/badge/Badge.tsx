import React from "react";
import { BadgeProps } from "../../../models/Components/ui/badge/Badge";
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
  const colorStyles = BADGE_VARIANTS[variant][color as keyof typeof BADGE_VARIANTS.light];

  return (
    <span className={`${BADGE_VARIANTS.base} ${sizeClass} ${colorStyles}`}>
      {startIcon && <span className="mr-1">{startIcon}</span>}
      {children}
      {endIcon && <span className="ml-1">{endIcon}</span>}
    </span>
  );
};

export default Badge;
