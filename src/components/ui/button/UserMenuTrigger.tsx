import React from "react";
import { UserMenuTriggerProps } from "../../../models/Components/ui/button/UserMenuTrigger";
import Text from "../typography/Text";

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
 * Muestra el avatar circular, el nombre y el chevron de estado.
 */
export const UserMenuTrigger = React.forwardRef<HTMLButtonElement, UserMenuTriggerProps>(({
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
      className="dropdown-toggle flex items-center gap-3 text-gray-700 dark:text-gray-400"
    >
      <span className="overflow-hidden rounded-full h-11 w-11 flex-shrink-0">
        {avatarComponent}
      </span>
      <Text variant="muted" weight="medium">{label}</Text>
      <ChevronDown open={isOpen} />
    </button>
  );
});

export default UserMenuTrigger;
