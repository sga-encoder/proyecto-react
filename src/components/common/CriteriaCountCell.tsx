import React, { useState, useEffect } from "react";
import Text from "../ui/typography/Text";
import { criterionService } from "../../services/Rubric/CriterionService";
import { CriteriaCountCellProps } from "../../models/Components/common/CriteriaCountCell";

export const CriteriaCountCell: React.FC<CriteriaCountCellProps> = ({ rubricId }) => {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let mounted = true;
    if (rubricId) {
      criterionService.getCriterionByRubricId(rubricId)
        .then((res) => {
          if (mounted) setCount(res.length);
        })
        .catch(() => {
          if (mounted) setCount(0);
        });
    } else {
      setCount(0);
    }
    return () => {
      mounted = false;
    };
  }, [rubricId]);

  if (count === null) return <Text size="xs" color="gray-400">Cargando...</Text>;
  
  return (
    <span className="bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300 px-2 py-1 rounded-md text-xs font-bold">
      {count} Criterios
    </span>
  );
};

export default CriteriaCountCell;
