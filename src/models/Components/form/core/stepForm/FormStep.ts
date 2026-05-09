import React from "react";

export interface FormStepProps {
  value: string;
  activeTab?: string; // Se inyecta automáticamente via React.cloneElement
  children: React.ReactNode;
}
