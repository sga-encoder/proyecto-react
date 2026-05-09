import React from "react";
import { StackProps } from "../../../models/Components/ui/layout/Stack";
import { getLayoutClasses, extractDOMProps } from "../utils/propMapper";

/**
 * Stack: Átomo para organizar elementos verticalmente con un espaciado consistente.
 * Implementa el ritmo vertical (Vertical Rhythm).
 * Integra el sistema de LayoutProps para declarar paddings y margins sin className.
 */
export const Stack: React.FC<StackProps> = (props) => {
  const {
    children,
    as: Component = "div",
    spacing = 6,
    className = "",
    id,
    style,
    ...rest
  } = props;

  const classes = ["flex flex-col"];
  const layoutClasses = getLayoutClasses(props);

  // Vertical rhythm spacing between children
  if (spacing !== undefined) classes.push(`space-y-${spacing}`);

  return (
    <Component 
      id={id} 
      style={style} 
      className={`${classes.join(" ")} ${layoutClasses.join(" ")} ${className}`.trim()}
      {...extractDOMProps(rest)}
    >
      {children}
    </Component>
  );
};

export default Stack;
