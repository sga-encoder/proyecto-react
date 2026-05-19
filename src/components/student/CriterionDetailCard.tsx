import React from "react";
import Box from "../ui/layout/Box";
import Flex from "../ui/layout/Flex";
import Stack from "../ui/layout/Stack";
import Text from "../ui/typography/Text";
import TableComponent from "../tables/TableComponent";

import { CriterionDetailCardProps } from "../../models/Components/student/StudentComponents";

export const CriterionDetailCard: React.FC<CriterionDetailCardProps> = ({ criterion, idx, showGradeDetail = false }) => {
  const selected = criterion.selectedScale;
  const sortedScales = [...(criterion.scales || [])].sort((a: any, b: any) => b.value - a.value);

  return (
    <Box className="border border-gray-100 dark:border-white/[0.08] rounded-2xl overflow-hidden">
      {/* Criterion header */}
      <Flex
        align="center"
        justify="between"
        className="px-5 py-4 bg-gradient-to-r from-brand-50 to-transparent dark:from-brand-950/20 dark:to-transparent border-b border-gray-100 dark:border-white/[0.06]"
      >
        <Flex align="center" gap={3}>
          <Box className="w-8 h-8 rounded-lg bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 flex items-center justify-center font-bold text-sm">
            {idx + 1}
          </Box>
          <Stack spacing={0}>
            <Text weight="semibold" className="text-gray-800 dark:text-white">{criterion.name}</Text>
            {criterion.description && (
              <Text size="xs" color="gray-500">{criterion.description}</Text>
            )}
          </Stack>
        </Flex>
        
        <Flex gap={3} align="center">
          {showGradeDetail && (
            selected ? (
              <Box className="bg-emerald-100 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 text-sm font-bold px-3 py-1 rounded-full">
                ✓ {selected.value} pts
              </Box>
            ) : (
              <Box className="bg-gray-100 dark:bg-gray-800 text-gray-500 text-xs px-3 py-1 rounded-full">
                Sin calificar
              </Box>
            )
          )}
          <Box className="bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 text-sm font-bold px-3 py-1 rounded-full">
            Peso: {criterion.weight}%
          </Box>
        </Flex>
      </Flex>

      {/* Comment if any */}
      {showGradeDetail && criterion.comment && (
        <Box className="px-5 py-2 bg-amber-50 dark:bg-amber-950/10 border-b border-amber-100 dark:border-amber-900/20">
          <Text size="xs" color="gray-400" className="uppercase tracking-wider mb-0.5">Comentario del docente</Text>
          <Text size="sm" className="text-amber-800 dark:text-amber-200">{criterion.comment}</Text>
        </Box>
      )}

      {/* Scales table */}
      {sortedScales.length > 0 ? (
        <TableComponent
          columns={[
            {
              label: "Escala", key: "name", type: "text",
              render: (row: any) => {
                const isSelected = showGradeDetail && selected && String(row.id) === String(selected.id);
                return (
                  <Flex align="center" gap={2}>
                    {isSelected && (
                      <Box className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                    )}
                    <Text
                      weight={isSelected ? "semibold" : "normal"}
                      className={isSelected ? "text-emerald-700 dark:text-emerald-300" : ""}
                    >
                      {row.name}
                    </Text>
                  </Flex>
                );
              },
            },
            { label: "Descripción", key: "description", type: "text" },
            {
              label: "Puntaje", key: "value", type: "text",
              render: (row: any) => {
                const isSelected = showGradeDetail && selected && String(row.id) === String(selected.id);
                return (
                  <Box className={`inline-flex items-center gap-1 ${isSelected ? "font-bold text-emerald-600 dark:text-emerald-400" : ""}`}>
                    <Text weight={isSelected ? "bold" : "normal"}
                      className={isSelected ? "text-emerald-600 dark:text-emerald-400" : "text-gray-800 dark:text-white"}>
                      {row.value}
                    </Text>
                    <Text size="xs" color="gray-400">/ 100</Text>
                  </Box>
                );
              },
            },
          ]}
          data={sortedScales}
          pagination={false}
        />
      ) : (
        <Box className="p-4">
          <Text size="sm" color="gray-400">Sin escalas configuradas para este criterio.</Text>
        </Box>
      )}
    </Box>
  );
};
