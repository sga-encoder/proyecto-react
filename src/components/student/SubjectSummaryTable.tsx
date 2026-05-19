import React from "react";
import Surface from "../ui/layout/Surface";
import Stack from "../ui/layout/Stack";
import Heading from "../ui/typography/Heading";
import Text from "../ui/typography/Text";
import TableComponent from "../tables/TableComponent";
import Flex from "../ui/layout/Flex";

import { SubjectSummaryTableProps } from "../../models/Components/student/StudentComponents";

export const SubjectSummaryTable: React.FC<SubjectSummaryTableProps> = ({ subjectSummary }) => {
  if (subjectSummary.length === 0) return null;
  
  return (
    <Surface variant="card" className="p-6">
      <Stack spacing={4}>
        <Stack spacing={0}>
          <Heading level={4} className="text-gray-800 dark:text-white">Resumen Académico</Heading>
          <Text size="sm" color="gray-500">Vista consolidada de todas tus asignaturas inscritas</Text>
        </Stack>
        <TableComponent
          pagination={false}
          data={subjectSummary}
          columns={[
            { label: "Asignatura", key: "subjectName", type: "text" },
            { label: "Código", key: "subjectCode", type: "text" },
            { label: "Grupo", key: "groupCode", type: "text" },
            {
              label: "Evaluaciones",
              key: "totalEvals",
              type: "text",
              render: (row: any) => (
                <Flex gap={2} align="center">
                  <Text size="sm" weight="semibold" className="text-gray-800 dark:text-white">
                    {row.scoredEvals}/{row.totalEvals}
                  </Text>
                  {row.sentCount > 0 && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300">
                      {row.sentCount} env.
                    </span>
                  )}
                  {row.draftCount > 0 && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300">
                      {row.draftCount} bor.
                    </span>
                  )}
                </Flex>
              ),
            },
            {
              label: "Nota Actual",
              key: "weightedAvg",
              type: "text",
              render: (row: any) =>
                row.weightedAvg !== null ? (
                  <Text weight="bold" className="text-brand-600 dark:text-brand-400 text-base">
                    {row.weightedAvg.toFixed(2)}
                  </Text>
                ) : (
                  <Text color="gray-400" size="sm">Sin notas aún</Text>
                ),
            },
          ] as any}
        />
      </Stack>
    </Surface>
  );
};
