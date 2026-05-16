import React from "react";
import Box from "../../ui/layout/Box";
import Flex from "../../ui/layout/Flex";
import Divider from "../../ui/layout/Divider";
import StatBox from "../../ui/dataDisplay/StatBox";
import { SURFACE_VARIANTS } from "../../ui/utils/variants";
import { TeacherAssignmentsSummaryProps } from "../../../models/Components/management/TeacherAssignments/TeacherAssignmentsSummary";

export const TeacherAssignmentsSummary: React.FC<TeacherAssignmentsSummaryProps> = ({
    assignedGroupsCount,
    specialty,
    identification,
}) => {
    return (
        <Box className={SURFACE_VARIANTS.summaryBar}>
            <Flex wrap align="center" justify="center" gap={8} smGap={12}>
                <StatBox 
                    label="Grupos Asignados" 
                    value={assignedGroupsCount} 
                    variant="blue" 
                />
                
                <Divider orientation="vertical" h={10} hiddenOnMobile />
                
                <StatBox 
                    label="Especialidad" 
                    value={specialty || "No definida"} 
                    variant="warning" 
                />
                
                <Divider orientation="vertical" h={10} hiddenOnMobile />
                
                <StatBox 
                    label="Identificación" 
                    value={identification} 
                    variant="success" 
                />
            </Flex>
        </Box>
    );
};
