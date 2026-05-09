import React from "react";
import { Link } from "react-router";
import { BreadcrumbProps } from "../../models/Components/common/PageBreadCrumb";
import Heading from "../ui/typography/Heading";

/**
 * PageBreadcrumb: Navegación de migas de pan estandarizada.
 * Muestra el título de la página y el camino de navegación (Home > Título).
 */
import { BREADCRUMB_VARIANTS } from "../ui/utils/variants";

/**
 * PageBreadcrumb: Navegación de migas de pan estandarizada.
 * Muestra el título de la página y el camino de navegación (Home > Título).
 */
const PageBreadcrumb: React.FC<BreadcrumbProps> = ({ pageTitle }) => {
  return (
    <div className={BREADCRUMB_VARIANTS.wrapper}>
      <Heading level={2} size="xl" weight="semibold">
        {pageTitle}
      </Heading>
      
      <nav>
        <ol className={BREADCRUMB_VARIANTS.list}>
          <li>
            <Link to="/" className={BREADCRUMB_VARIANTS.link}>
              Home
              <svg
                width={BREADCRUMB_VARIANTS.separatorSize.width}
                height={BREADCRUMB_VARIANTS.separatorSize.height}
                viewBox="0 0 17 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6.0765 12.667L10.2432 8.50033L6.0765 4.33366"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </li>
          <li className={BREADCRUMB_VARIANTS.current}>
            {pageTitle}
          </li>
        </ol>
      </nav>
    </div>
  );
};

export default PageBreadcrumb;
