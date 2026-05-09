import React, { useState } from "react";
import Flex from "../ui/layout/Flex";
import Surface from "../ui/layout/Surface";
import Box from "../ui/layout/Box";

/**
 * ChartTab: Selector de pestañas tipo píldora para filtrar datos de gráficos.
 * Utiliza el átomo especializado Surface para su estructura de fondo y bordes.
 */
const ChartTab: React.FC = () => {
  const [selected, setSelected] = useState<
    "optionOne" | "optionTwo" | "optionThree"
  >("optionOne");

  const commonBtnProps = {
    as: "button" as const,
    px: 3,
    py: 2,
    weight: "medium" as const,
    w: "full" as const,
    rounded: "md" as const,
    size: "theme-sm" as const,
    hoverColor: "gray-900" as const,
    darkHoverColor: "white" as const,
    transition: "colors" as const,
  };

  const getActiveProps = (option: "optionOne" | "optionTwo" | "optionThree") => 
    selected === option
      ? {
          shadow: "theme-xs" as const,
          color: "default" as const,
          bg: "white" as const,
          darkBg: "gray-800" as const,
        }
      : {
          color: "muted" as const,
        };

  return (
    <Surface variant="surface" p={1}>
      <Flex align="center" gap={1}>
        <Box
          onClick={() => setSelected("optionOne")}
          {...commonBtnProps}
          {...getActiveProps("optionOne")}
        >
          Monthly
        </Box>

        <Box
          onClick={() => setSelected("optionTwo")}
          {...commonBtnProps}
          {...getActiveProps("optionTwo")}
        >
          Quarterly
        </Box>

        <Box
          onClick={() => setSelected("optionThree")}
          {...commonBtnProps}
          {...getActiveProps("optionThree")}
        >
          Annually
        </Box>
      </Flex>
    </Surface>
  );
};

export default ChartTab;
