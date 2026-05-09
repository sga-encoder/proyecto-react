import { LayoutProps, VisualProps } from "../CommonProps";

export interface BoxProps extends LayoutProps, VisualProps {
  children?: React.ReactNode;
  className?: string;
  id?: string;
  onClick?: (e: React.MouseEvent) => void;
}
