import { forwardRef } from "react";
import { BoxProps } from "../../../models/Components/ui/layout/Box";
import { getLayoutClasses, getVisualClasses, extractDOMProps, cn } from "../utils/propMapper";

/**
 * Box: Fundamental structural atom.
 * Focused on layout, positioning, and visual appearance via declarative props.
 */
export const Box = forwardRef<HTMLElement, BoxProps>((props, ref) => {
  const { as: Component = "div", children, className, id, onClick, style, ...rest } = props;
  
  const finalClasses = cn(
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

Box.displayName = "Box";

export default Box;
