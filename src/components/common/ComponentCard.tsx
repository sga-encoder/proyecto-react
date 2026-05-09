import React from "react";
import { ComponentCardProps } from "../../models/Components/common/ComponentCard";
import Box from "../ui/layout/Box";
import Heading from "../ui/typography/Heading";
import Text from "../ui/typography/Text";
import Stack from "../ui/layout/Stack";
import Surface from "../ui/layout/Surface";

/**
 * ComponentCard: Contenedor estandarizado para bloques de UI con título y descripción.
 * Utiliza el átomo especializado Surface para su estructura visual de tarjeta y divisores.
 */
const ComponentCard: React.FC<ComponentCardProps> = (props) => {
  const {
    title,
    children,
    desc = "",
    ...rest
  } = props;

  return (
    <Surface variant="card" {...rest}>
      {/* Card Header */}
      <Box px={6} py={5}>
        <Heading level={6}>
          {title}
        </Heading>
        {desc && (
          <Box mt={1}>
            <Text variant="small">
              {desc}
            </Text>
          </Box>
        )}
      </Box>

      {/* Card Body - Wrapped in a Surface to handle the borderTop delimiter */}
      <Surface variant="cardBody" borderTop={4}>
        <Stack spacing={6}>
          {children}
        </Stack>
      </Surface>
    </Surface>
  );
};

export default ComponentCard;
