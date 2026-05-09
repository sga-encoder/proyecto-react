import { LayoutProps, TypographyProps } from "../CommonProps";

export interface TextProps extends LayoutProps, TypographyProps {
  /** 
   * Variante del texto para definir estilos predeterminados.
   */
  variant?: "strong" | "muted" | "small";
  children: React.ReactNode;
  id?: string;
  className?: string;
}
