export type IconButtonVariant = "ghost" | "bordered";
export type IconButtonVisibility = "mobile" | "desktop" | "always";
export type IconButtonShape = "circle" | "rounded";
export type IconButtonSize = "sm" | "md" | "lg";

import { BoxProps, VisualProps, InteractiveProps } from "../CommonProps";
 
export interface IconButtonProps extends BoxProps, VisualProps, InteractiveProps {
  onClick?: () => void;
  children: React.ReactNode;
  /** ghost = sin borde, bordered = con borde y fondo */
  variant?: IconButtonVariant;
  /** Controla en qué breakpoint es visible el botón */
  showOn?: IconButtonVisibility;
  shape?: IconButtonShape;
  size?: IconButtonSize;
}
