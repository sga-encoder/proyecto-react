import { forwardRef } from "react";
import { SurfaceProps } from "../../../models/Components/ui/layout/Surface";
import { getLayoutClasses, getVisualClasses, extractDOMProps, cn } from "../utils/propMapper";
import { SURFACE_VARIANTS } from "../utils/variants";

/**
 * Surface: Átomo base para contenedores con fondo, bordes y sombras.
 * Soporta variantes semánticas (card, dataBlock, filterPanel, etc.)
 * y el sistema de Zero ClassName props.
 */
export const Surface = forwardRef<HTMLElement, SurfaceProps>((props, ref) => {
  const {
    children,
    as: Component = "div",
    variant = "none",
    className,
    onClick,
    id,
    style,
    ...rest
  } = props;

  // Mapa de variante → clases Tailwind (única fuente de verdad)
  const variantClass =
    variant === "none"
      ? ""
      : (SURFACE_VARIANTS[variant as keyof typeof SURFACE_VARIANTS] ?? "");

  const finalClasses = cn(
    variantClass,
    getLayoutClasses(props),
    getVisualClasses(props),
    className
  );

  return (
    <Component
      id={id}
      ref={ref as any}
      onClick={onClick}
      style={style}
      className={finalClasses}
      {...extractDOMProps(rest)}
    >
      {children}
    </Component>
  );
});

Surface.displayName = "Surface";

export default Surface;
