import { forwardRef } from "react";
import { SurfaceProps } from "../../../models/Components/ui/layout/Surface";
import { getLayoutClasses, getVisualClasses, extractDOMProps, cn } from "../utils/propMapper";

/**
 * Surface: Specialized atom for containers with visual properties.
 * Integrates both LayoutProps and VisualProps to control its appearance and position 100% via props.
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

  const variantClasses: string[] = [];

  // Semantic variants
  if (variant === "card") {
    variantClasses.push("rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] shadow-theme-xs");
  } else if (variant === "surface") {
    variantClasses.push("bg-gray-100 dark:bg-gray-900 rounded-lg");
  }

  const finalClasses = cn(
    variantClasses,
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
