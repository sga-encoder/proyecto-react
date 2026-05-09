import React from "react";
import { StatBoxProps } from "../../../models/Components/ui/dataDisplay/StatBox";
import Flex from "../layout/Flex";
import { STAT_BOX_VARIANTS, ColorTokenKey } from "../utils/variants";

/**
 * StatBox: Componente para mostrar métricas con etiqueta y valor.
 * Consume variantes de color de variants.ts.
 */
export const StatBox: React.FC<StatBoxProps> = ({
  label,
  value,
  variant = "blue",
}) => {
  const styles = STAT_BOX_VARIANTS[variant as ColorTokenKey];

  return (
    <Flex variant="row-md" className={styles.container}>
      <span className={styles.label}>{label}</span>
      <span className={styles.value}>{value}</span>
    </Flex>
  );
};

export default StatBox;
