import type React from "react";
import { Link } from "react-router";
import { DropdownItemProps } from "../../../models/Components/ui/dropdown/DropdownItem";
import { DROPDOWN_ITEM_VARIANTS } from "../utils/variants";
import { cn } from "../utils/propMapper";

/**
 * DropdownItem: Elemento individual de un menú desplegable.
 * Utiliza DROPDOWN_ITEM_VARIANTS para centralizar estilos.
 */
export const DropdownItem: React.FC<DropdownItemProps> = ({
  tag = "button",
  to,
  onClick,
  onItemClick,
  className = "",
  disabled = false,
  children,
}) => {
  const combinedClasses = cn(
    DROPDOWN_ITEM_VARIANTS.base,
    disabled && DROPDOWN_ITEM_VARIANTS.disabled,
    className
  );

  const handleClick = (event: React.MouseEvent) => {
    if (disabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    if (tag === "button") {
      event.preventDefault();
    }
    if (onClick) onClick();
    if (onItemClick) onItemClick();
  };

  if (tag === "a" && to && !disabled) {
    return (
      <Link to={to} className={combinedClasses} onClick={handleClick}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={handleClick} className={combinedClasses} disabled={disabled}>
      {children}
    </button>
  );
};
