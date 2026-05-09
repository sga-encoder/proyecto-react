import { Scope } from "../context/KeyboardContext";

export interface ShortcutConfig {
  key: string;
  alt?: boolean;
  mod?: boolean;
  shift?: boolean;
  scope: Scope;
  description: string;
  handler: () => void;
}

export interface UseKeyboardOptions {
  activateScope?: Scope;
  shortcuts: Record<string, ShortcutConfig>;
}
