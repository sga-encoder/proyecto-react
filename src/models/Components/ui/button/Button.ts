import { ReactNode } from "react";
import { BoxProps, VisualProps, InteractiveProps } from "../CommonProps";

export interface ButtonProps extends BoxProps, VisualProps, InteractiveProps {
  children: ReactNode;
  size?: "sm" | "md";
  variant?: "primary" | "outline" | "danger" | "warning";
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  onClick?: () => void;
  loading?: boolean;
  type?: "submit" | "button" | "reset";
}
