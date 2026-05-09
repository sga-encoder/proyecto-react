import { LayoutProps, VisualProps } from "../CommonProps";

export interface ModalProps extends LayoutProps, VisualProps {
  isOpen: boolean;
  onClose: () => void;
  className?: string;
  children: React.ReactNode;
  showCloseButton?: boolean;
  isFullscreen?: boolean;
  maxW?: LayoutProps["maxW"];
}
