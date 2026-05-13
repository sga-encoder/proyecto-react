import * as Yup from "yup";
import { StudyPlan } from "../../models/Pages/Academic/StudyPlan";
import { Subject } from "../../models/Pages/Academic/Subject";
import { ActionConfig } from "../../models/Components/common/ActionButton";
import { ColumnConfig } from "../../models/Components/tables/TableComponent";
import { PlusIcon, PencilIcon, TrashBinIcon } from "../../icons";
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

export const getColumnsStudyPlan = (subjects: Subject[]): ColumnConfig[] => [
    { label: "Semestre Sugerido", key: "suggested_semester", type: "text" },
    { label: "Código", key: "code", type: "text",
        render: (row: StudyPlan['subject'][number]) => {
            const subject = subjects.find((s) => s.id === row.id);
            return subject ? subject.code : "N/A";
        }
    },
    { label: "Asignatura", key: "subjectName", type: "text",
        render: (row: StudyPlan['subject'][number]) => {
            const subject = subjects.find((s) => s.id === row.id);
            return subject ? subject.name : "N/A";
        }
    },
    {
        label: "Créditos", key: "credits", type: "text",
        render: (row: StudyPlan['subject'][number]) => {
            const subject = subjects.find((s) => s.id === row.id);
            return subject ? subject.credits : "N/A";
        }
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
    onEdit: (item: StudyPlan['subject'][number]) => void,
    onDelete: (item: StudyPlan['subject'][number]) => void
): ActionConfig<StudyPlan['subject'][number]>[] => [
    {
        shortcut: "e",
        icon: <Icon icon={PencilIcon} size={4} />,
        onAction: (row) => onEdit(row),
    },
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

export const getformUpdateCreateStudyPlanItem = (
    subjectOptions: { label: string, value: string }[],
    isPreloaded: boolean,
    selectedSubjectCredits: number = 0
): PageConfig[] => [
    {
        title: "Datos de la Asignatura en el Plan de Estudios",
        sections: [
            [
                { type: "hidden", name: "name" },
                { type: "hidden", name: "year" },
                { type: "hidden", name: "career_id" },
                { type: "hidden", name: "is_published" }
            ],
            [
                {
                    type: "select",
                    name: "id",
                    label: "Asignatura",
                    placeholder: "Selecciona una asignatura",
                    options: subjectOptions,
                    validation: Yup.string().required("La asignatura es requerida"),
                    disabled: isPreloaded,
                    hidden: isPreloaded,
                },
            ],
            [
                {
                    type: "number",
                    name: "suggested_semester",
                    label: "Semestre Sugerido",
                    placeholder: "Ej. 3",
                    validation: Yup.number().min(1, "El semestre sugerido debe ser mayor a 0").required("El semestre sugerido es requerido")
                },
                {
                    type: "number",
                    name: "credits",
                    label: "Créditos",
                    placeholder: "Ej. 3",
                    disabled: true,
                    hidden: isPreloaded,
                    value: selectedSubjectCredits,
                    validation: Yup.number().min(1, "Los créditos deben ser mayor a 0").required("Los créditos son requeridos")
                }
            ],
        ],
    }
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
