import React from "react";
import Box from "./layout/Box";
import { IconProps } from "../../models/Components/ui/Icon";
import { getTypographyClasses, cn } from "./utils/propMapper";

/**
 * Icon: Wrapper atómico para iconos SVG.
 * Permite estilizar cualquier icono usando el sistema Zero ClassName.
 * Soporta LayoutProps (m, mt, p), VisualProps (bg, rounded) y TypographyProps (color, darkColor).
 */
export const Icon: React.FC<IconProps> = ({ icon: IconComponent, size, ...props }) => {
  // Aplicamos el tamaño si se proporciona
  const width = props.w ?? size;
  const height = props.h ?? size;

  return (
    <Box 
      {...props} 
      w={width} 
      h={height} 
      className={cn(getTypographyClasses(props), props.className)}
    >
      <IconComponent className="w-full h-full" />
    </Box>
  );
};

export default Icon;
