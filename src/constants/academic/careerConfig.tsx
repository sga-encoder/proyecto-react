import * as Yup from "yup";
import { ColumnConfig } from "../../models/Components/tables/TableComponent";
import { Career } from "../../models/Pages/Academic/Career";
import { PencilIcon, HorizontaLDots, BoltIcon, EyeIcon, PlusIcon } from "../../icons";
import { ActionConfig } from "../../models/Components/common/ActionButton";
import { Icon } from "../../components/ui/Icon";
import { FilterFieldConfig } from "../../models/Components/form/composite/FilterSection";
import { PageConfig } from "../../models/Components/form/core/FormComponent";
import StatusIcon from "../../components/ui/StatusIcon";
import InfoList from "../../components/ui/InfoList";
import { AlertIcon } from "../../icons";

export const entityNameCareer = "Carrera";

export const getPagesActionsCareer = (
    handleCreate: () => void,
): ActionConfig[] => [
    {
        name: `Agregar ${entityNameCareer}`,
        icon: <Icon icon={PlusIcon} size={4} />,
        onAction: handleCreate,
        shortcut: "A",
        variant: "primary",
    },
];

export const getFilterFieldsCareer = (): FilterFieldConfig[] => [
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

export const getColumnsCareer = (): ColumnConfig[] => [
    { label: "Código", key: "code", type: "text" },
    { label: "Nombre", key: "name", type: "text" },
    { label: "Descripción", key: "description", type: "text" },
    { label: "Semestres", key: "total_semesters", type: "text" },
    {
        label: "Estado", key: "is_active", type: "status",
        render: (row: Career) => ({
            status: row.is_active,
            textLogic: (s: boolean) => s ? "Activo" : "Inactivo",
            statusLogic: (s: boolean) => s ? "success" : "error",
        })
    },
];

export const getActionsCareer = (
    handleUpdate: (row: Career) => void,
    handleDisable: (row: Career) => void,
    handleView: (row: Career) => void
): ActionConfig<Career>[] => [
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
            }
        ]
    },
];

export const getformUpdateCreateCareer = (): PageConfig[] => [
    {
        title: "Datos de la Carrera",
        sections: [
            [
                {
                    type: "text",
                    name: "code",
                    label: "Código",
                    placeholder: "Ej. ING-SIS",
                    validation: Yup.string().required("El código es requerido")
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

export const getCrudModalIconCareer = (item: Career) => (
  <StatusIcon isActive={item?.is_active} icon={<Icon icon={AlertIcon} />} />
);

export const getRenderItemInfoCareer = (item: Career) => (
  <InfoList items={[{ label: "Nombre", value: item?.name }]} />
);
