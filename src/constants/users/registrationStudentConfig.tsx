import * as Yup from "yup";
import { ColumnConfig } from "../../models/Components/tables/TableComponent";
import { RegistrationStudent } from "../../models/Pages/Management/RegistrationStudent";
import { PencilIcon, HorizontaLDots, BoltIcon, EyeIcon, PlusIcon } from "../../icons";
import { ActionConfig } from "../../models/Components/common/ActionButton";
import { Icon } from "../../components/ui/Icon";
import { FilterFieldConfig } from "../../models/Components/form/composite/FilterSection";
import { PageConfig } from "../../models/Components/form/core/FormComponent";

export const entityNameRegistrationStudent = "RegistrationStudent";

export const getPagesActionsRegistrationStudent = (
    handleCreate: () => void,
): ActionConfig[] => [
        {
            name: `Agregar ${entityNameRegistrationStudent}`,
            icon: <Icon icon={PlusIcon} size={4} />,
            onAction: handleCreate,
            shortcut: "A",
            variant: "primary",
        },
    ];

export const getFilterFieldsRegistrationStudent = (): FilterFieldConfig[] => [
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

export const getColumnsRegistrationStudent = (): ColumnConfig[] => [
    { label: "Nombre", key: "name", type: "text" },
    {
        label: "Estado", key: "is_active", type: "status",
        render: (row: RegistrationStudent) => ({
            status: row.is_active,
            textLogic: (s: boolean) => s ? "Activo" : "Inactivo",
            statusLogic: (s: boolean) => s ? "success" : "error",
        })
    },
];

export const getActionsRegistrationStudent = (
    handleUpdate: (row: RegistrationStudent) => void,
    handleDisable: (row: RegistrationStudent) => void,
    handleView: (row: RegistrationStudent) => void
): ActionConfig<RegistrationStudent>[] => [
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
                }
            ]
        },
    ];

export const getFormRegistrationStudent = (): PageConfig[] => [
    {
        title: "Datos de ${entityNameRegistrationStudent}",
        sections: [
            [
                {
                    type: "text",
                    name: "name",
                    label: "Nombre",
                    placeholder: "Ingrese el nombre",
                    validation: Yup.string().required("El nombre es requerido")
                }
            ],
        ],
    }
];
