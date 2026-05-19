import React, { useMemo } from "react";
import Surface from "../../../components/ui/layout/Surface";
import Stack from "../../../components/ui/layout/Stack";
import Flex from "../../../components/ui/layout/Flex";
import Box from "../../../components/ui/layout/Box";
import Heading from "../../../components/ui/typography/Heading";
import Text from "../../../components/ui/typography/Text";
import { CriterionDetailCard } from "../CriterionDetailCard";
import { PhaseManagerProps } from "../../../models/Components/student/StudentComponents";

const statusLabel: Record<string, { label: string; cls: string }> = {
  SENT:  { label: "Enviada",   cls: "bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300" },
  DRAFT: { label: "Borrador",  cls: "bg-amber-100 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300" },
};

export const MyGradesDetailPhase: React.FC<PhaseManagerProps> = ({ manager }) => {
  const { state, groupEvaluations } = manager;

  const selectedEval = useMemo(
    () => groupEvaluations.find((e: any) => String(e.id) === String(state.selectedEvaluationId)),
    [groupEvaluations, state.selectedEvaluationId]
  );

  if (!state.selectedEvaluationId) return null;

  return (
    <Surface variant="card" className="p-6">
      {!state.gradeDetail ? (
        <Box className="py-8 text-center">
          <Text color="gray-400">Cargando detalle...</Text>
        </Box>
      ) : !state.gradeDetail.grade ? (
        <Box className="py-10 text-center">
          <Text className="text-5xl mb-3">📭</Text>
          <Heading level={5} className="text-gray-600 dark:text-gray-300 mb-1">Sin calificar</Heading>
          <Text size="sm" color="gray-400">
            Aún no tienes nota registrada para <strong>{selectedEval?.name}</strong>.
          </Text>
        </Box>
      ) : (
        <Stack spacing={5}>
          {/* Header */}
          <Stack spacing={0}>
            <Heading level={4} className="text-gray-800 dark:text-white">
              Detalle de Calificación
            </Heading>
            <Text size="sm" color="gray-500">
              Cómo fuiste evaluado en <strong>{selectedEval?.name}</strong>
            </Text>
          </Stack>

          {/* Score summary bar */}
          <Flex gap={6} wrap className="p-4 bg-gray-50 dark:bg-white/[0.03] rounded-xl border border-gray-100 dark:border-white/[0.06]">
            <Stack spacing={0} align="center">
              <Text size="xs" color="gray-400" className="uppercase tracking-wider">Nota Final</Text>
              <Text weight="bold" className="text-brand-600 dark:text-brand-400 text-3xl">
                {state.gradeDetail.grade.final_score?.toFixed(2) ?? "—"}
              </Text>
            </Stack>
            <Box className="w-px bg-gray-200 dark:bg-gray-700 self-stretch" />
            <Stack spacing={0} align="center">
              <Text size="xs" color="gray-400" className="uppercase tracking-wider">Criterios</Text>
              <Text weight="bold" className="text-gray-800 dark:text-white text-2xl">
                {state.gradeDetail.criteria.length}
              </Text>
            </Stack>
            <Box className="w-px bg-gray-200 dark:bg-gray-700 self-stretch" />
            <Stack spacing={0} align="center">
              <Text size="xs" color="gray-400" className="uppercase tracking-wider">Estado</Text>
              {(() => {
                const s = statusLabel[state.gradeDetail.grade.status];
                return s
                  ? <span className={`text-xs font-bold px-3 py-1 rounded-full mt-1 ${s.cls}`}>{s.label}</span>
                  : <Text weight="bold">{state.gradeDetail.grade.status}</Text>;
              })()}
            </Stack>
            {state.gradeDetail.grade.observations && (
              <>
                <Box className="w-px bg-gray-200 dark:bg-gray-700 self-stretch" />
                <Stack spacing={0}>
                  <Text size="xs" color="gray-400" className="uppercase tracking-wider">Observaciones</Text>
                  <Text size="sm" className="text-gray-700 dark:text-gray-300 max-w-xs">
                    {state.gradeDetail.grade.observations}
                  </Text>
                </Stack>
              </>
            )}
          </Flex>

          {/* One card per criterion */}
          {state.gradeDetail.criteria.map((criterion: any, idx: number) => (
            <CriterionDetailCard
              key={criterion.id}
              criterion={criterion}
              idx={idx}
              showGradeDetail={true}
            />
          ))}
        </Stack>
      )}
    </Surface>
  );
};
