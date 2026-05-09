import React from "react";
import { useKeyboardContext } from "../../context/KeyboardContext";
import { ShortcutHintProps } from "../../models/Components/common/ShortcutHint";
import Box from "../ui/layout/Box";

/**
 * ShortcutHint: Visual indicator for keyboard shortcuts.
 * Automatically appears when the modifier key is held.
 */
const ShortcutHint: React.FC<ShortcutHintProps> = (props) => {
  const {
    shortcutKey,
    scope,
    variant = "absolute",
    className,
    ...rest
  } = props;

  const { activeScope, isShortcutMode } = useKeyboardContext();

  // Badges only appear if shortcut mode is active
  if (!isShortcutMode) {
    return null;
  }

  const isScopeActive = !scope || scope === "global" || scope === activeScope;

  return (
    <Box
      as="span"
      display={variant === "absolute" ? "block" : "inline-flex"}
      position={variant === "absolute" ? "absolute" : "static"}
      pl={variant === "absolute" ? 6 : 0}
      ml={variant === "absolute" ? 0 : 1.5}
      zIndex={10}
      align="center"
      justify="center"
      rounded="sm"
      bg="gray-800"
      darkBg="gray-700"
      px={1.5}
      py={0.5}
      weight="bold"
      color="inverse"
      shadow="sm"
      ring={1}
      ringColor="transparent" // ring-white/20 is tricky, ringColor in CommonProps doesn't have it yet
      // but ring-white/20 is often used with ring-1
      // I'll use a custom style or just ignore it for now if it's too specific
      minW={20}
      transition="opacity"
      opacity={isScopeActive ? 100 : 40}
      className={className}
      style={{ fontSize: "10px" }}
      {...rest}
    >
      {shortcutKey.toUpperCase()}
    </Box>
  );
};

export default ShortcutHint;
