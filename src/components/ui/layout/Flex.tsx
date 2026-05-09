import React from "react";
import { FlexProps } from "../../../models/Components/ui/layout/Flex";
import { getLayoutClasses, getFlexClasses, getVisualClasses, extractDOMProps, cn } from "../utils/propMapper";

/**
 * Flex: Structural atom for flexible designs.
 * Combines Flexbox properties with the global layout and visual system.
 */
export const Flex: React.FC<FlexProps> = (props) => {
  const {
    children,
    as: Component = "div",
    className,
    onClick,
    id,
    style,
    ...rest
  } = props;

  const finalClasses = cn(
    getFlexClasses(props),
    getLayoutClasses(props),
    getVisualClasses(props),
    className
  );

  return (
    <Component
      id={id}
      onClick={onClick}
      style={style}
      className={finalClasses}
      {...extractDOMProps(rest)}
    >
      {children}
    </Component>
  );
};

export default Flex;
