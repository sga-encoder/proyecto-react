import React from "react";
import Box from "../ui/layout/Box";
import Flex from "../ui/layout/Flex";
import Stack from "../ui/layout/Stack";
import Divider from "../ui/layout/Divider";
import Text from "../ui/typography/Text";
import StatBox from "../ui/dataDisplay/StatBox";
import Badge from "../ui/badge/Badge";
import { SUMMARY_LABEL_VARIANTS, SURFACE_VARIANTS, ColorTokenKey } from "../ui/utils/variants";

import { AssignmentSummaryProps } from "../../models/Components/layout/AssignmentSummary";

export const AssignmentSummary: React.FC<AssignmentSummaryProps> = ({ stats }) => {
    return (
        <Box className={SURFACE_VARIANTS.summaryBar}>
            <Flex wrap align="center" justify="center" gap={8} smGap={12}>
                {stats.map((stat, index) => {
                    const isLast = index === stats.length - 1;
                    const content = stat.type === "stat" ? (
                        <StatBox 
                            label={stat.label} 
                            value={stat.value} 
                            variant={(stat.variant as ColorTokenKey) || "blue"} 
                        />
                    ) : stat.type === "badge" ? (
                        <Stack align="center" spacing={1}>
                            <Text className={SUMMARY_LABEL_VARIANTS.label}>{stat.label}</Text>
                            <Badge color={(stat.variant as any) || "brand"} size="sm">{stat.value}</Badge>
                        </Stack>
                    ) : (
                        <Stack align="center" spacing={1}>
                            <Text className={SUMMARY_LABEL_VARIANTS.label}>{stat.label}</Text>
                            <Text className={SUMMARY_LABEL_VARIANTS.value}>{stat.value || "—"}</Text>
                        </Stack>
                    );

                    return (
                        <React.Fragment key={`${stat.label}-${index}`}>
                            {stat.hideOnMobile ? (
                                <Box display={{ base: "none", sm: "block" }}>{content}</Box>
                            ) : (
                                content
                            )}
                            {!isLast && <Divider orientation="vertical" h={10} hiddenOnMobile />}
                        </React.Fragment>
                    );
                })}
            </Flex>
        </Box>
    );
};

export default AssignmentSummary;
