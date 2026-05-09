import React from "react";
import { Link as RouterLink, LinkProps as RouterLinkProps } from "react-router";
import { 
  LayoutProps, 
  TypographyProps, 
  InteractiveProps 
} from "../../models/Components/ui/CommonProps";
import { 
  getLayoutClasses, 
  getTypographyClasses, 
  getInteractiveClasses, 
  cn, 
  extractDOMProps 
} from "./utils/propMapper";

export interface LinkProps extends Omit<RouterLinkProps, "color">, LayoutProps, TypographyProps, InteractiveProps {
  className?: string;
  children?: React.ReactNode;
}

/**
 * Link: Enlace que soporta el sistema de props de la UI (Zero ClassName).
 */
const Link = React.forwardRef<HTMLAnchorElement, LinkProps>((props, ref) => {
  const { className, children, to, ...rest } = props;

  const classes = cn(
    getLayoutClasses(rest),
    getTypographyClasses(rest),
    getInteractiveClasses(rest),
    className
  );

  return (
    <RouterLink
      ref={ref}
      to={to}
      className={classes}
      {...extractDOMProps(rest)}
    >
      {children}
    </RouterLink>
  );
});

Link.displayName = "Link";

export default Link;
