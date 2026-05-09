import React from "react";
import CommonUserAvatar from "../../common/UserAvatar";

import { AvatarWithStatusProps } from "../../../models/Components/ui/dataDisplay/AvatarWithStatus";

/**
 * AvatarWithStatus: Envuelve el avatar generado de la app con un indicador de estado.
 */
export const AvatarWithStatus: React.FC<AvatarWithStatusProps> = ({
  seed,
  status = "none",
}) => {
  const statusClasses = {
    online: "bg-success-500",
    offline: "bg-gray-400",
    busy: "bg-error-500",
    none: "hidden",
  }[status];

  return (
    <span className="relative block w-10 h-10 max-w-10 rounded-full z-1">
      <CommonUserAvatar seed={seed} size={40} />
      {status !== "none" && (
        <span className={`absolute bottom-0 right-0 z-10 h-2.5 w-2.5 rounded-full border-[1.5px] border-white dark:border-gray-900 ${statusClasses}`} />
      )}
    </span>
  );
};

export default AvatarWithStatus;
