import React, { useState, useCallback } from "react";
import { CollapsibleContext } from "./CollapsibleContext";

export const CollapsibleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggle = useCallback((id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  return (
    <CollapsibleContext.Provider value={{ openIds, toggle }}>
      {children}
    </CollapsibleContext.Provider>
  );
};
