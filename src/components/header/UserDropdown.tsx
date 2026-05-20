import { useState, useRef } from "react";
import { Dropdown } from "../ui/dropdown/Dropdown";
import DropdownNavItem from "../ui/dropdown/DropdownNavItem";
import { useNavigate } from "react-router";
import SecurityService from "../../services/securityService";
import { useAuth } from "../../hooks/useAuth";
import UserAvatar from "../common/UserAvatar";
import Box from "../ui/layout/Box";
import Stack from "../ui/layout/Stack";
import Text from "../ui/typography/Text";
import Divider from "../ui/layout/Divider";
import UserMenuTrigger from "../ui/button/UserMenuTrigger";
import { UserCircleIcon, LockIcon } from "../../icons";

/**
 * UserDropdown: Menú desplegable de usuario estandarizado.
 */
export default function UserDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const navigate = useNavigate();
  const { user } = useAuth();

  const toggleDropdown = () => setIsOpen(!isOpen);
  const closeDropdown = () => setIsOpen(false);
  const handleLogout = () => {
    SecurityService.logout();
    closeDropdown();
    navigate("/auth/signin");
  };

  const userCode = user?.code || "Usuario";
  const userEmail = user?.email || "email@example.com";

  return (
    <Box position="relative">
      <UserMenuTrigger
        label={userCode}
        ref={triggerRef}
        isOpen={isOpen}
        onClick={toggleDropdown}
        avatarComponent={<UserAvatar seed={user?.email || ""} />}
      />

      <Dropdown
        isOpen={isOpen}
        onClose={closeDropdown}
        triggerRef={triggerRef}
        right={0}
        mt="[17px]"
        w={260}
      >
        <Stack p={3} spacing={4}>
          {/* Info del usuario */}
          <Stack spacing={1}>
            <Text variant="muted" weight="medium">{userCode}</Text>
            <Text variant="small">{userEmail}</Text>
          </Stack>

          <Divider />

          {/* Menú de navegación */}
          <Stack as="ul" spacing={1}>
            <Box as="li">
              <DropdownNavItem icon={<UserCircleIcon />} label="Perfil" to={`/details/users/${user?.id}`} onClick={closeDropdown} />
            </Box>
          </Stack>

          <Divider />

          {/* Logout */}
          <DropdownNavItem icon={<LockIcon />} label="Cerrar sesión" tag="button" onClick={handleLogout} />
        </Stack>
      </Dropdown>
    </Box>
  );
}


