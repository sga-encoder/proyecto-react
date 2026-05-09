import React from "react";
import { GridProps } from "../../../models/Components/ui/layout/Grid";
import { getLayoutClasses, getGridClasses, getVisualClasses, extractDOMProps, cn } from "../utils/propMapper";

/**
 * Grid: Structural atom for grid layouts.
 * Combines CSS Grid properties with the global layout and visual system.
 */
export const Grid: React.FC<GridProps> = (props) => {
  const {
    children,
    as: Component = "div",
    className,
    id,
    style,
    ...rest
  } = props;

  const finalClasses = cn(
    getGridClasses(props),
    getLayoutClasses(props),
    getVisualClasses(props),
    className
  );

  return (
    <Component
      id={id}
      style={style}
      className={finalClasses}
      {...extractDOMProps(rest)}
    >
      {children}
    </Component>
  );
};

export default Grid;
