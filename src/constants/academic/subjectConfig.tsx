import * as Yup from "yup";
import { ActionConfig } from "../../models/Components/common/ActionButton";
import { ColumnConfig } from "../../models/Components/tables/TableComponent";
import { Subject } from "../../models/Pages/Academic/Subject";
import { PencilIcon, HorizontaLDots, BoltIcon, EyeIcon, PlusIcon } from "../../icons";
import { FilterFieldConfig } from "../../models/Components/form/composite/FilterSection";
import { PageConfig } from "../../models/Components/form/core/FormComponent";
import { Icon } from "../../components/ui/Icon";
import StatusIcon from "../../components/ui/StatusIcon";
import InfoList from "../../components/ui/InfoList";
import { AlertIcon } from "../../icons";

export const entityNameSubject = "Asignatura";

export const getPagesActionsSubject = (
    handleCreate: () => void,
): ActionConfig[] => [
    {
        name: `Agregar ${entityNameSubject}`,
        icon: <Icon icon={PlusIcon} size={4} />,
        onAction: handleCreate,
        shortcut: "A",
        variant: "primary",
    },
];

export const getFilterFieldsSubject = (): FilterFieldConfig[] => [
    {
        type: "select",
        name: "status",
        dataKey: "is_active",
        label: "Estado",
        options: [
            { value: true, label: "Activo" },
            { value: false, label: "Inactivo" },
        ],
        placeholder: "Todos los estados",
        shortcutKey: "E",
    },
];

export const getColumnsSubject = (): ColumnConfig[] => [
    { label: "Código", key: "code", type: "text" },
    { label: "Nombre", key: "name", type: "text" },
    { label: "Descripción", key: "description", type: "text" },
    { label: "Créditos", key: "credits", type: "text" },
    {
        label: "Estado", key: "is_active", type: "status",
        render: (row: Subject) => ({
            status: row.is_active,
            textLogic: (s: boolean) => s ? "Activo" : "Inactivo",
            statusLogic: (s: boolean) => s ? "success" : "error",
        })
    },
    { label: "Fecha de Actualización", key: "updated_at", type: "date" },
];

export const getActionsSubject = (
    handleUpdate: (row: Subject) => void,
    handleDisable: (row: Subject) => void,
    handleView: (row: Subject) => void
): ActionConfig<Subject>[] => [
    {
        shortcut: "e",
        variant: "outline",
        icon: <PencilIcon />,
        onAction: (row) => handleUpdate(row),
    },
    {
        icon: <HorizontaLDots />,
        shortcut: "o",
        actions: [
            {
                name: (row) => row.is_active ? "Desactivar" : "Activar",
                shortcut: "d",
                icon: <BoltIcon />,
                onAction: (row) => handleDisable(row),
            },
            {
                name: "Ver",
                shortcut: "v",
                icon: <EyeIcon />,
                onAction: (row) => handleView(row),
            }
        ]
    },
];

export const getformUpdateCreateSubject = (): PageConfig[] => [
    {
        title: "Datos de la Asignatura",
        sections: [
            [
                {
                    type: "text",
                    name: "code",
                    label: "Código",
                    placeholder: "Ej. FIS-101",
                    validation: Yup.string().required("El código es requerido")
                },
                {
                    type: "number",
                    name: "credits",
                    label: "Créditos",
                    placeholder: "Ej. 3",
                    validation: Yup.number().min(1, "Los créditos deben ser mayor a 0").required("Los créditos son requeridos")
                }
            ],
            [
                {
                    type: "text",
                    name: "name",
                    label: "Nombre",
                    placeholder: "Ej. Ingeniería de Sistemas",
                    validation: Yup.string().required("El nombre es requerido")
                }
            ],
            [
                {
                    type: "textarea",
                    name: "description",
                    label: "Descripción",
                    placeholder: "Descripción de la carrera",
                    validation: Yup.string().required("La descripción es requerida")
                },
            ],
        ],
    }
];

export const getCrudModalIconSubject = (item: Subject) => (
  <StatusIcon isActive={item?.is_active} icon={<Icon icon={AlertIcon} />} />
);

export const getRenderItemInfoSubject = (item: Subject) => (
  <InfoList items={[
    { label: "Nombre", value: item?.name },
    { label: "Código", value: item?.code },
    { label: "Créditos", value: item?.credits }
  ]} />
);
