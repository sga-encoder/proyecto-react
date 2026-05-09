/* eslint-disable react-hooks/exhaustive-deps */
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSidebar } from "../../context/SidebarContext";
import { Link, useLocation, useNavigate } from "react-router";
import { ChevronDownIcon, HorizontaLDots } from "../../icons";
import { useKeyboard } from "../../hooks/useKeyboard";
import ShortcutHint from "../common/ShortcutHint";
import { SectionSideBarProps } from "../../models/Components/SideBar/Sidebar";
import Box from "../ui/layout/Box";
import Flex from "../ui/layout/Flex";
import Heading from "../ui/typography/Heading";
import Stack from "../ui/layout/Stack";
import Surface from "../ui/layout/Surface";
import { cn } from "../ui/utils/propMapper";
import { SIDEBAR_NAV_VARIANTS } from "../ui/utils/variants";

/**
 * SectionSideBar: Renderiza una sección de navegación en la barra lateral.
 * Refactorizado para utilizar el sistema Zero ClassName y variantes semánticas.
 */
const SectionSideBar: React.FC<SectionSideBarProps> = ({ items, title }) => {
  const { isExpanded, isHovered, isMobileOpen } = useSidebar();
  const location = useLocation();
  const [openSubmenuIndex, setOpenSubmenuIndex] = useState<number | null>(null);
  const [subMenuHeight, setSubMenuHeight] = useState<Record<string, number>>({});
  const subMenuRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Auto-abrir submenu cuando la ruta coincide
  useEffect(() => {
    let found = false;
    items.forEach((nav, index) => {
      if (nav.subItems) {
        nav.subItems.forEach((subItem) => {
          if (location.pathname === subItem.path) {
            setOpenSubmenuIndex(index);
            found = true;
          }
        });
      }
    });
    if (!found) {
      setOpenSubmenuIndex(null);
    }
  }, [location.pathname, items]);

  // Calcular altura del submenu
  useEffect(() => {
    if (openSubmenuIndex !== null) {
      const key = `submenu-${openSubmenuIndex}`;
      if (subMenuRefs.current[key]) {
        setSubMenuHeight((prev) => ({
          ...prev,
          [key]: subMenuRefs.current[key]?.scrollHeight || 0,
        }));
      }
    }
  }, [openSubmenuIndex]);

  const handleSubmenuToggle = useCallback((index: number) => {
    setOpenSubmenuIndex((prev) => (prev === index ? null : index));
  }, []);

  const navigate = useNavigate();
  const isActivated = isExpanded || isHovered || isMobileOpen;

  const { sidebarShortcuts, processedItems } = useMemo(() => {
    const sc: Record<string, any> = {};
    const keys = "1234567890abcdefghijklmnopqrstuvwxyz".split("");
    let keyIdx = 0;

    const newItems = items.map((nav, navIdx) => {
      const navWithKey = { ...nav };
      
      if (nav.subItems) {
        const currentKey = keys[keyIdx++];
        navWithKey._shortcutKey = currentKey;
        sc[`sidebar-nav-${navIdx}`] = {
           key: currentKey,
           mod: true,
           alt: true,
           scope: "sidebar" as const,
           description: `Expandir ${nav.name}`,
           handler: () => handleSubmenuToggle(navIdx)
        };
        
        navWithKey.subItems = nav.subItems.map((subItem, subIdx) => {
           const subKey = keys[keyIdx++];
           const subItemWithKey = { ...subItem };
           subItemWithKey._shortcutKey = subKey;
           sc[`sidebar-sub-${navIdx}-${subIdx}`] = {
             key: subKey,
             mod: true,
             alt: true,
             scope: "sidebar" as const,
             description: `Ir a ${subItem.name}`,
             handler: () => {
               setOpenSubmenuIndex(navIdx);
               navigate(subItem.path);
             }
           };
           return subItemWithKey;
        });
      } else if (nav.path) {
        const currentKey = keys[keyIdx++];
        navWithKey._shortcutKey = currentKey;
        sc[`sidebar-nav-${navIdx}`] = {
           key: currentKey,
           mod: true,
           alt: true,
           scope: "sidebar" as const,
           description: `Ir a ${nav.name}`,
           handler: () => navigate(nav.path!)
        };
      }
      return navWithKey;
    });

    return { sidebarShortcuts: sc, processedItems: newItems };
  }, [items, handleSubmenuToggle, navigate]);

  useKeyboard({
    activateScope: isActivated ? "sidebar" : undefined,
    shortcuts: sidebarShortcuts
  });

  const renderMenuItems = () => (
    <Stack as="ul" spacing={4}>
      {processedItems.map((nav, index) => (
        <Box as="li" key={nav.name}>
          {nav.subItems ? (
            <Flex
              as="button"
              onClick={() => handleSubmenuToggle(index)}
              cursor="pointer"
              align="center"
              w="full"
              lgJustify={!isExpanded && !isHovered ? "center" : "start"}
              className={cn(
                SIDEBAR_NAV_VARIANTS.item,
                openSubmenuIndex === index && SIDEBAR_NAV_VARIANTS.itemActive
              )}
            >
              <Box
                as="span"
                className={cn(
                  "w-5 h-5",
                  openSubmenuIndex === index ? "text-brand-500" : "text-gray-500"
                )}
              >
                {nav.icon}
              </Box>
              {(isExpanded || isHovered || isMobileOpen) && (
                <Flex variant="row-xs" className="ml-3">
                  {nav.name}
                  {nav._shortcutKey && (
                    <ShortcutHint shortcutKey={nav._shortcutKey} scope="sidebar" variant="inline" />
                  )}
                </Flex>
              )}
              {(isExpanded || isHovered || isMobileOpen) && (
                <Surface
                  as="span"
                  ml="auto"
                  w={5}
                  h={5}
                  transition="transform"
                  duration={200}
                  rotate={openSubmenuIndex === index ? 180 : 0}
                  color={openSubmenuIndex === index ? "brand" : undefined}
                >
                  <ChevronDownIcon />
                </Surface>
              )}
            </Flex>
          ) : (
            nav.path && (
              <Flex
                as={Link as any}
                to={nav.path}
                align="center"
                w="full"
                className={cn(
                  SIDEBAR_NAV_VARIANTS.item,
                  location.pathname === nav.path && SIDEBAR_NAV_VARIANTS.itemActive
                )}
              >
                <Box
                  as="span"
                  className={cn(
                    "w-5 h-5",
                    location.pathname === nav.path ? "text-brand-500" : "text-gray-500"
                  )}
                >
                  {nav.icon}
                </Box>
                {(isExpanded || isHovered || isMobileOpen) && (
                  <Flex variant="row-xs" className="ml-3">
                    {nav.name}
                    {nav._shortcutKey && (
                      <ShortcutHint shortcutKey={nav._shortcutKey} scope="sidebar" variant="inline" />
                    )}
                  </Flex>
                )}
              </Flex>
            )
          )}
          {nav.subItems && (isExpanded || isHovered || isMobileOpen) && (
            <Surface
              ref={(el: HTMLDivElement | null) => {
                subMenuRefs.current[`submenu-${index}`] = el;
              }}
              overflow="hidden"
              transition
              className="duration-300"
              style={{
                height:
                  openSubmenuIndex === index
                    ? `${subMenuHeight[`submenu-${index}`]}px`
                    : "0px",
              }}
            >
              <Stack as="ul" ml={9} mt={2} spacing={1}>
                {nav.subItems.map((subItem) => (
                  <Box as="li" key={subItem.name}>
                    <Flex
                      as={Link as any}
                      to={subItem.path}
                      align="center"
                      className={cn(
                        SIDEBAR_NAV_VARIANTS.subItem,
                        location.pathname === subItem.path ? "text-gray-900 dark:text-white" : "text-gray-500"
                      )}
                    >
                      <Flex variant="row-xs">
                        {subItem.name}
                        {subItem._shortcutKey && (
                          <ShortcutHint shortcutKey={subItem._shortcutKey} scope="sidebar" variant="inline" />
                        )}
                      </Flex>
                      <Flex align="center" gap={1} ml="auto">
                        {(subItem.new || subItem.pro) && (
                          <Box
                            as="span"
                            ml="auto"
                            px={2}
                            py={0.5}
                            rounded="full"
                            size="xs"
                            weight="medium"
                            bg={location.pathname === subItem.path ? "white" : "brand-500"}
                            textColor={location.pathname === subItem.path ? "brand-500" : "white"}
                          >
                            {subItem.new ? "new" : "pro"}
                          </Box>
                        )}
                      </Flex>
                    </Flex>
                  </Box>
                ))}
              </Stack>
            </Surface>
          )}
        </Box>
      ))}
    </Stack>
  );

  return (
    <Box>
      <Heading
        level={2}
        size="sm"
        weight="medium"
        transform="uppercase"
        mb={4}
        color="muted"
        leading="20px"
      >
        <Flex lgJustify={!isExpanded && !isHovered ? "center" : "start"}>
          {isExpanded || isHovered || isMobileOpen ? (
            title
          ) : (
            <Surface as="span" w={6} h={6}>
              <HorizontaLDots />
            </Surface>
          )}
        </Flex>
      </Heading>
      {renderMenuItems()}
    </Box>
  );
};

export default SectionSideBar;
