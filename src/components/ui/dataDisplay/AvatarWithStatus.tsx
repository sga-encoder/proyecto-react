import React from "react";
import CommonUserAvatar from "../../common/UserAvatar";
import { AvatarWithStatusProps } from "../../../models/Components/ui/dataDisplay/AvatarWithStatus";
import { AVATAR_STATUS_VARIANTS, AvatarStatus } from "../utils/variants";

/**
 * AvatarWithStatus: Avatar de usuario con un indicador de estado (online, busy, offline).
 */
export const AvatarWithStatus: React.FC<AvatarWithStatusProps> = ({
  seed,
  status = "none",
}) => (
  <span className={AVATAR_STATUS_VARIANTS.wrapper}>
    <CommonUserAvatar seed={seed} size={40} />
    {status !== "none" && (
      <span
        className={`${AVATAR_STATUS_VARIANTS.dot} ${AVATAR_STATUS_VARIANTS[status as AvatarStatus]}`}
      />
    )}
  </span>
);

export default AvatarWithStatus;
