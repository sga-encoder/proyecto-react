export type Scope = "global" | "table" | "form" | "modal" | "sidebar";

export interface ShortcutDefinition {
  key: string;
  alt?: boolean;
  mod?: boolean;
  shift?: boolean;
  scope: Scope;
  description: string;
  handler: () => void;
}

export interface KeyboardContextType {
  register: (id: string, shortcut: ShortcutDefinition) => void;
  unregister: (id: string) => void;
  pushScope: (scope: Scope) => void;
  popScope: (scope: Scope) => void;
  setScope: (scope: Scope) => void;
  activeScope: Scope;
  shortcuts: Map<string, ShortcutDefinition>;
  isShortcutMode: boolean;
  isMac: boolean;
}
