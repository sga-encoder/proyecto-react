import React from "react";
import { UserAvatarProps } from "../../../models/Components/ui/dataDisplay/UserAvatar";

/**
 * UserAvatar: Muestra un avatar de usuario circular con un indicador de estado opcional.
 */
export const UserAvatar: React.FC<UserAvatarProps> = ({
  src,
  alt = "User",
  size = "md",
  status = "none",
}) => {
  const sizeClasses = {
    xs: "w-6 h-6 max-w-6",
    sm: "w-8 h-8 max-w-8",
    md: "w-10 h-10 max-w-10",
    lg: "w-12 h-12 max-w-12",
  }[size];

  const statusClasses = {
    online: "bg-success-500",
    offline: "bg-gray-400",
    busy: "bg-error-500",
    none: "hidden",
  }[status];

  return (
    <span className={`relative block w-full rounded-full z-1 ${sizeClasses}`}>
      <img
        src={src}
        alt={alt}
        className="w-full overflow-hidden rounded-full"
      />
      {status !== "none" && (
        <span className={`absolute bottom-0 right-0 z-10 h-2.5 w-full max-w-2.5 rounded-full border-[1.5px] border-white dark:border-gray-900 ${statusClasses}`} />
      )}
    </span>
  );
};

export default UserAvatar;
