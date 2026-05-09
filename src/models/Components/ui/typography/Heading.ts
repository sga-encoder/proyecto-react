import { LayoutProps, TypographyProps } from "../CommonProps";

export interface HeadingProps extends LayoutProps, TypographyProps {
  /** Nivel del encabezado (h1 a h6). Por defecto es 1. */
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  children: React.ReactNode;
  id?: string;
  className?: string;
}
