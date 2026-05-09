import React from "react";
import { FlexProps } from "../../../models/Components/ui/layout/Flex";
import { FlexVariant } from "../../../models/Components/ui/layout/layout-variants";
import { FLEX_VARIANTS } from "../utils/variants";
import { getLayoutClasses, getFlexClasses, getVisualClasses, extractDOMProps, cn } from "../utils/propMapper";

/**
 * Flex: Structural atom for flexible designs.
 * Combines Flexbox properties with the global layout and visual system.
 *
 * `variant` applies a semantic preset of props. Any explicit prop ALWAYS
 * overrides the preset value, so you can do:
 *   <Flex variant="spread" justify="start">  ← justify="start" wins
 */
export const Flex: React.FC<FlexProps> = (props) => {
  const {
    children,
    as: Component = "div",
    className,
    onClick,
    id,
    style,
    variant,
    ...rest
  } = props;

  // Merge variant defaults with explicit props — explicit always win
  const variantProps = variant ? (FLEX_VARIANTS[variant as FlexVariant] ?? {}) : {};
  const mergedProps = { ...variantProps, ...rest } as typeof rest;

  const finalClasses = cn(
    getFlexClasses(mergedProps),
    getLayoutClasses(mergedProps),
    getVisualClasses(mergedProps),
    className
  );

  return (
    <Component
      id={id}
      onClick={onClick}
      style={style}
      className={finalClasses}
      {...extractDOMProps(mergedProps)}
    >
      {children}
    </Component>
  );
};

export default Flex;
