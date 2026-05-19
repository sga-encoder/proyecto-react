import React, { useMemo } from "react";
import FilterSection from "../form/composite/FilterSection";
import Surface from "../ui/layout/Surface";
import Box from "../ui/layout/Box";
import Flex from "../ui/layout/Flex";
import Stack from "../ui/layout/Stack";
import Heading from "../ui/typography/Heading";
import Text from "../ui/typography/Text";
import ActionButton from "../common/ActionButton";
import UserAvatar from "../common/UserAvatar";
import Divider from "../ui/layout/Divider";
import { Icon } from "../ui/Icon";
import { AngleLeftIcon, AngleRightIcon, BoltIcon } from "../../icons";
import { getStudentColumns } from "../../constants/mycourses/gradeConfig";
import { GradePhaseProps } from "../../models/Components/mycourses/GradePhaseProps";

export const StudentListPhase: React.FC<GradePhaseProps> = ({ manager }) => {
  const { state, setState, groupStudents } = manager;
  
  const studentColumns = useMemo(() => getStudentColumns(state, setState), [state, setState]);

  if (!state.selectedEvaluationId || !state.detailedRubric) return null;

  return (
    <Surface variant="card" className="p-0 overflow-hidden">
      <FilterSection
        id="student-list-phase-filter"
        isAlwaysOpen={true}
        hideClearButton={true}
        onClear={() => setState({ selectedStudent: null })}
        filterFields={[
          {
            type: "table",
            name: "student_id",
            label: !state.selectedStudent ? "Seleccione un estudiante para comenzar a calificar" : undefined,
            subType: "radio",
            rowKey: "id",
            data: groupStudents,
            columns: studentColumns as any,
            filterConfig: {
                searchPlaceholder: "Buscar estudiante por nombre, código o identificación...",
                searchFields: [(u: any) => `${u.profile?.first_name ?? ""} ${u.profile?.last_name ?? ""}`, "code", "email", (u: any) => u.profile?.identification ?? ""],
            },
            renderSelected: (row: any, onClear: () => void) => {
                const currentIndex = groupStudents.findIndex(s => String(s.id) === String(row.id));
                const hasPrevious = currentIndex > 0;
                const hasNext = currentIndex >= 0 && currentIndex < groupStudents.length - 1;

                return (
                <Box px={6} py={5} fullWidth>
                    <Flex justify="between" align="center" gap={8} className="flex-wrap">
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
                        <div className="hidden lg:block">
                            <Divider orientation="vertical" h={10} />
                        </div>

                        {/* Bloques de info horizontal */}
                        <Flex gap={8} align="center" flex={1} justify="start" className="flex-wrap">
                            <Stack spacing={0}>
                                <Text color="gray-400" size="xs">Correo electrónico</Text>
                                <Text size="sm" weight="medium">{row.email}</Text>
                            </Stack>

                            {row.profile?.identification && (
                                <>
                                    <div className="hidden sm:block"><Divider orientation="vertical" h={8} /></div>
                                    <Stack spacing={0}>
                                        <Text color="gray-400" size="xs">Identificación</Text>
                                        <Text size="sm" weight="medium">{row.profile.identification}</Text>
                                    </Stack>
                                </>
                            )}
                        </Flex>

                        {/* Acciones de Navegación Rápida */}
                        <Flex gap={3} align="center" className="w-full sm:w-auto justify-center sm:justify-end mt-4 sm:mt-0">
                            <ActionButton
                                action={{
                                    name: "Anterior",
                                    variant: "outline",
                                    icon: <Icon icon={AngleLeftIcon} size={4} />,
                                    onAction: () => {
                                        if (hasPrevious) setState({ selectedStudent: groupStudents[currentIndex - 1] });
                                    },
                                    disabled: !hasPrevious,
                                }}
                                context={{}}
                            />
                            <ActionButton
                                action={{
                                    name: "Cambiar",
                                    variant: "primary",
                                    icon: <Icon icon={BoltIcon} size={4} />,
                                    onAction: onClear,
                                }}
                                context={{}}
                            />
                            <ActionButton
                                action={{
                                    name: "Siguiente",
                                    variant: "outline",
                                    icon: <Icon icon={AngleRightIcon} size={4} />,
                                    onAction: () => {
                                        if (hasNext) setState({ selectedStudent: groupStudents[currentIndex + 1] });
                                    },
                                    disabled: !hasNext,
                                }}
                                context={{}}
                            />
                        </Flex>
                    </Flex>
                </Box>
                );
            }
          } as any
        ]}
        filterValues={{ student_id: state.selectedStudent?.id ?? "" }}
        onFilterChange={(name, value) => {
          if (name === "student_id") {
             const student = groupStudents.find(s => String(s.id) === String(value));
             if (student) setState({ selectedStudent: student });
             else setState({ selectedStudent: null });
          }
        }}
      />
    </Surface>
  );
};
