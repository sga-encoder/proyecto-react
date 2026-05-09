import React from "react";
import { ButtonProps } from "../../../models/Components/ui/button/Button";
import { getLayoutClasses, getVisualClasses, getInteractiveClasses, getTypographyClasses, extractDOMProps, cn } from "../utils/propMapper";

/**
 * Button: Interactive atom for actions.
 * Integrates with the Zero ClassName system while maintaining its semantic variants.
 */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>((props, ref) => {
  const {
    children,
    size = "md",
    variant = "primary",
    startIcon,
    endIcon,
    onClick,
    className = "",
    disabled = false,
    loading = false,
    type = "button",
    id,
    ...rest
  } = props;

  // Size Styles
  const sizeClasses = {
    sm: "px-4 py-3 text-sm",
    md: "px-5 py-3.5 text-sm",
  };

  // Variant Styles
  const variantClasses = {
    primary:
      "bg-brand-500 text-white shadow-theme-xs hover:bg-brand-600 disabled:bg-brand-300",
    outline:
      "bg-white text-gray-700 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-400 dark:ring-gray-700 dark:hover:bg-white/[0.03] dark:hover:text-gray-300",
    danger:
      "bg-error-500 text-white shadow-theme-xs hover:bg-error-600 disabled:bg-error-300",
    warning:
      "bg-warning-500 text-white shadow-theme-xs hover:bg-warning-600 disabled:bg-warning-300",
  };

  const finalClasses = cn(
    "inline-flex items-center justify-center gap-2 rounded-lg transition font-medium",
    sizeClasses[size as "sm" | "md"],
    variantClasses[variant as "primary" | "outline" | "danger" | "warning"],
    (disabled || loading) && "cursor-not-allowed opacity-70",
    getLayoutClasses(props),
    getVisualClasses(props),
    getInteractiveClasses(props),
    getTypographyClasses(props),
    className
  );

  return (
    <button
      ref={ref}
      id={id}
      type={type}
      className={finalClasses}
      onClick={onClick}
      disabled={disabled || loading}
      {...extractDOMProps(rest)}
    >
      {loading && (
        <svg className="animate-spin h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      )}
      {!loading && startIcon && <span className="flex items-center">{startIcon}</span>}
      {children}
      {!loading && endIcon && <span className="flex items-center">{endIcon}</span>}
    </button>
  );
});

export default Button;
