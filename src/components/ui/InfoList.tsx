import React from "react";

interface InfoItem {
  label: string;
  value: React.ReactNode;
  capitalize?: boolean;
}

interface InfoListProps {
  items: (InfoItem | null | undefined)[];
}

/**
 * Componente simple para mostrar una lista de información tipo Clave: Valor
 * Ideal para resúmenes en modales o paneles de detalle.
 */
const InfoList: React.FC<InfoListProps> = ({ items }) => {
  // Filtrar elementos nulos o indefinidos
  const validItems = items.filter((item): item is InfoItem => Boolean(item));

  if (validItems.length === 0) return null;

  return (
    <div className="space-y-3">
      {validItems.map((item, index) => (
        <div key={index} className="flex justify-between items-center text-sm border-b border-gray-100 dark:border-white/[0.05] pb-2 last:border-0 last:pb-0">
          <span className="text-gray-500 dark:text-gray-400 font-medium">
            {item.label}
          </span>
          <span className={`text-gray-800 dark:text-white/90 font-semibold ${item.capitalize ? 'capitalize' : ''}`}>
            {item.value}
          </span>
        </div>
      ))}
    </div>
  );
};

export default InfoList;
