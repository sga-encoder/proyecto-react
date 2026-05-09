import React from "react";

export interface CollapsibleContextType {
  openIds: Record<string, boolean>;
  toggle: (id: string) => void;
}

export interface CollapsibleTriggerProps {
  forId: string;
  children: (props: { isOpen: boolean; toggle: () => void }) => React.ReactNode;
}

import { BoxProps, VisualProps } from "../../ui/CommonProps";
 
export interface CollapsibleContentProps extends BoxProps, VisualProps {
  id: string;
  children: React.ReactNode;
}
