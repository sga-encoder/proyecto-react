import React from "react";
import FilterSection from "../../form/composite/FilterSection";
import { getColumnsAllStudentsForEnrollments } from "../../../constants/management/enrollmentsConfig";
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
import SelectTypeInputs from "../../form/composite/SelectTypeInputs";

interface EnrollmentsFiltersProps {
    students: any[];
    selectedStudent: string;
    registrations: any[];
    selectedCareerId: string;
    onFilterChange: (name: string, value: string) => void;
    onCareerChange: (id: string) => void;
}

export const EnrollmentsFilters: React.FC<EnrollmentsFiltersProps> = ({
    students,
    selectedStudent,
    registrations,
    selectedCareerId,
    onFilterChange,
    onCareerChange,
}) => {
    const careerOptions = React.useMemo(() => 
        registrations.map(reg => ({
            label: reg.career?.name || "Carrera desconocida",
            value: reg.career?.id
        }))
    , [registrations]);
    return (
        <FilterSection
            id="student-enrollment-filters"
            onClear={() => onFilterChange("student_id", "")}
            isAlwaysOpen={true}
            hideClearButton={true}
            filterFields={[
                {
                    type: "table",
                    name: "student_id",
                    label: !selectedStudent ? "Seleccione un estudiante para comenzar" : undefined,
                    subType: "radio",
                    data: students,
                    columns: getColumnsAllStudentsForEnrollments(),
                    filterConfig: {
                        searchPlaceholder: "Buscar estudiante por nombre, código o identificación...",
                        searchFields: [(u: any) => `${u.profile?.first_name ?? ""} ${u.profile?.last_name ?? ""}`, "code", "email", (u: any) => u.profile?.identification ?? ""],
                        onSearch: () => {},
                    },
                    renderSelected: (row: any, onClear: () => void) => (
                        <Box px={6} py={5} fullWidth>
                            <Flex justify="between" align="center" gap={8}>
                                {/* Avatar + nombre */}
                                <Flex gap={4} align="center">
                                    <UserAvatar seed={row.email} size={14} />
                                    <Stack spacing={0}>
                                        <Heading level={3}>
                                            {row.profile?.first_name} {row.profile?.last_name}
                                        </Heading>
                                        <Text color="gray-500" size="sm">{row.code}</Text>
                                    </Stack>
                                </Flex>

                                {/* Separador */}
                                <Divider orientation="vertical" h={10} />

                                {/* Bloques de info horizontal */}
                                <Flex gap={8} align="center" flex={1} justify="start">
                                    <Stack spacing={0}>
                                        <Text color="gray-400" size="xs">Correo electrónico</Text>
                                        <Text size="sm" weight="medium">{row.email}</Text>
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

                                 {/* Acción */}
                                 <Flex gap={3} align="center">
                                    {careerOptions.length > 1 && (
                                        <Box w="64">
                                            <SelectTypeInputs
                                                type="select"
                                                options={careerOptions}
                                                value={selectedCareerId}
                                                onChange={onCareerChange}
                                                placeholder="Seleccionar carrera"
                                            />
                                        </Box>
                                    )}
                                    <ActionButton
                                        action={{
                                            name: "Cambiar Estudiante",
                                            variant: "primary",
                                            icon: <Icon icon={BoltIcon} size={4} />,
                                            onAction: onClear,
                                        }}
                                        context={{}}
                                    />
                                 </Flex>
                            </Flex>
                        </Box>
                    )
                } as any
            ]}
            filterValues={{
                student_id: selectedStudent
            }}
            onFilterChange={onFilterChange}
        />
    );
};
