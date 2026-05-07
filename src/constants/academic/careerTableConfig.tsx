import { ActionConfig, ColumnConfig } from "../../components/tables/TableComponent";
import { Career } from "../../models/Academic/Career";
import { PencilIcon, HorizontaLDots, BoltIcon, EyeIcon } from "../../icons";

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
): ActionConfig[] => [
    {
        shortcut: "e",
        icon: <PencilIcon />,
        onAction: (row) => handleUpdate(row as Career),
    },
    {
        icon: <HorizontaLDots />,
        shortcut: "o",
        actions: [
            {
                name: (row) => (row as Career).is_active ? "Desactivar" : "Activar",
                shortcut: "d",
                icon: <BoltIcon />,
                onAction: (row) => handleDisable(row as Career),
            },
            {
                name: "Ver",
                shortcut: "v",
                icon: <EyeIcon />,
                onAction: (row) => handleView(row as Career),
            }
        ]
    },
];
