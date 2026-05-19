import React from "react";
import { Link as RouterLink } from "react-router";

import { 
  getLayoutClasses, 
  getTypographyClasses, 
  getInteractiveClasses, 
  cn, 
  extractDOMProps 
} from "./utils/propMapper";

import { LinkProps } from "../../models/Components/ui/Link";

/**
 * Link: Enlace que soporta el sistema de props de la UI (Zero ClassName).
 */
const Link = React.forwardRef<HTMLAnchorElement, LinkProps>((props, ref) => {
  const { className, children, to, ...rest } = props;

  const classes = cn(
    getLayoutClasses(rest as any),
    getTypographyClasses(rest as any),
    getInteractiveClasses(rest as any),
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
