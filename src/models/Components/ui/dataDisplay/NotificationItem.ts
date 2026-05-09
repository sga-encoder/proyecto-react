import { AvatarStatus } from "./UserAvatar";

export interface NotificationItemProps {
  seed: string;
  status: AvatarStatus;
  name: string;
  message: string;
  target: string;
  category: string;
  time: string;
  onClick?: () => void;
  to?: string;
}
