import { ReactNode } from "react";
import { BoxProps, VisualProps, InteractiveProps } from "../CommonProps";

export interface ButtonProps extends BoxProps, VisualProps, InteractiveProps {
  children: ReactNode;
  size?: "sm" | "md";
  variant?: "primary" | "outline" | "danger" | "warning" | "ghost" | "link" | "bordered";
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  onClick?: () => void;
  loading?: boolean;
  type?: "submit" | "button" | "reset";
  mobileFullWidth?: boolean;
}
