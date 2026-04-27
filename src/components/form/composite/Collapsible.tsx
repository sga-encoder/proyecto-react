import React, { createContext, useContext, useState, useCallback } from "react";

// --- Context ---
interface CollapsibleContextType {
  openIds: Record<string, boolean>;
  toggle: (id: string) => void;
}

const CollapsibleContext = createContext<CollapsibleContextType | undefined>(undefined);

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

const useCollapsibleContext = () => {
  const context = useContext(CollapsibleContext);
  if (!context) {
    throw new Error("Collapsible components must be used within a CollapsibleProvider");
  }
  return context;
};

// --- Components ---

interface CollapsibleTriggerProps {
  forId: string;
  children: (props: { isOpen: boolean; toggle: () => void }) => React.ReactNode;
}

/**
 * Trigger component that toggles a collapsible area by ID.
 * Uses a render prop to give full control over the button styling.
 */
export const CollapsibleTrigger: React.FC<CollapsibleTriggerProps> = ({ forId, children }) => {
  const { openIds, toggle } = useCollapsibleContext();
  const isOpen = !!openIds[forId];

  return <>{children({ isOpen, toggle: () => toggle(forId) })}</>;
};

interface CollapsibleContentProps {
  id: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Content area that shows/hides based on the state of its ID.
 */
export const CollapsibleContent: React.FC<CollapsibleContentProps> = ({ 
  id, 
  children, 
  className = "",
}) => {
  const { openIds } = useCollapsibleContext();
  const isOpen = !!openIds[id];

  return (
    <div className={`${isOpen ? "block" : "hidden"} ${className}`}>
      {children}
    </div>
  );
};
