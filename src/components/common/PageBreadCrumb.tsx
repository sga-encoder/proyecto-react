import React from "react";
import { Link } from "react-router";
import { BreadcrumbProps } from "../../models/Components/common/PageBreadCrumb";
import Flex from "../ui/layout/Flex";
import Heading from "../ui/typography/Heading";
import Text from "../ui/typography/Text";
import Box from "../ui/layout/Box";

/**
 * PageBreadcrumb: Navegación de migas de pan estandarizada.
 * Muestra el título de la página y el camino de navegación (Home > Título).
 */
const PageBreadcrumb: React.FC<BreadcrumbProps> = ({ pageTitle }) => {
  return (
    <Flex wrap align="center" justify="between" gap={3} mb={6}>
      <Heading level={2} size="xl" weight="semibold">
        {pageTitle}
      </Heading>
      
      <nav>
        <Flex as="ol" align="center" gap={1.5}>
          <li>
            <Link to="/">
              <Flex align="center" gap={1.5}>
                <Text variant="small">Home</Text>
                <Box as="span" color="muted" display="flex" align="center">
                  <svg
                    width="17"
                    height="16"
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
                </Box>
              </Flex>
            </Link>
          </li>
          <li>
            <Text variant="small" weight="medium" color="dark">
              {pageTitle}
            </Text>
          </li>
        </Flex>
      </nav>
    </Flex>
  );
};

export default PageBreadcrumb;
