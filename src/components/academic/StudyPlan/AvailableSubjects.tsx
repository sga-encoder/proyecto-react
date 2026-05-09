import React from "react";
import FilterSection from "../../../components/form/composite/FilterSection";
import TableComponent from "../../../components/tables/TableComponent";
import { PlusIcon } from "../../../icons";
import { getColumnsSubject, getActionsSubject } from "../../../constants/academic/StudyPlan";
import { AvailableSubjectsProps } from "../../../models/Components/academic/studyPlan/AvailableSubjects";

import Box from "../../ui/layout/Box";
import Stack from "../../ui/layout/Stack";
import Flex from "../../ui/layout/Flex";
import Heading from "../../ui/typography/Heading";
import IconBox from "../../ui/dataDisplay/IconBox";
import { Icon } from "../../ui/Icon";

export const AvailableSubjects: React.FC<AvailableSubjectsProps> = ({
    subjectsAvailableToAdd,
    filteredData,
    filters,
    isPlanSelected,
    subjectsInCurrentPlanIds,
    handleFilteredData,
    handleSearch,
    handleFilterChange,
    handleClear,
    handleCreateStudyPlan
}) => {
    const searchFields = ["name", "code"];
    const searchShortcutKey = "F";
    const clearShortcutKey = "L";

    return (
        <Box lgW="30%" position="sticky" top={6}>
            <Stack spacing={6}>
                <Flex align="center" gap={3}>
                    <IconBox 
                        variant="brand" 
                        icon={<Icon icon={PlusIcon} size={5} color="brand-600" darkColor="brand-400" />} 
                    />
                    <Heading level={3}>
                        {isPlanSelected ? "Agregar al Plan" : "Asignaturas Disponibles"}
                    </Heading>
                </Flex>

                <FilterSection
                    data={subjectsAvailableToAdd}
                    onFilteredData={handleFilteredData}
                    searchFields={searchFields}
                    searchPlaceholder="Buscar..."
                    onSearch={handleSearch}
                    searchShortcutKey={searchShortcutKey}
                    filterValues={filters}
                    onFilterChange={handleFilterChange}
                    onClear={handleClear}
                    clearShortcutKey={clearShortcutKey}
                />
                
                <Box>
                    <TableComponent
                        columns={getColumnsSubject()}
                        data={filteredData.length > 0 ? filteredData.filter(s => !subjectsInCurrentPlanIds.has(s.id)) : subjectsAvailableToAdd}
                        actions={getActionsSubject(handleCreateStudyPlan)}
                    />
                </Box>
            </Stack>
        </Box>
    );
};

