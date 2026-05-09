import React, { useRef, useEffect } from "react";
import Surface from "../layout/Surface";
import { getLayoutClasses, getVisualClasses, extractDOMProps, cn } from "../utils/propMapper";
import { DropdownProps } from "../../../models/Components/ui/dropdown/Dropdown";

/**
 * Dropdown: Base component for menus.
 * Uses Surface for visual structure and supports Zero ClassName props.
 */
export const Dropdown: React.FC<DropdownProps> = (props) => {
  const {
    isOpen,
    onClose,
    triggerRef,
    children,
    className = "",
    ...rest
  } = props;

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      // Ignoramos si el click es dentro del dropdown
      if (dropdownRef.current && dropdownRef.current.contains(event.target as Node)) {
        return;
      }
      
      // Ignoramos si el click es en el trigger (para dejar que el trigger maneje el toggle)
      if (triggerRef?.current && triggerRef.current.contains(event.target as Node)) {
        return;
      }

      onClose();
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const finalClasses = cn(
    "absolute right-0 mt-2",
    getLayoutClasses(props),
    getVisualClasses(props),
    className
  );

  return (
    <Surface
      ref={dropdownRef}
      id="dropdown-container"
      rounded="xl"
      border
      bg="white"
      darkBg="gray-900"
      shadow="lg"
      zIndex={40}
      className={finalClasses}
      {...extractDOMProps(rest)}
    >
      {children}
    </Surface>
  );
};

export default Dropdown;
