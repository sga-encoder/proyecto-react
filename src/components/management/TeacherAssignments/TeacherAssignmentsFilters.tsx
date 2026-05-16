import React from "react";
import FilterSection from "../../form/composite/FilterSection";
import { TeacherAssignmentsFiltersProps } from "../../../models/Components/management/TeacherAssignments/TeacherAssignmentsFilters";
import { getColumnsTeachersForAssignment } from "../../../constants/management/teacherAssignmentsConfig";
import Box from "../../ui/layout/Box";
import Flex from "../../ui/layout/Flex";
import Heading from "../../ui/typography/Heading";
import Text from "../../ui/typography/Text";
import ActionButton from "../../common/ActionButton";
import UserAvatar from "../../common/UserAvatar";
import Stack from "../../ui/layout/Stack";
import { Icon } from "../../ui/Icon";
import { BoltIcon } from "../../../icons";
import Divider from "../../ui/layout/Divider";

export const TeacherAssignmentsFilters: React.FC<TeacherAssignmentsFiltersProps> = ({
    teachers,
    selectedTeacher,
    onFilterChange,
}) => {
    return (
        <FilterSection
            id="teacher-assignment-filters"
            onClear={() => onFilterChange("teacher_id", "")}
            isAlwaysOpen={true}
            hideClearButton={true}
            filterFields={[
                {
                    type: "table",
                    name: "teacher_id",
                    label: !selectedTeacher ? "Seleccione un docente para gestionar sus grupos" : undefined,
                    subType: "radio",
                    data: teachers,
                    rowKey: "profile.id",
                    columns: getColumnsTeachersForAssignment(),
                    filterConfig: {
                        searchPlaceholder: "Buscar docente por nombre, código o identificación...",
                        searchFields: [
                            (u: any) => `${u.profile?.first_name ?? ""} ${u.profile?.last_name ?? ""}`, 
                            "code", 
                            "email", 
                            (u: any) => u.profile?.identification ?? ""
                        ],
                        onSearch: () => {},
                    },
                    renderSelected: (row: any, onClear: () => void) => (
                        <Box px={6} py={5} fullWidth>
                            <Flex justify="between" align="center" gap={8}>
                                <Flex gap={4} align="center">
                                    <UserAvatar seed={row.email} size={14} />
                                    <Stack spacing={0}>
                                        <Heading level={3}>
                                            {row.profile?.first_name} {row.profile?.last_name}
                                        </Heading>
                                        <Text color="gray-500" size="sm">{row.code}</Text>
                                    </Stack>
                                </Flex>

                                <Divider orientation="vertical" h={10} />

                                <Flex gap={8} align="center" flex={1} justify="start">
                                    <Stack spacing={0}>
                                        <Text color="gray-400" size="xs">Especialidad</Text>
                                        <Text size="sm" weight="medium">{row.profile?.specialty || "No definida"}</Text>
                                    </Stack>

                                    {row.profile?.identification && (
                                        <>
                                            <Divider orientation="vertical" h={8} />
                                            <Stack spacing={0}>
                                                <Text color="gray-400" size="xs">Identificación</Text>
                                                <Text size="sm" weight="medium">{row.profile.identification}</Text>
                                            </Stack>
                                        </>
                                    )}

                                    {row.profile?.phone && (
                                        <>
                                            <Divider orientation="vertical" h={8} />
                                            <Stack spacing={0}>
                                                <Text color="gray-400" size="xs">Teléfono</Text>
                                                <Text size="sm" weight="medium">{row.profile.phone}</Text>
                                            </Stack>
                                        </>
                                    )}
                                </Flex>

                                <ActionButton
                                    action={{
                                        name: "Cambiar Docente",
                                        variant: "primary",
                                        icon: <Icon icon={BoltIcon} size={4} />,
                                        onAction: onClear,
                                    }}
                                    context={{}}
                                />
                            </Flex>
                        </Box>
                    )
                } as any
            ]}
            filterValues={{
                teacher_id: selectedTeacher
            }}
            onFilterChange={onFilterChange}
        />
    );
};
