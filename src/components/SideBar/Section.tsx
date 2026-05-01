/* eslint-disable react-hooks/exhaustive-deps */
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSidebar } from "../../context/SidebarContext";
import { Link, useLocation, useNavigate } from "react-router";
import { ChevronDownIcon, HorizontaLDots } from "../../icons";
import { useKeyboard } from "../../hooks/useKeybord";
import ShortcutHint from "../common/ShortcutHint";

type NavItem = {
  name: string;
  icon: React.ReactNode;
  path?: string;
  subItems?: { name: string; path: string; pro?: boolean; new?: boolean; _shortcutKey?: string }[];
  _shortcutKey?: string;
};

interface SectionSideBarProps {
  items: NavItem[];
  title: string;
}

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
        // Asignar al main item para abrir/cerrar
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
        
        // Asignar a los subitems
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
    <ul className="flex flex-col gap-4">
      {processedItems.map((nav, index) => (
        <li key={nav.name}>
          {nav.subItems ? (
            <button
              onClick={() => handleSubmenuToggle(index)}
              className={`menu-item group ${
                openSubmenuIndex === index
                  ? "menu-item-active"
                  : "menu-item-inactive"
              } cursor-pointer flex items-center w-full ${
                !isExpanded && !isHovered
                  ? "lg:justify-center"
                  : "lg:justify-start"
              }`}
            >
              <span
                className={`menu-item-icon-size ${
                  openSubmenuIndex === index
                    ? "menu-item-icon-active"
                    : "menu-item-icon-inactive"
                }`}
              >
                {nav.icon}
              </span>
              {(isExpanded || isHovered || isMobileOpen) && (
                <span className="menu-item-text flex items-center gap-2">
                  {nav.name}
                  {nav._shortcutKey && (
                    <ShortcutHint shortcutKey={nav._shortcutKey} scope="sidebar" className="!static !pl-1.5 !m-0" />
                  )}
                </span>
              )}
              {(isExpanded || isHovered || isMobileOpen) && (
                <ChevronDownIcon
                  className={`ml-auto w-5 h-5 transition-transform duration-200 ${
                    openSubmenuIndex === index
                      ? "rotate-180 text-brand-500"
                      : ""
                  }`}
                />
              )}
            </button>
          ) : (
            nav.path && (
              <Link
                to={nav.path}
                className={`menu-item group flex items-center w-full ${
                  location.pathname === nav.path ? "menu-item-active" : "menu-item-inactive"
                }`}
              >
                <span
                  className={`menu-item-icon-size ${
                    location.pathname === nav.path
                      ? "menu-item-icon-active"
                      : "menu-item-icon-inactive"
                  }`}
                >
                  {nav.icon}
                </span>
                {(isExpanded || isHovered || isMobileOpen) && (
                  <span className="menu-item-text flex items-center gap-2">
                    {nav.name}
                    {nav._shortcutKey && (
                      <ShortcutHint shortcutKey={nav._shortcutKey} scope="sidebar" className="!static !pl-1.5 !m-0" />
                    )}
                  </span>
                )}
              </Link>
            )
          )}
          {nav.subItems && (isExpanded || isHovered || isMobileOpen) && (
            <div
              ref={(el) => {
                subMenuRefs.current[`submenu-${index}`] = el;
              }}
              className="overflow-hidden transition-all duration-300"
              style={{
                height:
                  openSubmenuIndex === index
                    ? `${subMenuHeight[`submenu-${index}`]}px`
                    : "0px",
              }}
            >
              <ul className="mt-2 space-y-1 ml-9">
                {nav.subItems.map((subItem) => (
                  <li key={subItem.name}>
                    <Link
                      to={subItem.path}
                      className={`menu-dropdown-item flex items-center ${
                        location.pathname === subItem.path
                          ? "menu-dropdown-item-active"
                          : "menu-dropdown-item-inactive"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        {subItem.name}
                        {subItem._shortcutKey && (
                          <ShortcutHint shortcutKey={subItem._shortcutKey} scope="sidebar" className="!static !pl-1.5 !m-0" />
                        )}
                      </span>
                      <span className="flex items-center gap-1 ml-auto">
                        {subItem.new && (
                          <span
                            className={`ml-auto ${
                              location.pathname === subItem.path
                                ? "menu-dropdown-badge-active"
                                : "menu-dropdown-badge-inactive"
                            } menu-dropdown-badge`}
                          >
                            new
                          </span>
                        )}
                        {subItem.pro && (
                          <span
                            className={`ml-auto ${
                              location.pathname === subItem.path
                                ? "menu-dropdown-badge-active"
                                : "menu-dropdown-badge-inactive"
                            } menu-dropdown-badge`}
                          >
                            pro
                          </span>
                        )}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </li>
      ))}
    </ul>
  );

  return (
    <div>
      <h2
        className={`mb-4 text-xs uppercase flex leading-[20px] text-gray-400 ${
          !isExpanded && !isHovered ? "lg:justify-center" : "justify-start"
        }`}
      >
        {isExpanded || isHovered || isMobileOpen ? (
          title
        ) : (
          <HorizontaLDots className="size-6" />
        )}
      </h2>
      {renderMenuItems()}
    </div>
  );
};

export default SectionSideBar;
