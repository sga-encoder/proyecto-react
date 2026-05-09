import React from "react";
import { BoxProps, TypographyProps, SemanticTextColor, TextColor } from "./CommonProps";

/**
 * IconProps: Composition of BoxProps (layout/visual) and TypographyProps (color).
 * We omit 'color' and 'size' to avoid collisions with the Icon's custom props.
 */
export type IconProps = Omit<BoxProps, "color"> & Omit<TypographyProps, "size" | "color"> & {
  /** El componente de icono a renderizar (ej: PlusIcon) */
  icon: React.ComponentType<{ className?: string }>;
  /** Tamaño simplificado que aplica a ancho y alto simultáneamente (soporta números para rem/px y strings para arbitrarios) */
  size?: number | string;
  // Explicitly defining them again for extra safety
  color?: SemanticTextColor;
  darkColor?: TextColor;
};
