import React from "react";
import { IconButtonProps } from "../../../models/Components/ui/button/IconButton";
import { getLayoutClasses, getVisualClasses, getInteractiveClasses, extractDOMProps, cn } from "../utils/propMapper";

/**
 * IconButton: Botón de icono estandarizado y generalizado.
 * Abstrae los estilos de los botones cuadrados o circulares de acción.
 */
export const IconButton: React.FC<IconButtonProps> = (props) => {
  const {
    onClick,
    children,
    variant = "ghost",
    showOn = "always",
    shape = "rounded",
    size = "md",
    className,
    ...rest
  } = props;

  const visibilityClasses = {
    mobile: "block lg:hidden",
    desktop: "hidden lg:flex",
    always: "flex",
  }[showOn];

  const shapeClasses = {
    circle: "rounded-full",
    rounded: "rounded-lg",
  }[shape];

  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-11 h-11",
  }[size];

  const variantClasses = {
    ghost: "text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800",
    bordered: "text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-gray-800",
    none: "",
  }[variant as string] || "";

  const finalClasses = cn(
    "items-center justify-center transition-colors",
    visibilityClasses,
    shapeClasses,
    sizeClasses,
    variantClasses,
    getLayoutClasses(props),
    getVisualClasses(props),
    getInteractiveClasses(props),
    className
  );

  return (
    <button
      type="button"
      onClick={onClick}
      className={finalClasses}
      {...extractDOMProps(rest)}
    >
      {children}
    </button>
  );
};

export default IconButton;
