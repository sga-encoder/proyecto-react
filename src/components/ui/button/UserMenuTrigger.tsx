import { forwardRef } from "react";
import { UserMenuTriggerProps } from "../../../models/Components/ui/button/UserMenuTrigger";
import Text from "../typography/Text";
import { MENU_TRIGGER_VARIANTS } from "../utils/variants";

const ChevronDown = ({ open }: { open: boolean }) => (
  <svg
    className={`stroke-gray-500 dark:stroke-gray-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
    width="18"
    height="20"
    viewBox="0 0 18 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M4.3125 8.65625L9 13.3437L13.6875 8.65625"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * UserMenuTrigger: Botón de activación del menú de usuario.
 * Utiliza MENU_TRIGGER_VARIANTS para centralizar estilos.
 */
export const UserMenuTrigger = forwardRef<HTMLButtonElement, UserMenuTriggerProps>(({
  label,
  isOpen,
  onClick,
  avatarComponent,
}, ref) => {
  return (
    <button
      type="button"
      ref={ref}
      onClick={onClick}
      className={MENU_TRIGGER_VARIANTS.button}
    >
      <span className={MENU_TRIGGER_VARIANTS.avatarWrapper}>
        {avatarComponent}
      </span>
      <Text variant="muted" weight="medium">{label}</Text>
      <ChevronDown open={isOpen} />
    </button>
  );
});

UserMenuTrigger.displayName = "UserMenuTrigger";

export default UserMenuTrigger;
