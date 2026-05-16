import React from "react";
import FilterSection from "../../../components/form/composite/FilterSection";
import TableComponent from "../../../components/tables/TableComponent";
import { PlusIcon } from "../../../icons";
import { getColumnsAvailableGroupsForEnrollments } from "../../../constants/management/enrollmentsConfig";
import { Subject } from "../../../models/Pages/Academic/Subject";
import Box from "../../ui/layout/Box";
import Stack from "../../ui/layout/Stack";
import Flex from "../../ui/layout/Flex";
import Heading from "../../ui/typography/Heading";
import IconBox from "../../ui/dataDisplay/IconBox";
import { Icon } from "../../ui/Icon";
import { Group } from "../../../models/Pages/Academic/Group";

interface AvailableGroupsProps {
    filteredData: any[];
    filters: any;
    isStudentSelected: boolean;
    onAdd: (group: Group) => void;
    handleFilteredData: (data: any[]) => void;
    handleSearch: (query: string) => void;
    handleFilterChange: (name: string, value: string) => void;
    handleClear: () => void;
    data: any[];
    subjects: Subject[];
}

export const AvailableGroups: React.FC<AvailableGroupsProps> = ({
    filteredData,
    filters,
    onAdd,
    handleFilteredData,
    handleSearch,
    handleFilterChange,
    handleClear,
    data,
    subjects
}) => {
    // Enriquecer datos con información de la materia para la búsqueda y visualización
    const enrichedData = React.useMemo(() => {
        return data.map(g => ({
            ...g,
            subject: subjects.find(s => s.id === g.subject_id)
        }));
    }, [data, subjects]);

    // Lo mismo para los datos filtrados
    const enrichedFilteredData = React.useMemo(() => {
        return filteredData.map(g => ({
            ...g,
            subject: subjects.find(s => s.id === g.subject_id)
        }));
    }, [filteredData, subjects]);

    const searchFields = ["group_code", "name", (g: any) => g.subject?.name ?? "", "study_plans"];

    const columns = React.useMemo(() => getColumnsAvailableGroupsForEnrollments(), []);

    const actions = React.useMemo(() => [
        {
            icon: <Icon icon={PlusIcon} size={4} />,
            onAction: (row: Group) => onAdd(row),
            variant: "primary" as const,
        }
    ], [onAdd]);

    return (
        <Box lgW="35%" position="sticky" top={6}>
            <Stack spacing={6}>
                <Flex variant="row-sm">
                    <IconBox
                        variant="brand"
                        icon={<Icon icon={PlusIcon} size={5} color="brand-600" darkColor="brand-400" />}
                    />
                    <Heading level={3}>
                        Grupos Disponibles
                    </Heading>
                </Flex>

                <FilterSection
                    data={enrichedData}
                    onFilteredData={handleFilteredData}
                    searchFields={searchFields}
                    searchPlaceholder="Buscar materias..."
                    onSearch={handleSearch}
                    filterValues={filters}
                    onFilterChange={handleFilterChange}
                    onClear={handleClear}
                />

                <Box>
                    <TableComponent
                        columns={columns}
                        data={enrichedFilteredData}
                        actions={actions}
                    />
                </Box>
            </Stack>
        </Box>
    );
};
