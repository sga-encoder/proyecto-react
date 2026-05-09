import { BoxProps, FlexComponentProps } from "../CommonProps";
import { FlexVariant } from "./layout-variants";

export interface FlexProps extends BoxProps, FlexComponentProps {
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
  id?: string;
  style?: React.CSSProperties;
  /** Shorthand semantic preset — explicit props always override the variant */
  variant?: FlexVariant;
}
