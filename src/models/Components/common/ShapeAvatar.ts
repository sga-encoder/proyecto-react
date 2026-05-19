import { BoxProps } from "../ui/CommonProps";

export interface ShapeAvatarProps extends BoxProps {
  seed: string;
  size?: number;
  mode: "subject" | "career" | "rubric" | "group" | "evaluation";
}
