import React from "react";
import { StatBoxProps } from "../../../models/Components/ui/dataDisplay/StatBox";
import Flex from "../layout/Flex";

/**
 * StatBox: Contenedor para mostrar estadísticas o métricas destacadas.
 * Abstrae los estilos de las tarjetas pequeñas de métricas.
 */
export const StatBox: React.FC<StatBoxProps> = ({
  label,
  value,
  variant = "blue",
}) => {
  const styles = {
    blue: {
      container: "bg-blue-50 dark:bg-blue-500/10 border-blue-100 dark:border-blue-500/20",
      label: "text-blue-600 dark:text-blue-400",
      value: "text-blue-700 dark:text-blue-300",
    },
    emerald: {
      container: "bg-emerald-50 dark:bg-emerald-500/10 border-emerald-100 dark:border-emerald-500/20",
      label: "text-emerald-600 dark:text-emerald-400",
      value: "text-emerald-700 dark:text-emerald-300",
    },
    brand: {
      container: "bg-brand-50 dark:bg-brand-500/10 border-brand-100 dark:border-brand-500/20",
      label: "text-brand-600 dark:text-brand-400",
      value: "text-brand-700 dark:text-brand-300",
    },
    warning: {
      container: "bg-warning-50 dark:bg-warning-500/10 border-warning-100 dark:border-warning-500/20",
      label: "text-warning-600 dark:text-warning-400",
      value: "text-warning-700 dark:text-warning-300",
    },
  }[variant];

  return (
    <Flex align="center" gap={4} className={`px-5 py-2.5 rounded-xl border shadow-xs ${styles.container}`}>
      <span className={`text-xs font-bold uppercase tracking-wide ${styles.label}`}>
        {label}
      </span>
      <span className={`text-2xl font-black leading-none ${styles.value}`}>
        {value}
      </span>
    </Flex>
  );
};

export default StatBox;
