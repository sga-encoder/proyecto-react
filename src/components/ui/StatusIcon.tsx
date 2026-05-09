import React from "react";
import Box from "../ui/layout/Box";
import Flex from "../ui/layout/Flex";

interface StatusIconProps {
  isActive?: boolean;
  icon: React.ReactNode;
}

/**
 * StatusIcon: Centralized component for status indicators with icons.
 * Encapsulates the visual logic for active/inactive states in modals and lists.
 */
const StatusIcon: React.FC<StatusIconProps> = ({ isActive, icon }) => {
  // If active, it's usually showing a warning/danger color because the action is "deactivate"
  // If inactive, it's showing a warning/primary color because the action is "activate"
  // Based on user's pattern: Active -> Error (Red), Inactive -> Warning (Orange/Yellow)
  
  return (
    <Flex 
      align="center" 
      justify="center" 
      w={12} 
      h={12} 
      rounded="full"
      bg={isActive ? "error-50" : "warning-50"}
      color={isActive ? "error-600" : "warning-600"}
      darkBg="white/[0.05]"
    >
      <Box w={6} h={6}>
        {icon}
      </Box>
    </Flex>
  );
};

export default StatusIcon;
