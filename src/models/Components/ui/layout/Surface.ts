import { LayoutProps, VisualProps } from "../CommonProps";

export interface SurfaceProps extends LayoutProps, VisualProps {
  children: React.ReactNode;
  
  // Specific Surface variants
  variant?: "card" | "surface" | "none";
  
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
  id?: string;
}
