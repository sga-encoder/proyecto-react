import React from "react";
import { DropdownItem } from "./DropdownItem";
import { DropdownNavItemProps } from "../../../models/Components/ui/dropdown/DropdownNavItem";
import { DROPDOWN_ITEM_VARIANTS } from "../utils/variants";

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
  const itemClasses = DROPDOWN_ITEM_VARIANTS.nav;
  const iconClasses = "fill-current";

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
