import React, { useMemo, useId } from "react";
import Box from "../ui/layout/Box";
import Flex from "../ui/layout/Flex";
import Stack from "../ui/layout/Stack";
import Heading from "../ui/typography/Heading";
import Text from "../ui/typography/Text";
import Divider from "../ui/layout/Divider";
import ActionButton from "./ActionButton";
import { Icon } from "../ui/Icon";
import { BoltIcon, AngleLeftIcon, AngleRightIcon } from "../../icons";
import ShapeAvatar from "./ShapeAvatar";
import UserAvatar from "./UserAvatar";
import { useKeyboard } from "../../hooks/useKeyboard";

import { SelectedRowHeaderProps } from "../../models/Components/common/SelectedRowHeader";

export const SelectedRowHeader: React.FC<SelectedRowHeaderProps> = ({
  title,
  subtitle,
  avatar,
  userAvatar,
  details,
  customChildren,
  actions,
  onClear,
  clearText = "Cambiar",
  navigation,
  clearOnEscape = false,
}) => {
  const instanceId = useId();

  // ── Keyboard shortcuts ──────────────────────────────────────────────────────
  const headerShortcuts = useMemo(() => {
    const sc: Record<string, any> = {};

    if (navigation) {
      sc[`selected-header-prev-${instanceId}`] = {
        key: "ArrowLeft",
        scope: "global",
        description: `Anterior: ${title}`,
        handler: () => { if (navigation.hasPrev) navigation.onPrev(); },
      };
      sc[`selected-header-next-${instanceId}`] = {
        key: "ArrowRight",
        scope: "global",
        description: `Siguiente: ${title}`,
        handler: () => { if (navigation.hasNext) navigation.onNext(); },
      };
    }

    if (clearOnEscape) {
      sc[`selected-header-escape-${instanceId}`] = {
        key: "Escape",
        scope: "global",
        description: `Cambiar selección`,
        handler: onClear,
      };
    }

    return sc;
  }, [navigation, clearOnEscape, onClear, title, instanceId]);

  useKeyboard({ shortcuts: headerShortcuts });
  // ────────────────────────────────────────────────────────────────────────────

  return (
    <Box px={6} py={5} fullWidth>
      <Flex justify="between" align="center" gap={8} className="flex-wrap">

        {/* Title and Avatar */}
        <Flex align="center" gap={4} className="flex-shrink-0">
          {avatar && (
            <Box className="w-14 h-14 flex-shrink-0 overflow-hidden rounded-xl">
              <ShapeAvatar seed={avatar.seed} mode={avatar.mode as any ?? "subject"} size={56} w="full" h="full" />
            </Box>
          )}
          {userAvatar && (
            <UserAvatar seed={userAvatar.email} size={userAvatar.size ?? 14} />
          )}
          <Stack spacing={0}>
            <Heading level={3}>{title}</Heading>
            {subtitle && <Text color="gray-500" size="sm">{subtitle}</Text>}
          </Stack>
        </Flex>

        {/* Details Blocks */}
        {details && details.length > 0 && (
          <Flex gap={8} align="center" flex={1} justify="center" className="flex-wrap">
            {details.map((detail, idx) => (
              <React.Fragment key={idx}>
                <Stack spacing={0} className="items-center sm:items-start">
                  <Text color="gray-400" size="xs" className="uppercase tracking-wider">{detail.label}</Text>
                  {typeof detail.value === "string" ? (
                    <Text
                      size="sm"
                      weight="bold"
                      className={detail.color ? `text-${detail.color}-600 dark:text-${detail.color}-400` : "text-gray-800 dark:text-gray-200"}
                    >
                      {detail.value}
                    </Text>
                  ) : (
                    detail.value
                  )}
                </Stack>
                {idx < details.length - 1 && (
                  <Box className="hidden sm:block">
                    <Divider orientation="vertical" h={8} />
                  </Box>
                )}
              </React.Fragment>
            ))}
          </Flex>
        )}

        {/* Actions & Navigation */}
        <Flex gap={4} align="center" className="w-full sm:w-auto justify-center sm:justify-end mt-4 sm:mt-0">
          {customChildren}
          {actions}

          <Flex gap={2} align="center">
            {navigation && (
              <ActionButton
                action={{
                  name: "Anterior",
                  variant: "outline",
                  icon: <Icon icon={AngleLeftIcon} size={4} />,
                  onAction: navigation.onPrev,
                  disabled: !navigation.hasPrev,
                  shortcut: navigation.prevShortcut || "ArrowLeft",
                }}
                context={{}}
              />
            )}
            <ActionButton
              action={{
                name: clearText,
                variant: "primary",
                icon: <Icon icon={BoltIcon} size={4} />,
                onAction: onClear,
                shortcut: clearOnEscape ? "Escape" : undefined,
              }}
              context={{}}
            />
            {navigation && (
              <ActionButton
                action={{
                  name: "Siguiente",
                  variant: "outline",
                  icon: <Icon icon={AngleRightIcon} size={4} />,
                  onAction: navigation.onNext,
                  disabled: !navigation.hasNext,
                  shortcut: navigation.nextShortcut || "ArrowRight",
                }}
                context={{}}
              />
            )}
          </Flex>
        </Flex>

      </Flex>
    </Box>
  );
};
