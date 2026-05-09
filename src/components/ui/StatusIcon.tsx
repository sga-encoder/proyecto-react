import React from "react";
import Box from "../ui/layout/Box";
import Flex from "../ui/layout/Flex";

interface StatusIconProps {
  isActive?: boolean;
  icon: React.ReactNode;
}

import { getStatusVariant } from "./utils/variants";

/**
 * StatusIcon: Centralized component for status indicators with icons.
 * Encapsulates the visual logic for active/inactive states in modals and lists.
 */
const StatusIcon: React.FC<StatusIconProps> = ({ isActive, icon }) => {
  const variant = getStatusVariant(isActive);
  
  return (
    <Flex 
      align="center" 
      justify="center" 
      w={12} 
      h={12} 
      rounded="full"
      className={variant.container}
    >
      <Box w={6} h={6}>
        {icon}
      </Box>
    </Flex>
  );
};

export default StatusIcon;
