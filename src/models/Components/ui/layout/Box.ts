import { LayoutProps, VisualProps } from "../CommonProps";
import { BoxVariant } from "./layout-variants";

export interface BoxProps extends LayoutProps, VisualProps {
  children?: React.ReactNode;
  className?: string;
  id?: string;
  onClick?: (e: React.MouseEvent) => void;
  style?: React.CSSProperties;
  /** Shorthand semantic preset — explicit props always override the variant */
  variant?: BoxVariant;
}
