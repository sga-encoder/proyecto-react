import { LinkProps as RouterLinkProps } from "react-router";
import { LayoutProps, TypographyProps, InteractiveProps } from "./CommonProps";

export interface LinkProps extends Omit<RouterLinkProps, "color">, LayoutProps, TypographyProps, InteractiveProps {
  className?: string;
  children?: React.ReactNode;
}
