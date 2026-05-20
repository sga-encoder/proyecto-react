import { BoxProps } from "../ui/CommonProps";
import { Scope } from "../../context/KeyboardContext";

export interface ShortcutHintProps extends BoxProps {
  shortcutKey: string;
  scope?: Scope;
  variant?: "absolute" | "inline";
}
