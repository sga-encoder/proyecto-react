import { BoxProps, FlexComponentProps } from "../CommonProps";

export interface FlexProps extends BoxProps, FlexComponentProps {
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
  id?: string;
}
