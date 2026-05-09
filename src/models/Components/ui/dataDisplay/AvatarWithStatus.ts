export type AvatarStatus = "online" | "offline" | "busy" | "none";

export interface AvatarWithStatusProps {
  seed: string;
  status?: AvatarStatus;
}
