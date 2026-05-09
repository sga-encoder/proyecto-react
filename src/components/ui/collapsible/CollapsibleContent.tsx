import React from "react";
import { CollapsibleContentProps } from "../../../models/Components/ui/collapsible/Collapsible";
import { useCollapsibleContext } from "./CollapsibleContext";
import Box from "../layout/Box";

/**
 * Content area that shows/hides based on the state of its ID.
 * Refactorizado para soportar el sistema Zero ClassName.
 */
export const CollapsibleContent: React.FC<CollapsibleContentProps> = (props) => {
  const {
    id,
    children,
    display,
    ...rest
  } = props;
  const { openIds } = useCollapsibleContext();
  const isOpen = !!openIds[id];

  return (
    <Box
      {...rest}
      display={isOpen ? (display || "block") : "none"}
    >
      {children}
    </Box>
  );
};
