import React from "react";
import Box from "../../ui/layout/Box";
import Flex from "../../ui/layout/Flex";
import Stack from "../../ui/layout/Stack";
import Divider from "../../ui/layout/Divider";
import Text from "../../ui/typography/Text";
import StatBox from "../../ui/dataDisplay/StatBox";
import { SUMMARY_LABEL_VARIANTS, SURFACE_VARIANTS } from "../../ui/utils/variants";


interface EnrollmentsSummaryProps {
    enrollmentsCount: number;
    totalCredits?: number;
    maxCredits?: number;
    academicPeriod?: string;
    studentCode?: string;
    career?: string;
}

export const EnrollmentsSummary: React.FC<EnrollmentsSummaryProps> = ({
    enrollmentsCount,
    totalCredits = 0,
    maxCredits = 12,
    academicPeriod = "2024-1",
    studentCode,
    career,
}) => {
    const availableCredits = maxCredits - totalCredits;
    const creditVariant = totalCredits >= maxCredits ? "error" : totalCredits >= 9 ? "warning" : "emerald";
    const availableVariant = availableCredits <= 0 ? "error" : availableCredits <= 3 ? "warning" : "blue";

    return (
        <Box className={SURFACE_VARIANTS.summaryBar}>
            <Flex wrap align="center" justify="center" gap={8} smGap={12}>

                <StatBox label="Materias Inscritas" value={enrollmentsCount} variant="blue" />

                <Divider orientation="vertical" h={10} hiddenOnMobile />

                <StatBox label={`Créditos Usados / ${maxCredits}`} value={`${totalCredits} / ${maxCredits}`} variant={creditVariant} />
                <StatBox label="Créditos Disponibles" value={availableCredits} variant={availableVariant} />

                <Divider orientation="vertical" h={10} hiddenOnMobile />

                {career && (
                    <Stack align="center" spacing={1}>
                        <Text className={SUMMARY_LABEL_VARIANTS.label}>Carrera</Text>
                        <Text className={SUMMARY_LABEL_VARIANTS.value}>{career}</Text>
                    </Stack>
                )}

                {(studentCode || career) && <Divider orientation="vertical" h={10} hiddenOnMobile />}

                <Stack align="center" spacing={1}>
                    <Text className={SUMMARY_LABEL_VARIANTS.label}>Periodo Académico</Text>
                    <Text className={SUMMARY_LABEL_VARIANTS.value}>{academicPeriod}</Text>
                </Stack>

            </Flex>
        </Box>
    );
};
