import { forwardRef } from "react";
import { IconButtonProps } from "../../../models/Components/ui/button/IconButton";
import { getLayoutClasses, getVisualClasses, getInteractiveClasses, extractDOMProps, cn } from "../utils/propMapper";
import { BUTTON_VARIANTS } from "../utils/variants";

/**
 * IconButton: Botón de icono estandarizado.
 * Utiliza BUTTON_VARIANTS para centralizar la consistencia visual con el sistema de diseño.
 */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>((props, ref) => {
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
  }[showOn as NonNullable<IconButtonProps["showOn"]>];

  const shapeClasses = {
    circle: "rounded-full",
    rounded: "rounded-lg",
  }[shape as NonNullable<IconButtonProps["shape"]>];

  const finalClasses = cn(
    "items-center justify-center transition-colors",
    BUTTON_VARIANTS.base,
    BUTTON_VARIANTS.iconSizes[size as keyof typeof BUTTON_VARIANTS.iconSizes],
    BUTTON_VARIANTS.variants[variant as keyof typeof BUTTON_VARIANTS.variants],
    visibilityClasses,
    shapeClasses,
    getLayoutClasses(props),
    getVisualClasses(props),
    getInteractiveClasses(props),
    className
  );

  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      className={finalClasses}
      {...extractDOMProps(rest)}
    >
      {children}
    </button>
  );
});

IconButton.displayName = "IconButton";

export default IconButton;
