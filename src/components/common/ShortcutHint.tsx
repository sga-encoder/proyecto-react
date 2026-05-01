import React from "react";
import { useKeyboardContext } from "../../context/KeyboardContext";

interface ShortcutHintProps {
  shortcutKey: string;
  scope?: "global" | "table" | "form" | "modal" | "sidebar";
  className?: string;
}

const ShortcutHint: React.FC<ShortcutHintProps> = ({
  shortcutKey,
  scope,
  className = "",
}) => {
  const { activeScope, isShortcutMode } = useKeyboardContext();

  // Los badges solo aparecen si el modo atajo está activado (Modifier keys pressed)
  if (!isShortcutMode) {
    return null;
  }

  const isScopeActive = !scope || scope === "global" || scope === activeScope;

  // Si el scope no está activo, lo mostramos un poco "apagado".
  const opacityModifier = isScopeActive ? "opacity-100" : "opacity-40";

  return (
    <span
      className={`absolute pl-6 z-10 inline-flex items-center justify-center rounded bg-gray-800 px-1.5 py-0.5 text-[10px] font-bold text-white shadow-sm ring-1 ring-white/20 dark:bg-gray-700 dark:text-gray-100 min-w-[20px] transition-opacity ${opacityModifier} ${className}`}
      aria-hidden="true"
    >
      {shortcutKey.toUpperCase()}
    </span>
  );
};

export default ShortcutHint;
