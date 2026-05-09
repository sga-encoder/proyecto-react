import { BoxProps } from "../CommonProps";

export interface DropdownProps extends BoxProps {
  isOpen: boolean;
  onClose: () => void;
  /** Opcional: Ref del disparador para evitar que el dropdown se cierre y reabra al hacer click en el trigger */
  triggerRef?: React.RefObject<HTMLElement | null>;
}
