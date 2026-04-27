import { useMemo } from "react";
import { createAvatar } from "@dicebear/core";
import { dylan } from "@dicebear/collection";

interface UserAvatarProps {
  seed: string;
  size?: number;
  className?: string;
}

export default function UserAvatar({ seed, size = 128, className }: UserAvatarProps) {
  const avatar = useMemo(() => {
    return createAvatar(dylan, {
      seed,
      size,
    }).toDataUri();
  }, [seed, size]);

  return (
    <img 
      src={avatar} 
      alt="avatar" 
      className={`object-cover ${className || "w-full h-full"}`}
    />
  );
}
