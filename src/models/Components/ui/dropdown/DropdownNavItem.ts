import React from "react";

export interface DropdownNavItemProps {
  icon: React.ReactNode;
  label: string;
  to?: string;
  onClick?: () => void;
  tag?: "a" | "button";
}
