import { BoxProps } from "../ui/CommonProps";

export interface ShortcutHintProps extends BoxProps {
  shortcutKey: string;
  scope?: "global" | "table" | "form" | "modal" | "sidebar";
  variant?: "absolute" | "inline";
}
