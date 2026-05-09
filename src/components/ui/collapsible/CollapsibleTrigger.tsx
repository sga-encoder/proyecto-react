import React from "react";
import { CollapsibleTriggerProps } from "../../../models/Components/ui/collapsible/Collapsible";
import { useCollapsibleContext } from "./CollapsibleContext";

/**
 * Trigger component that toggles a collapsible area by ID.
 * Uses a render prop to give full control over the button styling.
 */
export const CollapsibleTrigger: React.FC<CollapsibleTriggerProps> = ({ forId, children }) => {
  const { openIds, toggle } = useCollapsibleContext();
  const isOpen = !!openIds[forId];

  return <>{children({ isOpen, toggle: () => toggle(forId) })}</>;
};
