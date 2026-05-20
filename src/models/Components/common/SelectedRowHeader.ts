import { ReactNode } from "react";

export interface SelectedRowDetail {
  label: string;
  value: ReactNode;
  color?: "success" | "error" | "warning" | "info" | "brand";
}

export interface SelectedRowHeaderProps {
  title: string;
  subtitle?: ReactNode;
  /** Shape-based avatar (subjects, evaluations, groups) */
  avatar?: { seed: string; mode?: "subject" | "career" | "rubric" | "group" | "evaluation" };
  /** User-based avatar (students, teachers) — uses email as seed */
  userAvatar?: { email: string; size?: number };
  details?: SelectedRowDetail[];
  customChildren?: ReactNode;
  actions?: ReactNode;
  onClear: () => void;
  clearText?: string;
  navigation?: {
    onPrev: () => void;
    onNext: () => void;
    hasPrev: boolean;
    hasNext: boolean;
    /** Keyboard shortcut key for Prev (default: ArrowLeft within global scope) */
    prevShortcut?: string;
    /** Keyboard shortcut key for Next (default: ArrowRight within global scope) */
    nextShortcut?: string;
  };
  /** If provided, `Escape` key in global scope triggers onClear */
  clearOnEscape?: boolean;
}
