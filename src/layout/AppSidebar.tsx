import React from "react";
import { Link } from "react-router";
import { GridIcon } from "../icons";
import { useSidebar } from "../context/SidebarContext";
import SectionSideBar from "../components/SideBar/Section";
import { SIDEBAR_VARIANTS } from "../components/ui/utils/variants";
import Box from "../components/ui/layout/Box";
import Flex from "../components/ui/layout/Flex";

type NavItem = {
  name: string;
  icon: React.ReactNode;
  path?: string;
  subItems?: { name: string; path: string; pro?: boolean; new?: boolean }[];
};

const gestionItems: NavItem[] = [
  {
    icon: <GridIcon />,
    name: "Gestion",
    subItems: [
      { name: "Usuarios", path: "/management/users"},
      { name: "Matricular Estudiantes", path: "/management/registration-students"},
      { name: "Inscripciones", path: "/management/enrollments"},
      { name: "Asignación Docente", path: "/management/teacher-assignments"}
    ],
  },
  {
    icon: <GridIcon />,
    name: "Academico",
    subItems: [
      { name: "Carreras", path: "/academic/careers" },
      { name: "Semestres", path: "/academic/semesters" },
      { name: "Planes de Estudio", path: "/academic/study-plans" },
      { name: "Asignaturas", path: "/academic/subjects"},
      { name: "Grupos", path: "/academic/groups"}
    ],
  }
];

/**
 * AppSidebar: Layout principal de navegación lateral.
 * Refactorizado para utilizar el sistema Zero ClassName sin llamadas manuales a cn().
 */
const AppSidebar: React.FC = () => {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered } = useSidebar();

  const isFullWidth = isExpanded || isMobileOpen || isHovered;

  return (
    <Box
      as="aside"
      className={SIDEBAR_VARIANTS.root}
      w={isFullWidth ? 290 : 90}
      translateX={isMobileOpen ? 0 : "-full"}
      lgTranslateX={0}
      onMouseEnter={() => !isExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Flex 
        className={SIDEBAR_VARIANTS.logoArea}
        justify="start"
        lgJustify={!isFullWidth ? "center" : "start"}
      >
        <Link to="/">
          {isFullWidth ? (
            <>
              <img
                className="dark:hidden"
                src="/images/logo/logo.svg"
                alt="Logo"
                width={150}
                height={40}
              />
              <img
                className="hidden dark:block"
                src="/images/logo/logo-dark.svg"
                alt="Logo"
                width={150}
                height={40}
              />
            </>
          ) : (
            <img
              src="/images/logo/logo-icon.svg"
              alt="Logo"
              width={32}
              height={32}
            />
          )}
        </Link>
      </Flex>
      
      <Box className={SIDEBAR_VARIANTS.nav}>
        <Box as="nav" mb={6}>
          <Flex direction="col" gap={4}>
            <SectionSideBar items={gestionItems} title="Menu" />
          </Flex>
        </Box>
      </Box>
    </Box>
  );
};

export default AppSidebar;
