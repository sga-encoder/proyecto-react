import React from "react";
import { StudyPlanSummaryProps } from "../../../models/Components/academic/studyPlan/StudyPlanSummary";

import Box from "../../ui/layout/Box";
import Flex from "../../ui/layout/Flex";
import Stack from "../../ui/layout/Stack";
import Divider from "../../ui/layout/Divider";
import Text from "../../ui/typography/Text";
import Badge from "../../ui/badge/Badge";
import StatBox from "../../ui/dataDisplay/StatBox";

import { SUMMARY_LABEL_VARIANTS, SURFACE_VARIANTS } from "../../ui/utils/variants";

export const StudyPlanSummary: React.FC<StudyPlanSummaryProps> = ({
    careerName,
    version,
    isPublished,
    subjectsCount,
    totalCredits,
    lastUpdated
}) => {
    return (
        <Box className={SURFACE_VARIANTS.summaryBar}>
            <Flex wrap align="center" justify="center" gap={8} smGap={16}>
                <Stack align="center" spacing={1}>
                    <Text className={SUMMARY_LABEL_VARIANTS.label}>Carrera</Text>
                    <Text className={SUMMARY_LABEL_VARIANTS.value}>
                        {careerName}
                    </Text>
                </Stack>
                
                <Stack align="center" spacing={1}>
                    <Text className={SUMMARY_LABEL_VARIANTS.label}>Versión</Text>
                    <Text className={SUMMARY_LABEL_VARIANTS.value}>
                        {version}
                    </Text>
                </Stack>

                <Stack align="center" spacing={1}>
                    <Text className={SUMMARY_LABEL_VARIANTS.label}>Estado</Text>
                    {isPublished ? (
                        <Badge color="success" size="sm">PUBLICADO</Badge>
                    ) : (
                        <Badge color="warning" size="sm">BORRADOR</Badge>
                    )}
                </Stack>

                <Divider orientation="vertical" h={10} hiddenOnMobile />

                <StatBox label="Asignaturas" value={subjectsCount} variant="blue" />
                <StatBox label="Total Créditos" value={totalCredits} variant="emerald" />

                <Divider orientation="vertical" h={10} hiddenOnMobile />

                <Stack align="center" spacing={1}>
                    <Text className={SUMMARY_LABEL_VARIANTS.label}>Última Actualización</Text>
                    <Text className={SUMMARY_LABEL_VARIANTS.value}>
                        {lastUpdated || "Sin guardar"}
                    </Text>
                </Stack>
            </Flex>
        </Box>
    );
};

