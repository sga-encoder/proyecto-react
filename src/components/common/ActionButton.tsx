import { useState, useRef } from "react";
import Button from "../ui/button/Button";
import { Dropdown } from "../ui/dropdown/Dropdown";
import { DropdownItem } from "../ui/dropdown/DropdownItem";
import { ChevronDownIcon } from "../../icons";
import ShortcutHint from "./ShortcutHint";
import Icon from "../ui/Icon";
import { ActionButtonProps, ActionConfig } from "../../models/Components/common/ActionButton";
import Box from "../ui/layout/Box";
import Flex from "../ui/layout/Flex";

/**
 * A unified ActionButton component that supports:
 * - Dynamic names based on context
 * - Single actions or nested dropdown actions
 * - Keyboard shortcuts with visual hints
 * - Disabled states (boolean or function)
 * - Custom variants and sizes
 */
const ActionButton = <T,>(props: ActionButtonProps<T>) => {
  const {
    action,
    context,
    shortcutKey,
    isSelected = true,
    id,
    onActionExecuted,
    shortcutScope = "global",
    className,
    variant,
    size,
    ...rest
  } = props;

  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const actionName = typeof action.name === "function" ? action.name(context) : action.name;
  const isDisabled = typeof action.disabled === "function" ? action.disabled(context) : action.disabled;
  const finalShortcut = shortcutKey || action.shortcut;

  // Combine props and action config
  const finalVariant = variant || action.variant || (action.actions?.length ? "outline" : "primary");
  const finalSize = size || action.size || "sm";

  const handleAction = (activeAction: ActionConfig<T>) => {
    if (activeAction.onAction) {
      activeAction.onAction(context);
    }
    if (onActionExecuted) {
      onActionExecuted();
    }
    setIsOpen(false);
  };

  const hasSubActions = action.actions && action.actions.length > 0;

  // Common shortcut hint logic
  const renderShortcutHint = (key?: string, isSubAction = false) => {
    if (!isSelected || !key) return null;

    // Table scope usually needs absolute positioning to look good in rows
    const isTableScope = shortcutScope === "table" && !isSubAction;

    return (
      <ShortcutHint
        shortcutKey={key}
        scope={shortcutScope}
        variant={isTableScope ? "absolute" : "inline"}
        top={isTableScope ? -3 : undefined}
        right={isTableScope ? -2 : undefined}
        pl={isTableScope ? 6 : 0}
        ml={isTableScope ? 0 : 1.5}
      />
    );
  };

  const commonWrapperProps = {
    position: "relative" as const,
    display: "inline-block" as const,
    mt: 2,
    smMt: 0,
    ...rest
  };
 
  const interactiveAndTypographyProps = {
    textColor: props.textColor,
    darkColor: props.darkColor,
    hoverColor: props.hoverColor,
    hoverBg: props.hoverBg,
    hoverBorder: props.hoverBorder,
    hoverShadow: props.hoverShadow,
    hoverScale: props.hoverScale,
    hoverUnderline: props.hoverUnderline,
    darkHoverBg: props.darkHoverBg,
    darkHoverColor: props.darkHoverColor,
    focusBg: props.focusBg,
    focusColor: props.focusColor,
    focusBorderColor: props.focusBorderColor,
    activeBg: props.activeBg,
    activeScale: props.activeScale,
    leading: props.leading,
    tracking: props.tracking,
    transform: props.transform,
    decoration: props.decoration,
    textAlign: props.textAlign,
    italic: props.italic,
    noWrap: props.noWrap,
    mono: props.mono,
  };

  if (hasSubActions) {
    return (
      <Box {...commonWrapperProps}>
        <Button
          ref={triggerRef}
          id={id || action.id}
          onClick={() => !isDisabled && setIsOpen(!isOpen)}
          variant={finalVariant as any}
          size={finalSize as any}
          disabled={isDisabled}
          bg={isOpen ? "gray-100" : undefined}
          darkBg={isOpen ? "white/[0.05]" : undefined}
          className={className}
          startIcon={action.icon}
          {...interactiveAndTypographyProps}
          endIcon={
            <Box rotate={isOpen ? 180 : 0} transition="transform">
              <Icon icon={ChevronDownIcon} size={4} />
            </Box>
          }
        >
          {renderShortcutHint(finalShortcut)}
          {!action.iconOnly && actionName}
        </Button>
        <Dropdown isOpen={isOpen} onClose={() => setIsOpen(false)} triggerRef={triggerRef} w={48} zIndex={50}>
          {action.actions!.map((subAction, idx) => {
            const subActionName = typeof subAction.name === "function" ? subAction.name(context) : subAction.name;
            const subActionDisabled = typeof subAction.disabled === "function" ? subAction.disabled(context) : subAction.disabled;
            const subKey = subAction.shortcut || (typeof subActionName === "string" ? subActionName.charAt(0).toLowerCase() : String(idx));

            return (
              <DropdownItem
                key={idx}
                disabled={subActionDisabled}
                onClick={() => handleAction(subAction)}
              >
                <Flex align="center" gap={2} position="relative" w="full" justify="between">
                  <Flex align="center" gap={2}>
                    {subAction.icon}
                    <span>{subActionName}</span>
                  </Flex>
                  {renderShortcutHint(String(subKey), true)}
                </Flex>
              </DropdownItem>
            );
          })}
        </Dropdown>
      </Box>
    );
  }

  return (
    <Box {...commonWrapperProps}>
      <Button
        id={id || action.id}
        onClick={() => handleAction(action)}
        variant={finalVariant as any}
        size={finalSize as any}
        disabled={isDisabled}
        className={className}
        startIcon={action.icon}
        {...interactiveAndTypographyProps}
      >
        {!action.iconOnly && actionName}
        {renderShortcutHint(finalShortcut)}
      </Button>
    </Box>
  );
};

export default ActionButton;
