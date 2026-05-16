import * as Yup from "yup";
import { StudyPlan } from "../../models/Pages/Academic/StudyPlan";
import { Subject } from "../../models/Pages/Academic/Subject";
import { ActionConfig } from "../../models/Components/common/ActionButton";
import { ColumnConfig } from "../../models/Components/tables/TableComponent";
import { PlusIcon, TrashBinIcon } from "../../icons";
import { Icon } from "../../components/ui/Icon";
import { PageConfig } from "../../models/Components/form/core/FormComponent";
import { AlertIcon } from "../../icons";

export const entityNameStudyPlan = "Plan de Estudios";

export const getCrudModalIconStudyPlanPublish = () => <Icon icon={AlertIcon} size={10} color="warning-600" darkColor="warning-400" />;
export const getCrudModalIconStudyPlanDelete = () => <Icon icon={TrashBinIcon} size={10} color="error-500" />;



export const getColumnsSubject = (): ColumnConfig[] => [
    { label: "Código", key: "code", type: "text" },
    { label: "Nombre", key: "name", type: "text" },
    { label: "Creditos", key: "credits", type: "text" },
];

export const getColumnsStudyPlan = (): ColumnConfig[] => [
    {
        label: "Código", key: "code", type: "text"
    },
    {
        label: "Asignatura", key: "name", type: "text"
    },
    {
        label: "Créditos", key: "credits", type: "text"
    },
];

export const getActionsSubject = (onAdd: (subject: Subject) => void): ActionConfig<Subject>[] => [
    {
        shortcut: "a",
        icon: <Icon icon={PlusIcon} size={4} />,
        onAction: (row) => onAdd(row),
    },
];

export const getActionsStudyPlan = (
    onDelete: (item: StudyPlan['subject'][number]) => void
): ActionConfig<StudyPlan['subject'][number]>[] => [
        {
            shortcut: "x",
            icon: <Icon icon={TrashBinIcon} size={4} />,
            onAction: (row) => onDelete(row),
        }
    ];

/** CONFIGURACIONES DE FORMULARIOS **/

export const getformCreateStudyPlan = (): PageConfig[] => [
    {
        sections: [
            [
                {
                    type: "text",
                    name: "name",
                    label: "Nombre del Plan",
                    placeholder: "Ej. Plan 2024-1",
                    validation: Yup.string().required("Ingresa un nombre para el plan"),
                },
            ],
            [
                {
                    type: "number",
                    name: "year",
                    label: "Año del Plan",
                    placeholder: "Ej. 2025",
                    validation: Yup.string().required("Selecciona un año"),
                },
            ],
        ],
    },
];

export const getformRenameStudyPlan = (currentPlanName: string): PageConfig[] => [
    {
        title: `Renombrar planes: ${currentPlanName}`,
        sections: [
            [
                {
                    type: "text",
                    name: "newName",
                    label: "Nuevo Nombre",
                    placeholder: "Ingresa el nuevo nombre...",
                    validation: Yup.string()
                        .required("El nuevo nombre es requerido")
                        .min(3, "El nombre debe tener al menos 3 caracteres"),
                },
            ],
        ],
    },
];

export const getformPublishStudyPlan = (
    currentPlanName: string,
    years: number[],
    isPublished: boolean
): PageConfig[] => [
        {
            title: `Plan Actual: ${currentPlanName}`,
            sections: [
                [
                    {
                        type: "select",
                        name: "publishYear",
                        label: "Selecciona Año a Publicar",
                        placeholder: "Selecciona un año",
                        options: (() => {
                            const currentYear = new Date().getFullYear();
                            const maxYear = years.length > 0 ? Math.max(...years) : 0;
                            const finalYears = [...years];
                            if (maxYear < currentYear) finalYears.push(currentYear);
                            return Array.from(new Set(finalYears))
                                .sort((a, b) => b - a)
                                .map(y => ({ label: y.toString(), value: y.toString() }));
                        })(),
                        validation: Yup.string().required("Selecciona un año"),
                        hidden: isPublished
                    },
                ],
            ],
        },
    ];
