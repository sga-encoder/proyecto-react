import React from "react";
import { Link } from "react-router";

import { LinkButtonProps } from "../../../models/Components/ui/button/LinkButton";

/**
 * LinkButton: Enlace de navegación estilizado como botón secundario.
 * Usado para acciones como "Ver todos" en listas/paneles.
 */
export const LinkButton: React.FC<LinkButtonProps> = ({
  to,
  children,
  variant = "secondary",
}) => {
  const variantClasses = {
    secondary: "text-gray-700 bg-white border-gray-300 hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700",
  }[variant];

  return (
    <Link
      to={to}
      className={`block w-full px-4 py-2 text-sm font-medium text-center rounded-lg border transition-colors ${variantClasses}`}
    >
      {children}
    </Link>
  );
};

export default LinkButton;
