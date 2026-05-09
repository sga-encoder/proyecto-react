import React, { useCallback, useMemo } from "react";
import { Link } from "react-router";
import { useSidebar } from "../../context/SidebarContext";
import { useKeyboard } from "../../hooks/useKeyboard";
import IconButton from "../ui/button/IconButton";
import UserDropdown from "./UserDropdown";
import NotificationDropdown from "./NotificationDropdown";
import { ThemeToggleButton } from "../common/ThemeToggleButton";
import ShortcutHint from "../common/ShortcutHint";
import Flex from "../ui/layout/Flex";
import Surface from "../ui/layout/Surface";
import Box from "../ui/layout/Box";

/**
 * Header: Cabecera principal de la aplicación estandarizada.
 * Usa átomos UI para layout e integra la lógica del sidebar y el toggle de tema.
 */
const Header: React.FC = () => {
  const { isMobileOpen, toggleSidebar, toggleMobileSidebar } = useSidebar();

  const handleToggle = useCallback(() => {
    if (window.innerWidth >= 1024) {
      toggleSidebar();
    } else {
      toggleMobileSidebar();
    }
  }, [toggleSidebar, toggleMobileSidebar]);

  const headerShortcuts = useMemo(() => ({
    "toggle-sidebar": {
      key: "S",
      mod: true,
      alt: true,
      scope: "global" as const,
      description: "Abrir/Cerrar menú lateral",
      handler: handleToggle,
    },
  }), [handleToggle]);

  useKeyboard({
    shortcuts: headerShortcuts,
  });

  return (
    <Surface
      as="header"
      position="sticky"
      top={0}
      zIndex={99999}
      w="full"
      bg="white"
      darkBg="gray-900"
      borderBottom
    >
      <Flex direction="col" lgDirection="row" align="center" justify="between" fullWidth lgPx={6}>
        
        {/* Top bar: hamburger, logo */}
        <Surface
          borderBottom
          lgBorderBottom={0}
          w="full"
          lgW="auto"
          bg="transparent"
        >
          <Flex
            align="center"
            justify="between"
            lgJustify="normal"
            fullWidth
            px={3}
            py={3}
            smGap={4}
            gap={2}
            lgPx={0}
            lgPy={4}
          >
            {/* Toggle Button with Shortcut Hint */}
            <Box position="relative" display="flex" align="center" justify="center">
              <IconButton onClick={handleToggle} variant="ghost">
                {isMobileOpen ? (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M6.21967 7.28131C5.92678 6.98841 5.92678 6.51354 6.21967 6.22065C6.51256 5.92775 6.98744 5.92775 7.28033 6.22065L11.999 10.9393L16.7176 6.22078C17.0105 5.92789 17.4854 5.92788 17.7782 6.22078C18.0711 6.51367 18.0711 6.98855 17.7782 7.28144L13.0597 12L17.7782 16.7186C18.0711 17.0115 18.0711 17.4863 17.7782 17.7792C17.4854 18.0721 17.0105 18.0721 16.7176 17.7792L11.999 13.0607L7.28033 17.7794C6.98744 18.0722 6.51256 18.0722 6.21967 17.7794C5.92678 17.4865 5.92678 17.0116 6.21967 16.7187L10.9384 12L6.21967 7.28131Z" fill="currentColor" />
                  </svg>
                ) : (
                  <svg width="16" height="12" viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M0.583252 1C0.583252 0.585788 0.919038 0.25 1.33325 0.25H14.6666C15.0808 0.25 15.4166 0.585786 15.4166 1C15.4166 1.41421 15.0808 1.75 14.6666 1.75L1.33325 1.75C0.919038 1.75 0.583252 1.41422 0.583252 1ZM0.583252 11C0.583252 10.5858 0.919038 10.25 1.33325 10.25L14.6666 10.25C15.0808 10.25 15.4166 10.5858 15.4166 11C15.4166 11.4142 15.0808 11.75 14.6666 11.75L1.33325 11.75C0.919038 11.75 0.583252 11.4142 0.583252 11ZM1.33325 5.25C0.919038 5.25 0.583252 5.58579 0.583252 6C0.583252 6.41421 0.919038 6.75 1.33325 6.75L7.99992 6.75C8.41413 6.75 8.74992 6.41421 8.74992 6C8.74992 5.58579 8.41413 5.25 7.99992 5.25L1.33325 5.25Z" fill="currentColor" />
                  </svg>
                )}
              </IconButton>
              <ShortcutHint shortcutKey="S" scope="global" position="absolute" bottom={-5} />
            </Box>

            {/* Mobile: logo */}
            <Flex as={Link as any} to="/" align="center" lgDisplay="none">
              <Box darkHidden>
                <img src="./images/logo/logo.svg" alt="Logo" />
              </Box>
              <Box display="none" darkBlock>
                <img src="./images/logo/logo-dark.svg" alt="Logo" />
              </Box>
            </Flex>

          </Flex>
        </Surface>

        {/* Desktop actions: Theme, Notifications, User */}
        <Flex
          align="center"
          gap={4}
          px={5}
          py={4}
          lgPx={0}
          w="full"
          lgW="auto"
          justify="between"
          lgJustify="end"
        >
          <Flex align="center" gap={2} smGap={3}>
            <ThemeToggleButton />
            <NotificationDropdown />
          </Flex>
          <UserDropdown />
        </Flex>
      </Flex>
    </Surface>
  );
};

export default Header;
