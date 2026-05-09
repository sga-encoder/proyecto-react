import { forwardRef } from "react";
import { BoxProps } from "../../../models/Components/ui/layout/Box";
import { BoxVariant } from "../../../models/Components/ui/layout/layout-variants";
import { BOX_VARIANTS } from "../utils/variants";
import { getLayoutClasses, getVisualClasses, extractDOMProps, cn } from "../utils/propMapper";

/**
 * Box: Fundamental structural atom.
 * Focused on layout, positioning, and visual appearance via declarative props.
 *
 * `variant` applies a semantic preset. Explicit props ALWAYS override the preset.
 */
export const Box = forwardRef<HTMLElement, BoxProps>((props, ref) => {
  const { as: Component = "div", children, className, id, onClick, style, variant, ...rest } = props;

  // Merge variant defaults with explicit props — explicit always win
  const variantProps = variant ? (BOX_VARIANTS[variant as BoxVariant] ?? {}) : {};
  const mergedProps = { ...variantProps, ...rest } as typeof rest;

  const finalClasses = cn(
    getLayoutClasses(mergedProps),
    getVisualClasses(mergedProps),
    className
  );

  return (
    <Component
      id={id}
      ref={ref as any}
      onClick={onClick}
      style={style}
      className={finalClasses}
      {...extractDOMProps(mergedProps)}
    >
      {children}
    </Component>
  );
});

Box.displayName = "Box";

export default Box;
