import React from "react";

export interface ActionConfig<T = any> {
  /** Label for the action, can be a static string or a dynamic function based on context */
  name?: string | ((context: T) => string);
  /** Optional icon to display alongside the name */
  icon?: React.ReactNode;
  /** Handler function called when the action is clicked */
  onAction?: (context: T) => void;
  /** Sub-actions for creating a dropdown menu */
  actions?: ActionConfig<T>[];
  /** Whether the button should only display its icon outside of dropdowns */
  iconOnly?: boolean;
  /** Preferred keyboard shortcut (e.g., 'e', 'd', 'v') */
  shortcut?: string;
  /** Visual style variant of the button */
  variant?: "primary" | "outline" | "danger" | "warning" | "ghost" | "link" | "bordered";
  /** Size of the button */
  size?: "sm" | "md" | "lg";
  /** Whether the action is disabled (boolean or function) */
  disabled?: boolean | ((context: T) => boolean);
  /** Additional CSS classes */
  className?: string;
  /** Optional ID for the button element */
  id?: string;
}

import { BoxProps, InteractiveProps, TypographyProps } from "../ui/CommonProps";
import { Scope } from "../../context/KeyboardContext";

export interface ActionButtonProps<T = any> extends BoxProps, InteractiveProps, TypographyProps {
  /** The action configuration object */
  action: ActionConfig<T>;
  /** The context data (e.g., row data or filter values) */
  context: T;
  /** Force a specific shortcut key (useful for row numbers or auto-generated keys) */
  shortcutKey?: string;
  /** Whether this action's shortcuts should be visible (defaults to true) */
  isSelected?: boolean;
  /** ID for the button element */
  id?: string;
  /** Callback after any action (main or sub) is executed */
  onActionExecuted?: () => void;
  /** Scope for the shortcut hints */
  shortcutScope?: Scope;
  /** Override or provide a default variant */
  variant?: "primary" | "outline" | "danger" | "warning" | "ghost" | "link" | "bordered";
  /** Override or provide a default size */
  size?: "sm" | "md";
}
