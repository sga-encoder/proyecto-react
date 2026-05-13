import * as Yup from "yup";
import { ActionConfig } from "../../models/Components/common/ActionButton";
import { ColumnConfig } from "../../models/Components/tables/TableComponent";
import { Semester } from "../../models/Pages/Academic/Semester";
import { PencilIcon, HorizontaLDots, BoltIcon, EyeIcon, TrashBinIcon, PlusIcon } from "../../icons";
import { FilterFieldConfig } from "../../models/Components/form/composite/FilterSection";
import { PageConfig } from "../../models/Components/form/core/FormComponent";
import { Icon } from "../../components/ui/Icon";
import StatusIcon from "../../components/ui/StatusIcon";
import InfoList from "../../components/ui/InfoList";
import { AlertIcon } from "../../icons";

export const entityNameSemester = "Semestre";

export const getPagesActionsSemester = (
    handleCreate: () => void,
): ActionConfig[] => [
    {
        name: `Agregar ${entityNameSemester}`,
        icon: <Icon icon={PlusIcon} size={4} />,
        onAction: handleCreate,
        shortcut: "A",
        variant: "primary",
    },
];

export const getFilterFieldsSemester = (): FilterFieldConfig[] => [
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

export const getColumnsSemester = (): ColumnConfig[] => [
    { label: "Código", key: "code", type: "text" },
    { label: "Nombre", key: "name", type: "text" },
    { label: "Fecha Inicio", key: "start_date", type: "date" },
    { label: "Fecha Final", key: "end_date", type: "date" },
    {
        label: "Estado", key: "is_active", type: "status",
        render: (row: Semester) => ({
            status: row.is_active,
            textLogic: (s: boolean) => s ? "Activo" : "Inactivo",
            statusLogic: (s: boolean) => s ? "success" : "error",
        })
    },
];

export const getActionsSemester = (
    handleUpdate: (row: Semester) => void,
    handleDisable: (row: Semester) => void,
    handleView: (row: Semester) => void,
    handleDelete: (row: Semester) => void
): ActionConfig<Semester>[] => [
    {
        shortcut: "e",
        variant: "outline",
        icon: <Icon icon={PencilIcon} size={4} />,
        onAction: (row) => handleUpdate(row),
    },
    {
        icon: <Icon icon={HorizontaLDots} size={4} />,
        shortcut: "o",
        actions: [
            {
                name: (row) => row.is_active ? "Desactivar" : "Activar",
                shortcut: "d",
                icon: <Icon icon={BoltIcon} size={4} />,
                onAction: (row) => handleDisable(row),
            },
            {
                name: "Ver",
                shortcut: "v",
                icon: <Icon icon={EyeIcon} size={4} />,
                onAction: (row) => handleView(row),
            },
            {
                name: "Eliminar",
                shortcut: "x",
                icon: <Icon icon={TrashBinIcon} size={4} />,
                onAction: (row) => handleDelete(row),
            }
        ]
    },
];

export const getformUpdateCreateSemester = (isUpdate: boolean): PageConfig[] => [
    {
        title: "Información General",
        sections: [
            [
                {
                    type: "text",
                    name: "name",
                    label: "Nombre del Semestre",
                    placeholder: "Ej: 2024-1",
                    validation: Yup.string().required("El nombre es requerido")
                },
                {
                    type: "text",
                    name: "code",
                    label: "Código",
                    placeholder: "Ej: SEM20241",
                    validation: Yup.string().required("El código es requerido")
                },
            ],
            [
                {
                    type: "date",
                    name: "start_date",
                    label: "Fecha Inicio",
                    placeholder: "Fecha inicio",
                    validation: Yup.date().required("La fecha de inicio es requerida")
                },
                {
                    type: "date",
                    name: "end_date",
                    label: "Fecha Fin",
                    placeholder: "Fecha fin",
                    validation: Yup.date().required("La fecha de fin es requerida")
                },
            ],
            [
                {
                    type: "select",
                    name: "is_active",
                    label: "Estado",
                    hidden: isUpdate,
                    options: [
                        { label: "Activo", value: true },
                        { label: "Inactivo", value: false }
                    ],
                    validation: isUpdate ? Yup.mixed().required("El estado es requerido") : Yup.mixed().optional()
                }
            ],
        ],
    }
];

export const getCrudModalIconSemester = (item: Semester) => (
  <StatusIcon isActive={item?.is_active} icon={<Icon icon={AlertIcon} />} />
);

export const getRenderItemInfoSemester = (item: Semester) => (
  <InfoList items={[
    { label: "Nombre", value: item?.name },
    { label: "Código", value: item?.code }
  ]} />
);
