import React from "react";
import { IconBoxProps } from "../../../models/Components/ui/dataDisplay/IconBox";

/**
 * IconBox: Contenedor estandarizado para iconos destacados.
 * Usado comúnmente en encabezados de secciones o tarjetas informativas.
 */
export const IconBox: React.FC<IconBoxProps> = ({
  icon,
  variant = "brand",
}) => {
  const variantClasses = {
    brand: "bg-brand-50 text-brand-600 border-brand-100 dark:bg-brand-500/10 dark:text-brand-400 dark:border-brand-500/20",
    gray: "bg-gray-50 text-gray-600 border-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700",
    error: "bg-error-50 text-error-600 border-error-100 dark:bg-error-500/10 dark:text-error-400 dark:border-error-500/20",
    success: "bg-success-50 text-success-600 border-success-100 dark:bg-success-500/10 dark:text-success-400 dark:border-success-500/20",
    warning: "bg-warning-50 text-warning-600 border-warning-100 dark:bg-warning-500/10 dark:text-warning-400 dark:border-warning-500/20",
  }[variant];

  return (
    <div className={`flex items-center justify-center w-10 h-10 rounded-xl border shadow-sm ${variantClasses}`}>
      {icon}
    </div>
  );
};

export default IconBox;
