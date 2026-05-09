export type AvatarStatus = "online" | "offline" | "busy" | "none";
export type AvatarSize = "xs" | "sm" | "md" | "lg";

export interface UserAvatarProps {
  src: string;
  alt?: string;
  size?: AvatarSize;
  status?: AvatarStatus;
}
