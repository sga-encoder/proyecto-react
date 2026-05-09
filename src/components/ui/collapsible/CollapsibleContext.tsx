import { createContext, useContext } from "react";
import { CollapsibleContextType } from "../../../models/Components/ui/collapsible/Collapsible";

export const CollapsibleContext = createContext<CollapsibleContextType | undefined>(undefined);

export const useCollapsibleContext = () => {
  const context = useContext(CollapsibleContext);
  if (!context) {
    throw new Error("Collapsible components must be used within a CollapsibleProvider");
  }
  return context;
};
