import React from "react";
import { SegmentedControlProps } from "../../../models/Components/ui/dataEntry/SegmentedControl";
import Flex from "../layout/Flex";
import Surface from "../layout/Surface";
import ShortcutHint from "../../common/ShortcutHint";
import { cn } from "../utils/propMapper";

/**
 * SegmentedControl: Componente para cambiar entre un número limitado de opciones.
 * Abstrae los estilos del control de pestañas estilo píldora/botón.
 */
export const SegmentedControl: React.FC<SegmentedControlProps> = ({
  options,
  value,
  onChange,
}) => {
  return (
    <Surface as={Flex} gap={2} p={1} bg="gray-100" darkBg="white/[0.05]" rounded="xl">
      {options.map((option) => {
        const isActive = value === option.value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={cn(
              "flex-1 flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium transition-all rounded-lg",
              isActive
                ? "bg-white text-brand-500 shadow-sm dark:bg-gray-800 dark:text-brand-400 border border-brand-100 dark:border-brand-500/20"
                : "text-gray-500 hover:text-gray-700 hover:bg-white/50 dark:text-gray-400 dark:hover:text-gray-300"
            )}
          >
            {option.label}
            {option.shortcutKey && (
              <ShortcutHint shortcutKey={option.shortcutKey} scope="form" variant="inline" />
            )}
          </button>
        );
      })}
    </Surface>
  );
};

export default SegmentedControl;
