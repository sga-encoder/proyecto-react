import * as Yup from "yup";
import { Rubric } from "../../models/Pages/Rubric/Rubric";
import { getColumnsRubric } from "../rubric/rubricConfig";
import { ColumnConfig } from "../../models/Components/tables/TableComponent";
import { Evaluation } from "../../models/Pages/Evaluation/Evaluation";
import { PencilIcon, HorizontaLDots, EyeIcon, PlusIcon } from "../../icons";
import { ActionConfig } from "../../models/Components/common/ActionButton";
import { Icon } from "../../components/ui/Icon";
import { FilterFieldConfig } from "../../models/Components/form/composite/FilterSection";
import { PageConfig } from "../../models/Components/form/core/FormComponent";
import StatusIcon from "../../components/ui/StatusIcon";
import InfoList from "../../components/ui/InfoList";
import { AlertIcon } from "../../icons";

export const entityNameEvaluation = "Evaluation";

export const getPagesActionsEvaluation = (
    handleCreate: () => void,
): ActionConfig[] => [
    {
        name: `Agregar ${entityNameEvaluation}`,
        icon: <Icon icon={PlusIcon} size={4} />,
        onAction: handleCreate,
        shortcut: "A",
        variant: "primary",
    },
];

export const getFilterFieldsEvaluation = (): FilterFieldConfig[] => [];

export const getColumnsEvaluation = (rubrics: Rubric[]): ColumnConfig[] => [
    { label: "Nombre", key: "name", type: "text" },
    { label: "Descripción", key: "description", type: "text" },
    { 
        label: "Peso", 
        key: "weight", 
        type: "text", 
        render: (row: Evaluation) => {
            return `${row.weight}%` 
        }
    },
    { 
        label: "Rúbrica", 
        key: "rubric", 
        type: "text", 
        render: (row: Evaluation) => rubrics.find((r: Rubric) => r.id === row.rubric_id)?.title || "Sin rúbrica" 
    },
];

export const getActionsEvaluation = (
    handleUpdate: (row: Evaluation) => void,
    handleView: (row: Evaluation) => void
): ActionConfig<Evaluation>[] => [
    {
        shortcut: "e",
        icon: <Icon icon={PencilIcon} size={4} />,
        onAction: (row) => handleUpdate(row),
    },
    {
        icon: <Icon icon={HorizontaLDots} size={4} />,
        shortcut: "o",
        actions: [
            {
                name: "Ver",
                shortcut: "v",
                icon: <Icon icon={EyeIcon} size={4} />,
                onAction: (row) => handleView(row),
            }
        ]
    },
];

export const getFormEvaluation = (
    rubrics: Rubric[],
    remainingWeight: number,
    isLockedFields?: boolean,
    currentWeight?: number
): PageConfig[] => {
    const options = [];
    const maxWeight = isLockedFields && currentWeight ? Math.max(remainingWeight, currentWeight) : remainingWeight;
    for (let w = 5; w <= maxWeight; w += 5) {
        options.push({ value: w, label: `${w}%` });
    }
    if (currentWeight && !options.some(opt => opt.value === currentWeight)) {
        options.push({ value: currentWeight, label: `${currentWeight}%` });
    }

    return [
        {
            title: "Datos de la Evaluación",
            sections: [
                [
                    { type: "hidden", name: "subject_id" },
                    { type: "hidden", name: "group_id" },
                    {
                        type: "text",
                        name: "name",
                        label: "Nombre",
                        placeholder: "Ej. Examen Parcial 1",
                        validation: Yup.string().required("El nombre es requerido")
                    },
                    {
                        type: "select",
                        name: "weight",
                        label: "Peso (%)",
                        options: options,
                        placeholder: "Seleccione el peso",
                        disabled: isLockedFields,
                        validation: Yup.number()
                            .typeError("Debe seleccionar un porcentaje")
                            .required("El peso es requerido")
                    }
                ],
                [
                    {
                        type: "textarea",
                        name: "description",
                        label: "Descripción",
                        placeholder: "Descripción de la evaluación...",
                        rows: 3,
                        validation: Yup.string().required("La descripción es requerida")
                    }
                ],
            ]
        },
    {
        title: "Selección de Rúbrica",
        sections: [
             [
                {
                    type: "table",
                    name: "rubric_id",
                    label: "Seleccionar Rúbrica (Opcional)",
                    data: rubrics,
                    columns: getColumnsRubric(),
                    subType: "radio",
                    rowKey: "id",
                    pagination: true,
                    maxRows: 5,
                    disabled: isLockedFields,
                    filterConfig: {
                        searchFields: ["title", "description"],
                        searchPlaceholder: "Buscar rúbrica..."
                    }
                }
            ]
        ]
    }
];
};

export const getCrudModalIconEvaluation = () => (
    <StatusIcon isActive={true} icon={<Icon icon={AlertIcon} />} />
);

export const getRenderItemInfoEvaluation = (item: Evaluation) => (
    <InfoList items={[{ label: "Nombre", value: item?.name }]} />
);
