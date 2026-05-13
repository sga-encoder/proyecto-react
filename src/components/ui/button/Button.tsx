import { forwardRef } from "react";
import { ButtonProps } from "../../../models/Components/ui/button/Button";
import { getLayoutClasses, getVisualClasses, getInteractiveClasses, getTypographyClasses, extractDOMProps, cn } from "../utils/propMapper";
import { BUTTON_VARIANTS } from "../utils/variants";

/**
 * Button: Interactive atom for actions.
 * Integrates with the Zero ClassName system while maintaining its semantic variants.
 * Uses BUTTON_VARIANTS for centralized styling.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>((props, ref) => {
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
    mobileFullWidth = false,
    id,
    ...rest
  } = props;

  const finalClasses = cn(
    BUTTON_VARIANTS.base,
    BUTTON_VARIANTS.sizes[size as keyof typeof BUTTON_VARIANTS.sizes],
    BUTTON_VARIANTS.variants[variant as keyof typeof BUTTON_VARIANTS.variants],
    mobileFullWidth && "w-full sm:w-auto",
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

Button.displayName = "Button";

export default Button;
