import { BoxProps, GridComponentProps } from "../CommonProps";

export interface GridProps extends BoxProps, GridComponentProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}
