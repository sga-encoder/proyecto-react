import React, { useState, useMemo } from "react";
import Box from "../../ui/layout/Box";
import Stack from "../../ui/layout/Stack";
import Flex from "../../ui/layout/Flex";
import Heading from "../../ui/typography/Heading";
import IconBox from "../../ui/dataDisplay/IconBox";
import { Icon } from "../../ui/Icon";
import FilterSection from "../../form/composite/FilterSection";
import TableComponent from "../../tables/TableComponent";
import { TrashBinIcon } from "../../../icons";
import { getColumnsTeacherGroups, getAssignedGroupActions } from "../../../constants/management/teacherAssignmentsConfig";
import { AssignedGroupsProps } from "../../../models/Components/management/TeacherAssignments/AssignedGroups";

export const AssignedGroups: React.FC<AssignedGroupsProps> = ({
    workingGroups,
    subjects,
    teacherName,
    onRemove,
}) => {
    const [searchTerm, setSearchTerm] = useState("");
    const [filteredData, setFilteredData] = useState<any[]>([]);

    const enrichedData = useMemo(() => {
        return workingGroups.map(g => ({
            ...g,
            subject: subjects.find(s => s.id === g.subject_id)
        }));
    }, [workingGroups, subjects]);

    const searchFields = ["group_code", "name", (g: any) => g.subject?.name ?? ""];

    const columns = useMemo(() => getColumnsTeacherGroups(), []);

    const actions = useMemo(() => getAssignedGroupActions(onRemove), [onRemove]);

    return (
        <Box className="flex-1 w-full lg:w-1/2">
            <Stack spacing={6}>
                <Flex variant="row-sm" bg="surface-paper" p={4}>
                    <IconBox
                        variant="error"
                        icon={<Icon icon={TrashBinIcon} size={5} color="danger-600" darkColor="danger-400" />}
                    />
                    <Box>
                        <Heading level={3} size="sm">Grupos Asignados</Heading>
                        <Box as="p" className="text-sm text-surface-text-muted mt-1">
                            Carga académica de {teacherName || "este docente"}
                        </Box>
                    </Box>
                </Flex>

                <FilterSection
                    data={enrichedData}
                    onFilteredData={setFilteredData}
                    searchFields={searchFields}
                    searchPlaceholder="Filtrar grupos asignados..."
                    onSearch={(term) => setSearchTerm(term)}
                    filterValues={{ search: searchTerm }}
                    onClear={() => setSearchTerm("")}
                />

                <Box bg="surface-paper" p={4} rounded="md" borderWidth="1px" borderColor="surface-border">
                    <TableComponent
                        columns={columns}
                        data={filteredData.length > 0 || searchTerm ? filteredData : enrichedData}
                        actions={actions}
                        pagination={true}
                        maxRows={5}
                        shortcutScope="current-table"
                    />
                </Box>
            </Stack>
        </Box>
    );
};
