import React from "react";
import { InfoItem, InfoListProps } from "../../models/Components/ui/InfoList";
import { INFO_LIST_VARIANTS } from "./utils/variants";

import Flex from "./layout/Flex";

/**
 * InfoList: Renderiza una lista de pares etiqueta-valor con estilos estandarizados.
 * Utiliza INFO_LIST_VARIANTS para centralizar las clases de Tailwind.
 */
export const InfoList: React.FC<InfoListProps> = ({ items }) => {
  const validItems = items.filter((item): item is InfoItem => Boolean(item));
  if (validItems.length === 0) return null;

  return (
    <div className={INFO_LIST_VARIANTS.list}>
      {validItems.map((item, index) => (
        <Flex key={index} className={INFO_LIST_VARIANTS.row}>
          <span className={INFO_LIST_VARIANTS.label}>{item.label}</span>
          <span className={item.capitalize ? INFO_LIST_VARIANTS.valueCapitalize : INFO_LIST_VARIANTS.value}>
            {item.value}
          </span>
        </Flex>
      ))}
    </div>
  );
};

export default InfoList;
