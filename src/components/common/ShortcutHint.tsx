import React from "react";
import { useKeyboardContext } from "../../context/KeyboardContext";
import { ShortcutHintProps } from "../../models/Components/common/ShortcutHint";
import Box from "../ui/layout/Box";

import { SHORTCUT_HINT_VARIANTS } from "../ui/utils/variants";
import { cn } from "../ui/utils/propMapper";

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
      zIndex={10}
      className={cn(
        SHORTCUT_HINT_VARIANTS.base,
        variant === "absolute" ? SHORTCUT_HINT_VARIANTS.absolute : SHORTCUT_HINT_VARIANTS.inline,
        isScopeActive ? SHORTCUT_HINT_VARIANTS.active : SHORTCUT_HINT_VARIANTS.inactive,
        className
      )}
      style={{ fontSize: "10px" }}
      {...rest}
    >
      {shortcutKey.toUpperCase()}
    </Box>
  );
};

export default ShortcutHint;
