import GridShape from "../../components/common/GridShape";
import { Link } from "react-router";
import PageMeta from "../../components/common/PageMeta";
import Box from "../../components/ui/layout/Box";
import Heading from "../../components/ui/typography/Heading";
import Text from "../../components/ui/typography/Text";
import Button from "../../components/ui/button/Button";

export default function NotFound() {
  return (
    <>
      <PageMeta
        title="React.js 404 Dashboard | TailAdmin - React.js Admin Dashboard Template"
        description="This is React.js 404 Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
      />
      <Box 
        position="relative" 
        display="flex" 
        direction="col" 
        align="center" 
        justify="center" 
        minH="screen" 
        p={6} 
        overflow="hidden" 
        zIndex={1}
      >
        <GridShape />
        <Box mx="auto" w="full" maxW={242} smMaxW={472} align="center">
          <Heading 
            level={1} 
            mb={8} 
            weight="bold" 
            color="default" 
            size="title-md" 
            xlSize="title-2xl"
          >
            ERROR
          </Heading>

          <Box darkHidden>
            <img src="/images/error/404.svg" alt="404" />
          </Box>
          <Box display="none" darkBlock>
            <img src="/images/error/404-dark.svg" alt="404" />
          </Box>

          <Text 
            mt={10} 
            mb={6} 
            size="base" 
            smSize="lg" 
            color="default"
          >
            We can’t seem to find the page you are looking for!
          </Text>

          <Button
            as={Link as any}
            to="/"
            variant="outline"
            size="md"
            px={5}
            py={3.5}
            weight="medium"
          >
            Back to Home Page
          </Button>
        </Box>
        
        {/* Footer */}
        <Text 
          position="absolute" 
          size="sm" 
          align="center" 
          color="muted" 
          bottom={6} 
          left="1/2" 
          className="-translate-x-1/2"
        >
          &copy; {new Date().getFullYear()} - TailAdmin
        </Text>
      </Box>
    </>
  );
}
