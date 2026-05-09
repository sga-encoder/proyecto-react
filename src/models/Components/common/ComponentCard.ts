import { BoxProps } from "../ui/CommonProps";

export interface ComponentCardProps extends BoxProps {
  title: string;
  children: React.ReactNode;
  desc?: string; // Description text
}