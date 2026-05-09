import React from "react";
import { DropdownItem } from "../dropdown/DropdownItem";
import { NotificationItemProps } from "../../../models/Components/ui/dataDisplay/NotificationItem";
import AvatarWithStatus from "./AvatarWithStatus";
import Flex from "../layout/Flex";
import Text from "../typography/Text";

/**
 * NotificationItem: Fila de notificación con avatar, descripción y metadata de tiempo.
 */
export const NotificationItem: React.FC<NotificationItemProps> = ({
  seed,
  status,
  name,
  message,
  target,
  category,
  time,
  onClick,
  to,
}) => {
  return (
    <DropdownItem
      onItemClick={onClick}
      to={to}
      className="flex gap-3 rounded-lg border-b border-gray-100 px-4.5 py-3 hover:bg-gray-100 dark:border-gray-800 dark:hover:bg-white/5"
    >
      <AvatarWithStatus seed={seed} status={status} />

      <span className="block">
        {/* Message */}
        <span className="mb-1.5 block text-theme-sm text-gray-500 dark:text-gray-400 space-x-1">
          <Text variant="strong" weight="medium">{name}</Text>
          <span>{message}</span>
          <Text variant="strong" weight="medium">{target}</Text>
        </span>

        {/* Metadata */}
        <Flex align="center" gap={2} className="text-gray-500 text-theme-xs dark:text-gray-400">
          <span>{category}</span>
          <span className="w-1 h-1 bg-gray-400 rounded-full" />
          <span>{time}</span>
        </Flex>
      </span>
    </DropdownItem>
  );
};

export default NotificationItem;
