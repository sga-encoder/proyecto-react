import React, { useMemo } from "react";
import Surface from "../../../components/ui/layout/Surface";
import Stack from "../../../components/ui/layout/Stack";
import Flex from "../../../components/ui/layout/Flex";
import Box from "../../../components/ui/layout/Box";
import Heading from "../../../components/ui/typography/Heading";
import Text from "../../../components/ui/typography/Text";
import { CriterionDetailCard } from "../CriterionDetailCard";
import { PhaseManagerProps } from "../../../models/Components/student/StudentComponents";

export const SeeRubricDetailPhase: React.FC<PhaseManagerProps> = ({ manager }) => {
  const { state, groupEvaluations } = manager;

  const selectedEval = useMemo(
    () => groupEvaluations.find((e: any) => String(e.id) === String(state.selectedEvaluationId)),
    [groupEvaluations, state.selectedEvaluationId]
  );

  if (!state.selectedEvaluationId) return null;

  return (
    <Surface variant="card" className="p-6">
      {!state.detailedRubric ? (
        <Box className="py-8 text-center">
          <Text color="gray-400">Cargando rúbrica...</Text>
        </Box>
      ) : state.detailedRubric.criteria.length === 0 ? (
        <Box className="py-8 text-center">
          <Text className="text-4xl mb-2">📭</Text>
          <Text color="gray-400">Esta evaluación no tiene criterios configurados.</Text>
        </Box>
      ) : (
        <Stack spacing={5}>
          <Stack spacing={0}>
            <Heading level={4} className="text-gray-800 dark:text-white">
              Criterios de Evaluación
            </Heading>
            <Text size="sm" color="gray-500">
              Los criterios y escalas con los que serás evaluado en <strong>{selectedEval?.name}</strong>
            </Text>
          </Stack>

          {/* Summary bar */}
          <Flex gap={6} wrap className="p-4 bg-gray-50 dark:bg-white/[0.03] rounded-xl border border-gray-100 dark:border-white/[0.06]">
            <Stack spacing={0} align="center">
              <Text size="xs" color="gray-400" className="uppercase tracking-wider">Criterios</Text>
              <Text weight="bold" className="text-gray-800 dark:text-white text-xl">
                {state.detailedRubric.criteria.length}
              </Text>
            </Stack>
            <Box className="w-px bg-gray-200 dark:bg-gray-700 self-stretch" />
            <Stack spacing={0} align="center">
              <Text size="xs" color="gray-400" className="uppercase tracking-wider">Peso total</Text>
              <Text weight="bold" className="text-brand-600 dark:text-brand-400 text-xl">
                {state.detailedRubric.criteria.reduce((acc: number, c: any) => acc + Number(c.weight ?? 0), 0)}%
              </Text>
            </Stack>
            <Box className="w-px bg-gray-200 dark:bg-gray-700 self-stretch" />
            <Stack spacing={0} align="center">
              <Text size="xs" color="gray-400" className="uppercase tracking-wider">Escalas máx.</Text>
              <Text weight="bold" className="text-gray-800 dark:text-white text-xl">
                {Math.max(...state.detailedRubric.criteria.map((c: any) => c.scales?.length ?? 0))}
              </Text>
            </Stack>
          </Flex>

          {/* One card per criterion */}
          {state.detailedRubric.criteria.map((criterion: any, idx: number) => (
            <CriterionDetailCard key={criterion.id} criterion={criterion} idx={idx} />
          ))}
        </Stack>
      )}
    </Surface>
  );
};
