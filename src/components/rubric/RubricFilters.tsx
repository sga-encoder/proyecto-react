import React from "react";
import FilterSection from "../form/composite/FilterSection";
import { getColumnsRubricForFilter } from "../../constants/rubric/rubricConfig";
import Box from "../ui/layout/Box";
import Flex from "../ui/layout/Flex";
import Heading from "../ui/typography/Heading";
import Text from "../ui/typography/Text";
import ActionButton from "../common/ActionButton";
import Stack from "../ui/layout/Stack";
import { Icon } from "../ui/Icon";
import { PlusIcon, PencilIcon, FolderIcon, CheckLineIcon, BoltIcon } from "../../icons";
import Divider from "../ui/layout/Divider";
import { Rubric } from "../../models/Pages/Rubric/Rubric";

interface RubricFiltersProps {
    rubrics: Rubric[];
    selectedRubricId: string;
    onSelectRubric: (rubricId: string) => void;
    onCreateRubric: () => void;
    onEditRubric: (row: Rubric) => void;
    onArchiveRubric: (row: Rubric) => void;
    onPublishRubric: (row: Rubric) => void;
}

export const RubricFilters: React.FC<RubricFiltersProps> = ({
    rubrics,
    selectedRubricId,
    onSelectRubric,
    onCreateRubric,
    onEditRubric,
    onArchiveRubric,
    onPublishRubric,
}) => {
    return (
        <FilterSection
            id="rubric-list-filters"
            isAlwaysOpen={true}
            hideClearButton={true}
            onClear={() => onSelectRubric("")}
            actions={[
                {
                    name: "Crear Rúbrica",
                    variant: "primary" as const,
                    icon: <Icon icon={PlusIcon} size={4} />,
                    onAction: onCreateRubric,
                    shortcut: "A",
                },
            ]}
            filterFields={[
                {
                    type: "table",
                    name: "rubric_id",
                    label: rubrics.length === 0 ? "No hay rúbricas disponibles aún" : undefined,
                    subType: "radio",
                    data: rubrics,
                    columns: getColumnsRubricForFilter(),
                    rowKey: "id",
                    filterConfig: {
                        searchPlaceholder: "Buscar rúbrica por título o descripción...",
                        searchFields: ["title", "description"],
                        onSearch: () => {},
                    },
                    actions: [
                        {
                            icon: <Icon icon={PencilIcon} size={4} />,
                            name: "Editar",
                            onAction: (row: Rubric) => onEditRubric(row),
                        },
                        {
                            icon: <Icon icon={FolderIcon} size={4} />,
                            name: "Opciones",
                            actions: [
                                {
                                    icon: <Icon icon={FolderIcon} size={4} />,
                                    name: (row: Rubric) => row.is_archived ? "Desarchivar" : "Archivar",
                                    onAction: (row: Rubric) => onArchiveRubric(row),
                                },
                                {
                                    icon: <Icon icon={CheckLineIcon} size={4} />,
                                    name: (row: Rubric) => row.is_public ? "Despublicar" : "Publicar",
                                    onAction: (row: Rubric) => onPublishRubric(row),
                                },
                            ],
                        },
                    ],
                    pagination: true,

                    /* ── Vista al seleccionar una rúbrica ── */
                    renderSelected: (row: Rubric, onClear: () => void) => (
                        <Box px={6} py={5} fullWidth>
                            <Flex justify="between" align="center" gap={8}>

                                {/* Título + descripción */}
                                <Stack spacing={0}>
                                    <Heading level={3}>{row.title}</Heading>
                                    <Text color="gray-500" size="sm">{row.description}</Text>
                                </Stack>

                                <Divider orientation="vertical" h={10} />

                                {/* Bloques de info */}
                                <Flex gap={8} align="center" flex={1} justify="start">
                                    <Stack spacing={0}>
                                        <Text color="gray-400" size="xs">Estado</Text>
                                        <Text
                                            size="sm"
                                            weight="medium"
                                            color={row.is_archived ? "error" : "success"}
                                        >
                                            {row.is_archived ? "Archivada" : "Activa"}
                                        </Text>
                                    </Stack>

                                    <Divider orientation="vertical" h={8} />

                                    <Stack spacing={0}>
                                        <Text color="gray-400" size="xs">Visibilidad</Text>
                                        <Text
                                            size="sm"
                                            weight="medium"
                                            color={row.is_public ? "success" : "warning"}
                                        >
                                            {row.is_public ? "Pública" : "Privada"}
                                        </Text>
                                    </Stack>
                                </Flex>

                                {/* Acciones */}
                                <Flex gap={3} align="center">
                                    <ActionButton
                                        action={{
                                            name: "Editar",
                                            variant: "outline" as const,
                                            icon: <Icon icon={PencilIcon} size={4} />,
                                            onAction: () => onEditRubric(row),
                                        }}
                                        context={{}}
                                    />
                                    <ActionButton
                                        action={{
                                            name: row.is_archived ? "Desarchivar" : "Archivar",
                                            variant: "outline" as const,
                                            icon: <Icon icon={FolderIcon} size={4} />,
                                            onAction: () => onArchiveRubric(row),
                                        }}
                                        context={{}}
                                    />
                                    <ActionButton
                                        action={{
                                            name: row.is_public ? "Despublicar" : "Publicar",
                                            variant: "outline" as const,
                                            icon: <Icon icon={CheckLineIcon} size={4} />,
                                            onAction: () => onPublishRubric(row),
                                        }}
                                        context={{}}
                                    />
                                    <ActionButton
                                        action={{
                                            name: "Cambiar Rúbrica",
                                            variant: "primary" as const,
                                            icon: <Icon icon={BoltIcon} size={4} />,
                                            onAction: onClear,
                                        }}
                                        context={{}}
                                    />
                                </Flex>

                            </Flex>
                        </Box>
                    ),
                } as any,
            ]}
            filterValues={{ rubric_id: selectedRubricId }}
            onFilterChange={(name, value) => {
                if (name === "rubric_id") {
                    onSelectRubric(value ?? "");
                }
            }}
        />
    );
};
