import { ColumnConfig } from "../../models/Components/tables/TableComponent";
import { Career } from "../../models/Pages/Academic/Career";
import { PencilIcon, HorizontaLDots, BoltIcon, EyeIcon } from "../../icons";
import { ActionConfig } from "../../models/Components/common/ActionButton";
import { Icon } from "../../components/ui/Icon";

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
        name: "Editar",
        shortcut: "e",
        icon: <Icon icon={PencilIcon} size={4} />,
        onAction: (row) => handleUpdate(row),
    },
    {
        name: "Opciones",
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
