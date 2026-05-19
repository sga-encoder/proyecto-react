import * as Yup from "yup";
import { ColumnConfig } from "../../models/Components/tables/TableComponent";
import { Rubric } from "../../models/Pages/Rubric/Rubric";
import { Criterion } from "../../models/Pages/Rubric/Criterion";
import { Scale } from "../../models/Pages/Rubric/Scale";
import { PencilIcon, HorizontaLDots, EyeIcon, PlusIcon, FolderIcon, CheckLineIcon, TrashBinIcon } from "../../icons";
import { ActionConfig } from "../../models/Components/common/ActionButton";
import { Icon } from "../../components/ui/Icon";
import { FilterFieldConfig } from "../../models/Components/form/composite/FilterSection";
import { PageConfig } from "../../models/Components/form/core/FormComponent";
import StatusIcon from "../../components/ui/StatusIcon";
import InfoList from "../../components/ui/InfoList";
import { AlertIcon } from "../../icons";
import { CriterionScalesManager } from "../../components/rubric/CriterionScalesManager";

export const entityNameRubric = "Rúbrica";

export const getPagesActionsRubric = (
    handleCreate: () => void,
): ActionConfig[] => [
    {
        name: `Crear ${entityNameRubric}`,
        icon: <Icon icon={PlusIcon} size={4} />,
        onAction: handleCreate,
        shortcut: "A",
        variant: "primary",
    },
];

export const getFilterFieldsRubric = (): FilterFieldConfig[] => [];

export const getColumnsRubric = (): ColumnConfig[] => [
    { label: "Título", key: "title", type: "text" },
    { label: "Descripción", key: "description", type: "text" },
    {
        label: "Estado",
        key: "is_archived",
        type: "status",
        render: (row: Rubric) => ({
            status: !row.is_archived,
            textLogic: (s: boolean) => s ? "Activa" : "Archivada",
            statusLogic: (s: boolean) => s ? "success" : "error",
        })
    },
    {
        label: "Visibilidad",
        key: "is_public",
        type: "status",
        render: (row: Rubric) => ({
            status: row.is_public,
            textLogic: (s: boolean) => s ? "Pública" : "Privada",
            statusLogic: (s: boolean) => s ? "success" : "warning",
        })
    },
];

export const getColumnsRubricForFilter = (): ColumnConfig[] => [
    { label: "Título", key: "title", type: "text" },
    { label: "Descripción", key: "description", type: "text" },
    {
        label: "Estado",
        key: "is_archived",
        type: "status",
        render: (row: Rubric) => ({
            status: !row.is_archived,
            textLogic: (s: boolean) => s ? "Activa" : "Archivada",
            statusLogic: (s: boolean) => s ? "success" : "error",
        })
    },
    {
        label: "Visibilidad",
        key: "is_public",
        type: "status",
        render: (row: Rubric) => ({
            status: row.is_public,
            textLogic: (s: boolean) => s ? "Pública" : "Privada",
            statusLogic: (s: boolean) => s ? "success" : "warning",
        })
    },
];

export const getColumnsCriterion = (): ColumnConfig[] => [
    { label: "Nombre", key: "name", type: "text" },
    { label: "Descripción", key: "description", type: "text" },
    {
        label: "Peso (%)",
        key: "weight",
        type: "text",
        render: (row: Criterion) => `${row.weight}%`,
    },
];

export const getActionsCriterion = (
    handleUpdate: (row: Criterion) => void,
    handleDelete: (row: Criterion) => void,
): ActionConfig<Criterion>[] => [
    {
        shortcut: "e",
        icon: <Icon icon={PencilIcon} size={4} />,
        name: "Editar",
        onAction: (row) => handleUpdate(row),
    },
    {
        icon: <Icon icon={HorizontaLDots} size={4} />,
        shortcut: "o",
        actions: [
            {
                name: "Eliminar",
                shortcut: "d",
                icon: <Icon icon={EyeIcon} size={4} />,
                onAction: (row) => handleDelete(row),
            },
        ],
    },
];

export const getActionsRubric = (
    handleUpdate: (row: Rubric) => void,
    handleArchive: (row: Rubric) => void,
    handlePublish: (row: Rubric) => void,
    handleView: (row: Rubric) => void
): ActionConfig<Rubric>[] => [
    {
        shortcut: "e",
        icon: <Icon icon={PencilIcon} size={4} />,
        name: "Editar",
        onAction: (row) => handleUpdate(row),
    },
    {
        icon: <Icon icon={HorizontaLDots} size={4} />,
        shortcut: "o",
        actions: [
            {
                name: (row) => row.is_archived ? "Desarchivar" : "Archivar",
                shortcut: "a",
                icon: <Icon icon={FolderIcon} size={4} />,
                onAction: (row) => handleArchive(row),
            },
            {
                name: (row) => row.is_public ? "Despublicar" : "Publicar",
                shortcut: "p",
                icon: <Icon icon={CheckLineIcon} size={4} />,
                onAction: (row) => handlePublish(row),
            },
            {
                name: "Ver",
                shortcut: "v",
                icon: <Icon icon={EyeIcon} size={4} />,
                onAction: (row) => handleView(row),
            },
        ]
    },
];

export const getFormRubric = (): PageConfig[] => [
    {
        sections: [[
            {
                name: "title",
                label: "Título",
                type: "text",
                placeholder: "Ingrese el título de la rúbrica",
                validation: Yup.string().required("El título es requerido"),
            },

        ],[
            {
                name: "description",
                label: "Descripción",
                type: "textarea",
                placeholder: "Ingrese una descripción de la rúbrica",
                validation: Yup.string().required("La descripción es requerida"),
            },
        ]
        ],
    },
];

export const getCrudModalIconRubric = (item: Rubric) => (
    <StatusIcon isActive={!item?.is_archived} icon={<Icon icon={AlertIcon} />} />
);

export const getRenderItemInfoRubric = (item: Rubric) => (
    <InfoList items={[{ label: "Título", value: item?.title }]} />
);

export const getFormCriterion = (
    rubricId?: string,
    criteria: Criterion[] = [],
    currentCriterion?: Criterion | null
): PageConfig[] => {
    const otherCriteria = currentCriterion
        ? criteria.filter((c) => c.id !== currentCriterion.id)
        : criteria;
    const sum = otherCriteria.reduce((acc, c) => acc + (Number(c.weight) || 0), 0);
    const remaining = 100 - sum;

    const options = [];
    for (let w = 5; w <= remaining; w += 5) {
        options.push({ value: w, label: `${w}%` });
    }

    return [
        {
            title: "Datos del Criterio",
            sections: [
                [
                    {
                        name: "name",
                        label: "Nombre",
                        type: "text",
                        placeholder: "Ej: Claridad conceptual",
                        validation: Yup.string().required("El nombre es requerido"),
                    },
                ],
                [
                    {
                        name: "description",
                        label: "Descripción",
                        type: "textarea",
                        placeholder: "Describe qué evalúa este criterio...",
                        validation: Yup.string().required("La descripción es requerida"),
                    },
                ],
                [
                    {
                        name: "weight",
                        label: "Peso (%)",
                        type: "select",
                        options: options,
                        placeholder: "Seleccione el peso",
                        validation: Yup.number()
                            .typeError("Debe seleccionar un porcentaje")
                            .required("El peso es requerido"),
                    },
                    {
                        name: "rubric_id",
                        type: "hidden",
                        value: rubricId,
                    },
                ],
            ],
        },
        {
            title: "Escalas de Calificación",
            sections: [
                [
                    {
                        type: "switcher",
                        name: "scale_type",
                        label: "Tipo de Escala",
                        defaultValue: "default",
                        options: [
                            {
                                label: "📋 Usar una Predeterminada",
                                value: "default",
                                form: <CriterionScalesManager type="default" />
                            },
                            {
                                label: "🛠️ Crear con Escala",
                                value: "custom",
                                form: <CriterionScalesManager type="custom" />
                            }
                        ]
                    },
                    {
                        name: "scales",
                        type: "hidden",
                        validation: Yup.array()
                            .min(2, "Debe haber mínimo dos escalas de calificación para poder guardar el criterio.")
                            .max(5, "No puede haber más de cinco escalas de calificación.")
                            .required("Debe haber mínimo dos escalas de calificación")
                    }
                ]
            ]
        }
    ];
};

export const getFormScale = (): PageConfig[] => [
    {
        sections: [
            [
                {
                    name: "name",
                    label: "Nombre de la Escala",
                    type: "text",
                    placeholder: "Ej: Excelente, Bueno, Aceptable...",
                    validation: Yup.string().required("El nombre es requerido"),
                },
                {
                    name: "value",
                    label: "Puntaje / Valor",
                    type: "number",
                    placeholder: "Ej: 100",
                    validation: Yup.number()
                        .typeError("Debe ser un número")
                        .min(0, "Mínimo 0")
                        .max(100, "Máximo 100")
                        .required("El puntaje es requerido"),
                }
            ],
            [
                {
                    name: "description",
                    label: "Descripción",
                    type: "textarea",
                    placeholder: "Describe los criterios para esta escala...",
                }
            ]
        ]
    }
];

// ── Escala: columnas y acciones de tabla ──────────────────────────────────────

export const getColumnsScale = (): ColumnConfig[] => [
    { label: "Nombre", key: "name", type: "text" },
    { label: "Descripción", key: "description", type: "text" },
    {
        label: "Puntaje / Valor",
        key: "value",
        type: "text",
        render: (row: Scale) => `${row.value}%`,
    },
];

export const getActionsScale = (
    handleEdit: (row: Scale) => void,
    handleDelete: (row: Scale) => void,
): ActionConfig<Scale>[] => [
    {
        name: "Editar",
        icon: <Icon icon={PencilIcon} />,
        onAction: handleEdit,
    },
    {
        name: "Eliminar",
        icon: <Icon icon={TrashBinIcon} />,
        variant: "danger",
        onAction: handleDelete,
    },
];

// ── Modal para nombrar una plantilla de escalas (reemplaza el prompt nativo) ──

export const getFormTemplateName = (): PageConfig[] => [
    {
        sections: [
            [
                {
                    name: "templateName",
                    label: "Nombre de la Plantilla",
                    type: "text",
                    placeholder: "Ej: Escala para Proyectos",
                    validation: Yup.string()
                        .trim()
                        .required("El nombre de la plantilla es requerido"),
                },
            ],
        ],
    },
];
