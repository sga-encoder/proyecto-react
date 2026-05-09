import { LayoutProps } from "../CommonProps";

export interface StackProps extends LayoutProps {
  children: React.ReactNode;
  /** Espaciado vertical entre hijos (space-y-*). Por defecto: 6 */
  spacing?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8;
  className?: string;
  id?: string;
}
