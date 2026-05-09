import React from "react";
import { DropdownItem } from "./DropdownItem";
import { DropdownNavItemProps } from "../../../models/Components/ui/dropdown/DropdownNavItem";

/**
 * DropdownNavItem: Ítem de navegación dentro de un Dropdown.
 * Encapsula el patrón repetido de icono + label con hover estilizado.
 */
export const DropdownNavItem: React.FC<DropdownNavItemProps> = ({
  icon,
  label,
  to,
  onClick,
  tag = "a",
}) => {
  const itemClasses = "flex items-center gap-3 px-3 py-2 font-medium text-gray-700 rounded-lg group text-theme-sm hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300 w-full text-left";
  const iconClasses = "fill-gray-500 group-hover:fill-gray-700 dark:fill-gray-400 dark:group-hover:fill-gray-300";

  const content = (
    <>
      <span className={iconClasses}>{icon}</span>
      {label}
    </>
  );

  // Acción pura → botón nativo
  if (!to || tag === "button") {
    return (
      <button type="button" onClick={onClick} className={itemClasses}>
        {content}
      </button>
    );
  }

  // Navegación → DropdownItem con Link
  return (
    <DropdownItem
      onItemClick={onClick}
      tag="a"
      to={to}
      className={itemClasses}
    >
      <span className={iconClasses}>{icon}</span>
      {label}
    </DropdownItem>
  );
};

export default DropdownNavItem;
