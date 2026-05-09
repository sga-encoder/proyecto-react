export type NotificationBadgeColor = "orange" | "brand" | "error";

export interface NotificationBellProps {
  onClick?: () => void;
  notifying?: boolean;
  badgeColor?: NotificationBadgeColor;
  children: React.ReactNode;
}
