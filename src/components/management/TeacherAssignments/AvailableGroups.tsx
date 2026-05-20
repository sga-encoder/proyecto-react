import React, { useMemo } from "react";
import Box from "../../ui/layout/Box";
import Stack from "../../ui/layout/Stack";
import Flex from "../../ui/layout/Flex";
import Heading from "../../ui/typography/Heading";
import IconBox from "../../ui/dataDisplay/IconBox";
import { Icon } from "../../ui/Icon";
import FilterSection from "../../form/composite/FilterSection";
import TableComponent from "../../tables/TableComponent";
import { PlusIcon } from "../../../icons";
import { getColumnsTeacherGroups, getAvailableGroupActions } from "../../../constants/management/teacherAssignmentsConfig";
import { AvailableGroupsProps } from "../../../models/Components/management/TeacherAssignments/AvailableGroups";

export const AvailableGroups: React.FC<AvailableGroupsProps> = ({
    filteredData,
    filters,
    isTeacherSelected,
    onAdd,
    handleSearch,
    handleFilteredData,
    handleClear,
    data,
    subjects,
}) => {
    const enrichedData = useMemo(() => {
        return data.map(g => ({
            ...g,
            subject: subjects.find(s => s.id === g.subject_id)
        }));
    }, [data, subjects]);

    const enrichedFilteredData = useMemo(() => {
        // Intersect filteredData with data (available groups)
        const availableFiltered = filteredData.filter(item => data.some(g => g.id === item.id));
        return availableFiltered.map(g => ({
            ...g,
            subject: subjects.find(s => s.id === g.subject_id)
        }));
    }, [filteredData, data, subjects]);

    const searchFields = ["group_code", "name", (g: any) => g.subject?.name ?? ""];

    const columns = useMemo(() => getColumnsTeacherGroups(), []);

    const actions = useMemo(() => getAvailableGroupActions(onAdd, !isTeacherSelected), [onAdd, isTeacherSelected]);

    return (
        <Box className="flex-1 w-full lg:w-1/2">
            <Stack spacing={6}>
                <Flex variant="row-sm" bg="surface-paper" p={4}>
                    <IconBox
                        variant="brand"
                        icon={<Icon icon={PlusIcon} size={5} color="brand-600" darkColor="brand-400" />}
                    />
                    <Box>
                        <Heading level={3} size="sm">Grupos Disponibles</Heading>
                        <Box as="p" className="text-sm text-surface-text-muted mt-1">
                            Grupos pendientes por asignar
                        </Box>
                    </Box>
                </Flex>

                <FilterSection
                    data={enrichedData}
                    onFilteredData={handleFilteredData}
                    searchFields={searchFields}
                    searchPlaceholder="Buscar grupos..."
                    onSearch={handleSearch}
                    filterValues={filters}
                    onClear={handleClear}
                />

                <Box bg="surface-paper" p={4} rounded="md" borderWidth="1px" borderColor="surface-border">
                    <TableComponent
                        columns={columns}
                        data={enrichedFilteredData}
                        actions={actions}
                        pagination={true}
                        maxRows={5}
                        shortcutScope="available-table"
                    />
                </Box>
            </Stack>
        </Box>
    );
};
