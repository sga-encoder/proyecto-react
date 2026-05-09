import { ShortcutScope } from "../Select";

export interface TextareaProps {
  placeholder?: string;
  rows?: number;
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
  disabled?: boolean;
  error?: boolean;
  hint?: string;
  label?: string;
  id?: string;
  name?: string;
  shortcutKey?: string;
  scope?: ShortcutScope;
}
