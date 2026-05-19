import { ReactNode } from "react";

export interface SelectedRowDetail {
  label: string;
  value: ReactNode;
  color?: "success" | "error" | "warning" | "info" | "brand";
}

export interface SelectedRowHeaderProps {
  title: string;
  subtitle?: ReactNode;
  avatar?: { seed: string; mode?: "subject" | "career" | "rubric" | "group" | "evaluation" };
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
  };
}
