import Box from "../ui/layout/Box";

/**
 * GridShape: Elemento decorativo de fondo con formas de rejilla.
 * Utiliza las nuevas props de Box para maxW responsivo y posicionamiento,
 * eliminando las clases xl:max-w-[450px] de la vista.
 */
export default function GridShape() {
  return (
    <>
      <Box
        position="absolute"
        top={0}
        right={0}
        zIndex={1}
        w="full"
        maxW={250}
        xlMaxW={450}
      >
        <img src="/images/shape/grid-01.svg" alt="grid" />
      </Box>
      <Box
        position="absolute"
        bottom={0}
        left={0}
        zIndex={1}
        rotate={180}
        w="full"
        maxW={250}
        xlMaxW={450}
      >
        <img src="/images/shape/grid-01.svg" alt="grid" />
      </Box>
    </>
  );
}
