import React from "react";
import { IconBoxProps } from "../../../models/Components/ui/dataDisplay/IconBox";
import { ICON_BOX_VARIANTS, ColorTokenKey } from "../utils/variants";

/**
 * IconBox: Contenedor estilizado para iconos con fondo y borde semántico.
 */
export const IconBox: React.FC<IconBoxProps> = ({
  icon,
  variant = "brand",
}) => (
  <div className={ICON_BOX_VARIANTS[variant as ColorTokenKey]}>
    {icon}
  </div>
);

export default IconBox;
