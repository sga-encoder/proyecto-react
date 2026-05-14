import React from "react";

export interface StatBoxProps {
  label: string;
  value: React.ReactNode;
  variant?: "brand" | "blue" | "emerald" | "warning" | "error" | "success" | "gray";
}
