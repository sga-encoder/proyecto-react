import React from "react";
import GridShape from "../../components/common/GridShape";
import { Link } from "react-router";
import ThemeTogglerTwo from "../../components/common/ThemeTogglerTwo";
import Box from "../../components/ui/layout/Box";
import Flex from "../../components/ui/layout/Flex";
import Text from "../../components/ui/typography/Text";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Box position="relative" p={6} bg="white" darkBg="gray-900" zIndex={1} smP={0}>
      <Flex 
        position="relative" 
        direction="col" 
        justify="center" 
        w="full" 
        h="screen" 
        lgDirection="row" 
        darkBg="gray-900" 
        smP={0}
      >
        {children}
        <Box 
          display="none" 
          lgDisplay="grid" 
          align="center" 
          w="full" 
          h="full" 
          lgW="1/2" 
          bg="brand-950" 
          darkBg="white/5"
        >
          <Flex position="relative" align="center" justify="center" zIndex={1}>
            {/* <!-- ===== Common Grid Shape Start ===== --> */}
            <GridShape />
            <Flex direction="col" align="center" maxW="xs">
              <Link to="/" className="block mb-4">
                <img
                  width={231}
                  height={48}
                  src="/images/logo/auth-logo.svg"
                  alt="Logo"
                />
              </Link>
              <Text align="center" color="muted">
                Free and Open-Source Tailwind CSS Admin Dashboard Template
              </Text>
            </Flex>
          </Flex>
        </Box>
        <Box position="fixed" zIndex={50} display="none" bottom={6} right={6} smBlock>
          <ThemeTogglerTwo />
        </Box>
      </Flex>
    </Box>
  );
}
