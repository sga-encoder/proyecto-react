import React from "react";

export interface DetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: any;
  entityName: string;
  renderItemInfo?: (item: any) => React.ReactNode;
}
