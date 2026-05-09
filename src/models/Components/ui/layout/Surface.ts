import { LayoutProps, VisualProps } from "../CommonProps";

export interface SurfaceProps extends LayoutProps, VisualProps {
  children: React.ReactNode;
  
  // Specific Surface variants
  variant?: 
    | "card" 
    | "surface" 
    | "dataBlock" 
    | "filterPanel" 
    | "cardHeader" 
    | "cardBody" 
    | "summaryBar" 
    | "inset" 
    | "overlay" 
    | "none";
  
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
  id?: string;
}
