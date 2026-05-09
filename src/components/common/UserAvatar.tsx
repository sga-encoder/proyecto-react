import { useMemo } from "react";
import { createAvatar } from "@dicebear/core";
import { dylan } from "@dicebear/collection";
import { UserAvatarProps } from "../../models/Components/common/UserAvatar";
import Box from "../ui/layout/Box";


export default function UserAvatar(props: UserAvatarProps) {
  const { seed, size = 128, className, ...rest } = props;

  const avatar = useMemo(() => {
    return createAvatar(dylan, {
      seed,
      size,
    }).toDataUri();
  }, [seed, size]);

  return (
    <Box 
      as="img"
      src={avatar} 
      alt="avatar" 
      objectFit="cover"
      w={props.w || "full"}
      h={props.h || "full"}
      className={className}
      {...rest}
    />
  );
}
