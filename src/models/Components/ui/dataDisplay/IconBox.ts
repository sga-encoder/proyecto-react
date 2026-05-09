import React from "react";

export interface IconBoxProps {
  icon: React.ReactNode;
  variant?: "brand" | "gray" | "error" | "success" | "warning";
  className?: string;
}
