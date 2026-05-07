import { Link } from "react-router";

// Assume these icons are imported from an icon library
import {
  GridIcon,
} from "../icons";
import { useSidebar } from "../context/SidebarContext";
import SectionSideBar from "../components/SideBar/Section";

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
    subItems: [{ name: "Usuarios", path: "/management/users", pro: false }],
  },
   {
    icon: <GridIcon />,
    name: "Academico",
    subItems: [
      { name: "Carreras", path: "/academic/careers" },
      { name: "Semestres", path: "/academic/semesters" },
      { name: "Planes de Estudio", path: "/academic/study-plans" },
      { name: "Asignaturas", path: "/academic/subjects"},
    ],
  }
];

const AppSidebar: React.FC = () => {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered } = useSidebar();

  return (
    <aside
      className={`fixed mt-16 flex flex-col lg:mt-0 top-0 px-5 left-0 bg-white dark:bg-gray-900 dark:border-gray-800 text-gray-900 h-screen transition-all duration-300 ease-in-out z-50 border-r border-gray-200 
        ${
          isExpanded || isMobileOpen
            ? "w-[290px]"
            : isHovered
            ? "w-[290px]"
            : "w-[90px]"
        }
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      onMouseEnter={() => !isExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`py-8 flex ${
          !isExpanded && !isHovered ? "lg:justify-center" : "justify-start"
        }`}
      >
        <Link to="/">
          {isExpanded || isHovered || isMobileOpen ? (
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
      </div>
      <div className="flex flex-col overflow-y-auto duration-300 ease-linear no-scrollbar">
        <nav className="mb-6">
          <div className="flex flex-col gap-4">
            <SectionSideBar items={gestionItems} title="Menu" />
          </div>
        </nav>
      </div>
    </aside>
  );
};

export default AppSidebar;
