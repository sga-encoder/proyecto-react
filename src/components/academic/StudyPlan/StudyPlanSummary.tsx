import React from "react";
import { StudyPlanSummaryProps } from "../../../models/Components/academic/studyPlan/StudyPlanSummary";

import Box from "../../ui/layout/Box";
import Flex from "../../ui/layout/Flex";
import Stack from "../../ui/layout/Stack";
import Divider from "../../ui/layout/Divider";
import Text from "../../ui/typography/Text";
import Badge from "../../ui/badge/Badge";
import StatBox from "../../ui/dataDisplay/StatBox";

export const StudyPlanSummary: React.FC<StudyPlanSummaryProps> = ({
    careerName,
    version,
    isPublished,
    subjectsCount,
    totalCredits,
    lastUpdated
}) => {
    return (
        <Box px={4} py={6} smPx={6} borderTop borderBottom>
            <Flex wrap align="center" justify="center" gap={8} smGap={16}>
                <Stack align="center" spacing={1}>
                    <Text variant="small" weight="semibold" transform="uppercase" tracking="wider">Carrera</Text>
                    <Text variant="strong" weight="bold">
                        {careerName}
                    </Text>
                </Stack>
                
                <Stack align="center" spacing={1}>
                    <Text variant="small" weight="semibold" transform="uppercase" tracking="wider">Versión</Text>
                    <Text variant="strong" weight="bold">
                        {version}
                    </Text>
                </Stack>

                <Stack align="center" spacing={1}>
                    <Text variant="small" weight="semibold" transform="uppercase" tracking="wider">Estado</Text>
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
                    <Text variant="small" weight="semibold" transform="uppercase" tracking="wider">Última Actualización</Text>
                    <Text variant="strong" weight="bold">
                        {lastUpdated || "Sin guardar"}
                    </Text>
                </Stack>
            </Flex>
        </Box>
    );
};

